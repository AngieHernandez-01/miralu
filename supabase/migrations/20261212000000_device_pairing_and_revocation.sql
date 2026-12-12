-- B4: Profile-scoped, short-lived, single-use pairing codes and revocable linked devices.
-- Covers MIR-P-001, MIR-P-002, MIR-P-003, and MIR-P-007 at the database boundary.
-- Raw pairing codes and raw device tokens are never stored; only lowercase SHA-256 hex digests.

CREATE TABLE public.pairing_codes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  child_profile_id uuid NOT NULL REFERENCES public.child_profiles (id) ON DELETE CASCADE,
  code_hash text NOT NULL UNIQUE CHECK (code_hash ~ '^[0-9a-f]{64}$'),
  created_by uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users (id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL CHECK (
    expires_at > created_at
    AND expires_at <= created_at + interval '15 minutes'
  ),
  consumed_at timestamptz CHECK (consumed_at IS NULL OR consumed_at >= created_at)
);

CREATE TABLE public.linked_devices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  child_profile_id uuid NOT NULL REFERENCES public.child_profiles (id) ON DELETE CASCADE,
  label text NOT NULL CHECK (
    char_length(label) BETWEEN 1 AND 40
    AND label !~ '(^[[:space:]]|[[:space:]]$|[[:cntrl:]])'
  ),
  token_hash text NOT NULL UNIQUE CHECK (token_hash ~ '^[0-9a-f]{64}$'),
  linked_at timestamptz NOT NULL DEFAULT now(),
  revoked_at timestamptz CHECK (revoked_at IS NULL OR revoked_at >= linked_at),
  revoked_by uuid REFERENCES auth.users (id) ON DELETE SET NULL,
  CHECK ((revoked_at IS NULL) = (revoked_by IS NULL))
);

CREATE INDEX pairing_codes_child_profile_id_idx ON public.pairing_codes (child_profile_id);
CREATE INDEX pairing_codes_created_by_idx ON public.pairing_codes (created_by);
CREATE INDEX linked_devices_child_profile_id_idx ON public.linked_devices (child_profile_id);
CREATE INDEX linked_devices_revoked_by_idx ON public.linked_devices (revoked_by);

-- Trusted server-only atomic single-use redemption.
-- Row-level UPDATE lock on consumed_at IS NULL guarantees single-use under concurrency.
CREATE FUNCTION public.redeem_pairing_code(
  p_code_hash text,
  p_device_label text,
  p_device_token_hash text
) RETURNS uuid
LANGUAGE plpgsql
AS $$
DECLARE
  v_profile_id uuid;
  v_device_id uuid;
BEGIN
  IF p_code_hash IS NULL OR p_code_hash !~ '^[0-9a-f]{64}$' THEN
    RETURN NULL;
  END IF;

  UPDATE public.pairing_codes
  SET consumed_at = now()
  WHERE code_hash = p_code_hash
    AND consumed_at IS NULL
    AND expires_at > now()
  RETURNING child_profile_id INTO v_profile_id;

  IF v_profile_id IS NULL THEN
    RETURN NULL;
  END IF;

  INSERT INTO public.linked_devices (child_profile_id, label, token_hash)
  VALUES (v_profile_id, p_device_label, p_device_token_hash)
  RETURNING id INTO v_device_id;

  RETURN v_device_id;
END;
$$;

-- Remove inherited browser-role defaults from new objects.
REVOKE ALL ON public.pairing_codes, public.linked_devices FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.redeem_pairing_code(text, text, text) FROM PUBLIC, anon, authenticated;

ALTER TABLE public.pairing_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.linked_devices ENABLE ROW LEVEL SECURITY;

CREATE POLICY pairing_codes_owner_read ON public.pairing_codes
  FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.child_profiles AS cp
      JOIN public.families AS f ON f.id = cp.family_id
      WHERE cp.id = pairing_codes.child_profile_id AND f.owner_id = (SELECT auth.uid())
    )
  );

CREATE POLICY pairing_codes_owner_insert ON public.pairing_codes
  FOR INSERT TO authenticated
  WITH CHECK (
    created_by = (SELECT auth.uid())
    AND consumed_at IS NULL
    AND EXISTS (
      SELECT 1 FROM public.child_profiles AS cp
      JOIN public.families AS f ON f.id = cp.family_id
      WHERE cp.id = pairing_codes.child_profile_id AND f.owner_id = (SELECT auth.uid())
    )
  );

CREATE POLICY linked_devices_owner_read ON public.linked_devices
  FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.child_profiles AS cp
      JOIN public.families AS f ON f.id = cp.family_id
      WHERE cp.id = linked_devices.child_profile_id AND f.owner_id = (SELECT auth.uid())
    )
  );

-- One-way adult revocation: active devices may be revoked by the current family owner,
-- never un-revoked or reassigned.
CREATE POLICY linked_devices_owner_revoke ON public.linked_devices
  FOR UPDATE TO authenticated
  USING (
    revoked_at IS NULL
    AND EXISTS (
      SELECT 1 FROM public.child_profiles AS cp
      JOIN public.families AS f ON f.id = cp.family_id
      WHERE cp.id = linked_devices.child_profile_id AND f.owner_id = (SELECT auth.uid())
    )
  )
  WITH CHECK (
    revoked_at IS NOT NULL
    AND revoked_by = (SELECT auth.uid())
    AND EXISTS (
      SELECT 1 FROM public.child_profiles AS cp
      JOIN public.families AS f ON f.id = cp.family_id
      WHERE cp.id = linked_devices.child_profile_id AND f.owner_id = (SELECT auth.uid())
    )
  );

-- Column-limited grants: browser roles never read code_hash or token_hash.
GRANT SELECT (id, child_profile_id, created_by, created_at, expires_at, consumed_at)
  ON public.pairing_codes TO authenticated;
GRANT INSERT (child_profile_id, code_hash, expires_at)
  ON public.pairing_codes TO authenticated;

GRANT SELECT (id, child_profile_id, label, linked_at, revoked_at, revoked_by)
  ON public.linked_devices TO authenticated;
GRANT UPDATE (revoked_at, revoked_by)
  ON public.linked_devices TO authenticated;
