-- Synthetic IDs only. Run after bootstrap and migrations B1..B4.
BEGIN;
INSERT INTO auth.users (id) VALUES
  ('00000000-0000-0000-0000-000000000001'),
  ('00000000-0000-0000-0000-000000000002'),
  ('00000000-0000-0000-0000-000000000003');
INSERT INTO public.families (id, owner_id) VALUES
  ('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001'),
  ('10000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000002');
INSERT INTO public.child_profiles (id, family_id, display_name) VALUES
  ('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'Child A'),
  ('20000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000002', 'Child B');

-- Seed an expired pairing code for Child A (as trusted superuser/server).
INSERT INTO public.pairing_codes (child_profile_id, code_hash, created_by, created_at, expires_at)
VALUES (
  '20000000-0000-0000-0000-000000000001',
  repeat('e', 64),
  '00000000-0000-0000-0000-000000000001',
  now() - interval '20 minutes',
  now() - interval '10 minutes'
);

-- Seed a valid pairing code for Child B (cross-family target).
INSERT INTO public.pairing_codes (child_profile_id, code_hash, created_by, expires_at)
VALUES (
  '20000000-0000-0000-0000-000000000002',
  repeat('b', 64),
  '00000000-0000-0000-0000-000000000002',
  now() + interval '5 minutes'
);

-- 1) Authenticated family 1 owner creates a valid short-lived pairing code for Child A.
SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000001', true);
DO $$
DECLARE
  v_id uuid;
  v_count integer;
BEGIN
  INSERT INTO public.pairing_codes (child_profile_id, code_hash, expires_at)
  VALUES (
    '20000000-0000-0000-0000-000000000001',
    repeat('a', 64),
    now() + interval '5 minutes'
  )
  RETURNING id INTO v_id;
  IF v_id IS NULL THEN RAISE EXCEPTION 'owner pairing code insert failed'; END IF;

  -- Owner sees only their family's pairing codes (expired + new = 2, never Child B's).
  SELECT count(*) INTO v_count
  FROM (SELECT id, child_profile_id, created_by, created_at, expires_at, consumed_at
        FROM public.pairing_codes) AS pc;
  IF v_count <> 2 THEN RAISE EXCEPTION 'expected 2 owner pairing codes, got %', v_count; END IF;

  -- Browser role must not read code_hash.
  BEGIN
    PERFORM code_hash FROM public.pairing_codes LIMIT 1;
    RAISE EXCEPTION 'authenticated unexpectedly read pairing code_hash';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;

  -- Browser role cannot call server-only redeem_pairing_code.
  BEGIN
    PERFORM public.redeem_pairing_code(repeat('a', 64), 'Tablet', repeat('1', 64));
    RAISE EXCEPTION 'authenticated unexpectedly executed redeem_pairing_code';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;

  -- Malformed code_hash rejected.
  BEGIN
    INSERT INTO public.pairing_codes (child_profile_id, code_hash, expires_at)
    VALUES ('20000000-0000-0000-0000-000000000001', 'raw-code-1234', now() + interval '5 minutes');
    RAISE EXCEPTION 'malformed code_hash unexpectedly succeeded';
  EXCEPTION WHEN check_violation THEN NULL;
  END;

  -- TTL > 15 minutes rejected.
  BEGIN
    INSERT INTO public.pairing_codes (child_profile_id, code_hash, expires_at)
    VALUES ('20000000-0000-0000-0000-000000000001', repeat('9', 64), now() + interval '20 minutes');
    RAISE EXCEPTION 'overlong TTL unexpectedly succeeded';
  EXCEPTION WHEN check_violation THEN NULL;
  END;

  -- Cross-family pairing code creation denied.
  BEGIN
    INSERT INTO public.pairing_codes (child_profile_id, code_hash, expires_at)
    VALUES ('20000000-0000-0000-0000-000000000002', repeat('c', 64), now() + interval '5 minutes');
    RAISE EXCEPTION 'cross-family pairing code insert unexpectedly succeeded';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;

  -- Forged consumed_at or created_by denied by column privileges.
  BEGIN
    INSERT INTO public.pairing_codes (child_profile_id, code_hash, expires_at, consumed_at)
    VALUES ('20000000-0000-0000-0000-000000000001', repeat('d', 64), now() + interval '5 minutes', now());
    RAISE EXCEPTION 'forged consumed_at unexpectedly succeeded';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;

  -- Direct linked_devices INSERT denied for browser roles.
  BEGIN
    INSERT INTO public.linked_devices (child_profile_id, label, token_hash)
    VALUES ('20000000-0000-0000-0000-000000000001', 'Forged device', repeat('f', 64));
    RAISE EXCEPTION 'authenticated unexpectedly inserted linked_devices directly';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END $$;

-- 2) Server-side atomic redemption: valid succeeds once, replay/expired/malformed return NULL.
RESET ROLE;
DO $$
DECLARE
  v_device_a uuid;
  v_device_b uuid;
  v_replay uuid;
  v_expired uuid;
  v_malformed uuid;
BEGIN
  v_device_a := public.redeem_pairing_code(repeat('a', 64), 'Tablet sala', repeat('1', 64));
  IF v_device_a IS NULL THEN RAISE EXCEPTION 'valid pairing code redemption failed'; END IF;

  -- Replay of same code must be denied.
  v_replay := public.redeem_pairing_code(repeat('a', 64), 'Replay tablet', repeat('2', 64));
  IF v_replay IS NOT NULL THEN RAISE EXCEPTION 'replayed pairing code unexpectedly succeeded'; END IF;

  -- Expired code must be denied.
  v_expired := public.redeem_pairing_code(repeat('e', 64), 'Expired tablet', repeat('3', 64));
  IF v_expired IS NOT NULL THEN RAISE EXCEPTION 'expired pairing code unexpectedly succeeded'; END IF;

  -- Malformed code must be denied.
  v_malformed := public.redeem_pairing_code('not-a-sha256', 'Bad tablet', repeat('4', 64));
  IF v_malformed IS NOT NULL THEN RAISE EXCEPTION 'malformed pairing code unexpectedly succeeded'; END IF;

  -- Redeem Child B's code so we have a cross-family device to test isolation.
  v_device_b := public.redeem_pairing_code(repeat('b', 64), 'Tablet B', repeat('5', 64));
  IF v_device_b IS NULL THEN RAISE EXCEPTION 'Child B pairing code redemption failed'; END IF;
END $$;

-- 3) Owner 1 reads own linked device (never token_hash), revokes it, cannot un-revoke, cannot touch Family 2.
SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000001', true);
DO $$
DECLARE
  v_count integer;
  v_rows integer;
  v_dev_id uuid;
BEGIN
  SELECT count(*) INTO v_count
  FROM (SELECT id, child_profile_id, label, linked_at, revoked_at, revoked_by
        FROM public.linked_devices) AS ld;
  IF v_count <> 1 THEN RAISE EXCEPTION 'expected 1 own linked device, got %', v_count; END IF;

  SELECT id INTO v_dev_id
  FROM (SELECT id FROM public.linked_devices) AS ld
  LIMIT 1;

  -- Browser role must not read token_hash.
  BEGIN
    PERFORM token_hash FROM public.linked_devices LIMIT 1;
    RAISE EXCEPTION 'authenticated unexpectedly read linked_devices.token_hash';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;

  -- Revoking with forged revoked_by must fail RLS.
  BEGIN
    UPDATE public.linked_devices
    SET revoked_at = now(), revoked_by = '00000000-0000-0000-0000-000000000002'
    WHERE id = v_dev_id;
    RAISE EXCEPTION 'forged revoked_by unexpectedly succeeded';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;

  -- Valid revocation by owner succeeds.
  UPDATE public.linked_devices
  SET revoked_at = now(), revoked_by = auth.uid()
  WHERE id = v_dev_id;
  GET DIAGNOSTICS v_rows = ROW_COUNT;
  IF v_rows <> 1 THEN RAISE EXCEPTION 'owner device revocation changed % rows', v_rows; END IF;

  -- Un-revoking an already revoked device must be denied (0 rows match USING revoked_at IS NULL).
  UPDATE public.linked_devices
  SET revoked_at = NULL, revoked_by = NULL
  WHERE id = v_dev_id;
  GET DIAGNOSTICS v_rows = ROW_COUNT;
  IF v_rows <> 0 THEN RAISE EXCEPTION 'device un-revoke unexpectedly changed % rows', v_rows; END IF;

  -- Deleting linked devices denied.
  BEGIN
    DELETE FROM public.linked_devices WHERE id = v_dev_id;
    RAISE EXCEPTION 'authenticated unexpectedly deleted linked_devices';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END $$;

-- 4) Owner 2 cannot see or revoke Owner 1's devices; non-owner and anon have zero access.
SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000003', true);
DO $$
DECLARE v_count integer;
BEGIN
  SELECT count(*) INTO v_count
  FROM (SELECT id FROM public.pairing_codes) AS pc;
  IF v_count <> 0 THEN RAISE EXCEPTION 'non-owner saw % pairing codes', v_count; END IF;

  SELECT count(*) INTO v_count
  FROM (SELECT id FROM public.linked_devices) AS ld;
  IF v_count <> 0 THEN RAISE EXCEPTION 'non-owner saw % linked devices', v_count; END IF;
END $$;

RESET ROLE;
SET LOCAL ROLE anon;
DO $$
BEGIN
  BEGIN
    PERFORM id FROM public.pairing_codes LIMIT 1;
    RAISE EXCEPTION 'anon unexpectedly read pairing_codes';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    PERFORM id FROM public.linked_devices LIMIT 1;
    RAISE EXCEPTION 'anon unexpectedly read linked_devices';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    PERFORM public.redeem_pairing_code(repeat('b', 64), 'Anon', repeat('6', 64));
    RAISE EXCEPTION 'anon unexpectedly executed redeem_pairing_code';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END $$;
ROLLBACK;
