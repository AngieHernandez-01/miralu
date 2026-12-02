-- Parent-owned catalog and per-child approval boundary for the B1 database slice.
-- Family creation and catalog curation remain trusted-administration concerns.

CREATE TABLE public.families (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.child_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  family_id uuid NOT NULL REFERENCES public.families (id) ON DELETE CASCADE,
  display_name text NOT NULL CHECK (length(btrim(display_name)) > 0),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.media_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL CHECK (length(btrim(title)) > 0),
  activity_prompt text NOT NULL CHECK (length(btrim(activity_prompt)) > 0),
  source_uri text NOT NULL CHECK (length(btrim(source_uri)) > 0),
  creator text NOT NULL CHECK (length(btrim(creator)) > 0),
  license_name text NOT NULL CHECK (length(btrim(license_name)) > 0),
  attribution text NOT NULL CHECK (length(btrim(attribution)) > 0),
  rights_status text NOT NULL CHECK (rights_status IN ('pending', 'cleared', 'rejected')),
  rights_cleared_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK ((rights_status = 'cleared') = (rights_cleared_at IS NOT NULL))
);

CREATE TABLE public.child_approvals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  child_profile_id uuid NOT NULL REFERENCES public.child_profiles (id) ON DELETE CASCADE,
  media_item_id uuid NOT NULL REFERENCES public.media_items (id) ON DELETE RESTRICT,
  approved_by uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users (id) ON DELETE CASCADE,
  approved_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (child_profile_id, media_item_id)
);

CREATE INDEX child_profiles_family_id_idx ON public.child_profiles (family_id);
CREATE INDEX child_approvals_media_item_id_idx ON public.child_approvals (media_item_id);

-- Remove inherited Supabase browser-role defaults only from this migration's tables.
REVOKE ALL ON public.families, public.child_profiles, public.media_items,
  public.child_approvals FROM PUBLIC, anon, authenticated;

ALTER TABLE public.families ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.child_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.child_approvals ENABLE ROW LEVEL SECURITY;

CREATE POLICY families_owner_read ON public.families
  FOR SELECT TO authenticated
  USING (owner_id = (SELECT auth.uid()));

CREATE POLICY child_profiles_owner_read ON public.child_profiles
  FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.families AS f
    WHERE f.id = child_profiles.family_id AND f.owner_id = (SELECT auth.uid())
  ));

CREATE POLICY media_items_eligible_read ON public.media_items
  FOR SELECT TO authenticated
  USING (
    rights_status = 'cleared'
    AND rights_cleared_at IS NOT NULL
    AND EXISTS (SELECT 1 FROM public.families AS f WHERE f.owner_id = (SELECT auth.uid()))
  );

CREATE POLICY child_approvals_owner_read ON public.child_approvals
  FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.child_profiles AS cp
      JOIN public.families AS f ON f.id = cp.family_id
      WHERE cp.id = child_approvals.child_profile_id AND f.owner_id = (SELECT auth.uid())
    )
  );

CREATE POLICY child_approvals_owner_insert ON public.child_approvals
  FOR INSERT TO authenticated
  WITH CHECK (
    approved_by = (SELECT auth.uid())
    AND EXISTS (
      SELECT 1 FROM public.child_profiles AS cp
      JOIN public.families AS f ON f.id = cp.family_id
      WHERE cp.id = child_approvals.child_profile_id AND f.owner_id = (SELECT auth.uid())
    )
    AND EXISTS (
      SELECT 1 FROM public.media_items AS m
      WHERE m.id = child_approvals.media_item_id
        AND m.rights_status = 'cleared' AND m.rights_cleared_at IS NOT NULL
    )
  );

-- Deletion intentionally does not depend on current catalog eligibility.
CREATE POLICY child_approvals_owner_delete ON public.child_approvals
  FOR DELETE TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.child_profiles AS cp
      JOIN public.families AS f ON f.id = cp.family_id
      WHERE cp.id = child_approvals.child_profile_id AND f.owner_id = (SELECT auth.uid())
    )
  );

GRANT SELECT ON public.families, public.child_profiles, public.media_items,
  public.child_approvals TO authenticated;
GRANT INSERT (child_profile_id, media_item_id) ON public.child_approvals TO authenticated;
GRANT DELETE ON public.child_approvals TO authenticated;
