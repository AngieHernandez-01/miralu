-- Allow the current adult owner to create profiles and change only their nickname.
-- Family provisioning and profile deletion remain trusted-administration concerns.

ALTER TABLE public.child_profiles
  ADD CONSTRAINT child_profiles_display_name_valid
  CHECK (
    char_length(display_name) BETWEEN 1 AND 40
    AND display_name !~ '(^[[:space:]]|[[:space:]]$|[[:cntrl:]])'
  );

CREATE POLICY child_profiles_owner_insert ON public.child_profiles
  FOR INSERT TO authenticated
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.families AS f
    WHERE f.id = child_profiles.family_id AND f.owner_id = (SELECT auth.uid())
  ));

CREATE POLICY child_profiles_owner_update ON public.child_profiles
  FOR UPDATE TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.families AS f
    WHERE f.id = child_profiles.family_id AND f.owner_id = (SELECT auth.uid())
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.families AS f
    WHERE f.id = child_profiles.family_id AND f.owner_id = (SELECT auth.uid())
  ));

GRANT INSERT (family_id, display_name) ON public.child_profiles TO authenticated;
GRANT UPDATE (display_name) ON public.child_profiles TO authenticated;
