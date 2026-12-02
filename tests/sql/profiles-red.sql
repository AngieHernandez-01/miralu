SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000001', false);
INSERT INTO public.child_profiles (family_id, display_name)
VALUES ('10000000-0000-0000-0000-000000000001', 'RED profile');
