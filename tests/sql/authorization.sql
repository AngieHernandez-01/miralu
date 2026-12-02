-- Synthetic IDs only. Run after the test-only auth shim and the migration.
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
  ('20000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000001', 'Child B'),
  ('20000000-0000-0000-0000-000000000003', '10000000-0000-0000-0000-000000000002', 'Child C');

INSERT INTO public.media_items (
  id, title, activity_prompt, source_uri, creator, license_name, attribution,
  rights_status, rights_cleared_at
) VALUES
  ('30000000-0000-0000-0000-000000000001', 'Cleared item',
   'Draw what changed in the story.', 'https://example.invalid/item',
   'Synthetic Creator', 'Synthetic License', 'Synthetic attribution',
   'cleared', now()),
  ('30000000-0000-0000-0000-000000000002', 'Pending item',
   'Draw a shape from the story.', 'https://example.invalid/pending',
   'Synthetic Creator', 'Pending License', 'Synthetic attribution',
   'pending', NULL);

-- Legacy/audit actor differs from the current owner; ownership still controls read and delete.
INSERT INTO public.child_approvals (child_profile_id, media_item_id, approved_by)
VALUES ('20000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000002',
        '00000000-0000-0000-0000-000000000002');

SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000001', true);

DO $$
DECLARE
  item_count integer;
  approver uuid;
BEGIN
  SELECT count(*) INTO item_count FROM public.child_profiles;
  IF item_count <> 2 THEN RAISE EXCEPTION 'owner sees % profiles, expected 2', item_count; END IF;

  SELECT count(*) INTO item_count FROM public.preexisting_sentinel;
  IF item_count <> 1 THEN RAISE EXCEPTION 'migration changed access to an unrelated public table'; END IF;

  BEGIN
    INSERT INTO public.child_profiles (family_id, display_name)
    VALUES ('10000000-0000-0000-0000-000000000001', 'Unauthorized write');
    RAISE EXCEPTION 'authenticated profile insert unexpectedly succeeded';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    UPDATE public.child_profiles SET display_name = 'Unauthorized update'
    WHERE id = '20000000-0000-0000-0000-000000000001';
    RAISE EXCEPTION 'authenticated profile update unexpectedly succeeded';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    DELETE FROM public.child_profiles WHERE id = '20000000-0000-0000-0000-000000000001';
    RAISE EXCEPTION 'authenticated profile delete unexpectedly succeeded';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;

  SELECT count(*) INTO item_count FROM public.media_items;
  IF item_count <> 1 THEN RAISE EXCEPTION 'owner sees % eligible catalog items, expected 1', item_count; END IF;

  SELECT count(*) INTO item_count FROM public.child_approvals;
  IF item_count <> 1 THEN RAISE EXCEPTION 'owner did not see a family approval from a historical actor'; END IF;

  INSERT INTO public.child_approvals (child_profile_id, media_item_id)
  VALUES ('20000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000001');
  SELECT approved_by INTO approver FROM public.child_approvals
  WHERE child_profile_id = '20000000-0000-0000-0000-000000000001'
    AND media_item_id = '30000000-0000-0000-0000-000000000001';
  IF approver <> auth.uid() THEN RAISE EXCEPTION 'default approver did not use auth.uid()'; END IF;

  INSERT INTO public.child_approvals (child_profile_id, media_item_id)
  VALUES ('20000000-0000-0000-0000-000000000002', '30000000-0000-0000-0000-000000000001');
  SELECT count(*) INTO item_count FROM public.child_approvals
  WHERE child_profile_id = '20000000-0000-0000-0000-000000000002';
  IF item_count <> 1 THEN RAISE EXCEPTION 'approval was not scoped independently to child profile'; END IF;

  BEGIN
    INSERT INTO public.child_approvals (child_profile_id, media_item_id)
    VALUES ('20000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000001');
    RAISE EXCEPTION 'duplicate approval unexpectedly succeeded';
  EXCEPTION WHEN unique_violation THEN NULL;
  END;

  BEGIN
    INSERT INTO public.child_approvals (child_profile_id, media_item_id)
    VALUES ('20000000-0000-0000-0000-000000000002', '30000000-0000-0000-0000-000000000002');
    RAISE EXCEPTION 'uncleared media unexpectedly approved';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;

  BEGIN
    INSERT INTO public.child_approvals (child_profile_id, media_item_id, approved_by)
    VALUES ('20000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000001',
            '00000000-0000-0000-0000-000000000002');
    RAISE EXCEPTION 'spoofed approver unexpectedly succeeded';
  EXCEPTION WHEN insufficient_privilege OR check_violation THEN NULL;
  END;

  SELECT count(*) INTO item_count FROM public.child_approvals
  WHERE child_profile_id = '20000000-0000-0000-0000-000000000003';
  IF item_count <> 0 THEN RAISE EXCEPTION 'cross-family approvals were visible'; END IF;

  BEGIN
    INSERT INTO public.child_approvals (child_profile_id, media_item_id)
    VALUES ('20000000-0000-0000-0000-000000000003', '30000000-0000-0000-0000-000000000001');
    RAISE EXCEPTION 'cross-family approval unexpectedly succeeded';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END $$;

-- A catalog eligibility change blocks new approval but must not block removal.
RESET ROLE;
UPDATE public.media_items SET rights_status = 'pending', rights_cleared_at = NULL
WHERE id = '30000000-0000-0000-0000-000000000001';
SET LOCAL ROLE authenticated;
DO $$
BEGIN
  DELETE FROM public.child_approvals
  WHERE child_profile_id = '20000000-0000-0000-0000-000000000001'
    AND media_item_id = '30000000-0000-0000-0000-000000000001';
  IF EXISTS (SELECT 1 FROM public.child_approvals
             WHERE child_profile_id = '20000000-0000-0000-0000-000000000001'
               AND media_item_id = '30000000-0000-0000-0000-000000000001') THEN
    RAISE EXCEPTION 'owner could not revoke approval after eligibility changed';
  END IF;
  DELETE FROM public.child_approvals
  WHERE child_profile_id = '20000000-0000-0000-0000-000000000001'
    AND media_item_id = '30000000-0000-0000-0000-000000000002';
  IF EXISTS (SELECT 1 FROM public.child_approvals
             WHERE child_profile_id = '20000000-0000-0000-0000-000000000001') THEN
    RAISE EXCEPTION 'current family owner could not remove historical actor approval';
  END IF;
END $$;

-- Authenticated user with no family sees no family-scoped rows and cannot write.
SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000003', true);
DO $$
DECLARE row_count integer;
BEGIN
  SELECT count(*) INTO row_count FROM public.families;
  IF row_count <> 0 THEN RAISE EXCEPTION 'non-owner saw a family'; END IF;
  SELECT count(*) INTO row_count FROM public.child_profiles;
  IF row_count <> 0 THEN RAISE EXCEPTION 'non-owner saw profiles'; END IF;
  SELECT count(*) INTO row_count FROM public.media_items;
  IF row_count <> 0 THEN RAISE EXCEPTION 'non-owner saw catalog'; END IF;
  BEGIN
    INSERT INTO public.child_approvals (child_profile_id, media_item_id)
    VALUES ('20000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000002');
    RAISE EXCEPTION 'authenticated non-owner unexpectedly wrote';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END $$;

-- An anonymous role has no browser privileges at all.
SET LOCAL ROLE anon;
DO $$
DECLARE row_count integer;
BEGIN
  SELECT count(*) INTO row_count FROM public.preexisting_sentinel;
  IF row_count <> 1 THEN RAISE EXCEPTION 'migration changed anon access to an unrelated public table'; END IF;
  BEGIN
    PERFORM count(*) FROM public.child_approvals;
    RAISE EXCEPTION 'anon unexpectedly read approvals';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    INSERT INTO public.child_approvals (child_profile_id, media_item_id)
    VALUES ('20000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000001');
    RAISE EXCEPTION 'anon unexpectedly wrote approval';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END $$;

ROLLBACK;
