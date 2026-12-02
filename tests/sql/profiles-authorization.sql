-- Synthetic IDs only. Run after the test-only auth shim and both migrations.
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

SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000001', true);
DO $$
DECLARE new_id uuid; created timestamptz; n integer;
BEGIN
  INSERT INTO public.child_profiles (family_id, display_name)
  VALUES ('10000000-0000-0000-0000-000000000001', 'New profile')
  RETURNING id, created_at INTO new_id, created;
  IF new_id IS NULL OR created IS NULL THEN RAISE EXCEPTION 'database defaults missing'; END IF;
  INSERT INTO public.child_profiles (family_id, display_name)
  VALUES ('10000000-0000-0000-0000-000000000001', repeat('x', 40));

  UPDATE public.child_profiles SET display_name = 'Renamed'
  WHERE id = '20000000-0000-0000-0000-000000000001';
  IF (SELECT display_name FROM public.child_profiles
      WHERE id = '20000000-0000-0000-0000-000000000001') <> 'Renamed' THEN
    RAISE EXCEPTION 'owner rename failed';
  END IF;
  BEGIN
    UPDATE public.child_profiles SET display_name = ' padded '
    WHERE id = '20000000-0000-0000-0000-000000000001';
    RAISE EXCEPTION 'owner nickname update accepted padding';
  EXCEPTION WHEN check_violation THEN NULL;
  END;

  UPDATE public.child_profiles SET display_name = 'Cross-family'
  WHERE id = '20000000-0000-0000-0000-000000000002';
  GET DIAGNOSTICS n = ROW_COUNT;
  IF n <> 0 THEN RAISE EXCEPTION 'cross-family update changed % rows', n; END IF;
  BEGIN
    INSERT INTO public.child_profiles (family_id, display_name)
    VALUES ('10000000-0000-0000-0000-000000000002', 'Cross-family');
    RAISE EXCEPTION 'cross-family insert unexpectedly succeeded';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;

  BEGIN
    INSERT INTO public.child_profiles (id, family_id, display_name)
    VALUES ('20000000-0000-0000-0000-000000000099',
            '10000000-0000-0000-0000-000000000001', 'Forged ID');
    RAISE EXCEPTION 'forged id unexpectedly succeeded';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    INSERT INTO public.child_profiles (family_id, display_name, created_at)
    VALUES ('10000000-0000-0000-0000-000000000001', 'Forged time', now());
    RAISE EXCEPTION 'forged timestamp unexpectedly succeeded';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    UPDATE public.child_profiles SET family_id = '10000000-0000-0000-0000-000000000002'
    WHERE id = '20000000-0000-0000-0000-000000000001';
    RAISE EXCEPTION 'family reassignment unexpectedly succeeded';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    UPDATE public.child_profiles SET id = '20000000-0000-0000-0000-000000000099'
    WHERE id = '20000000-0000-0000-0000-000000000001';
    RAISE EXCEPTION 'id update unexpectedly succeeded';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    UPDATE public.child_profiles SET created_at = now()
    WHERE id = '20000000-0000-0000-0000-000000000001';
    RAISE EXCEPTION 'timestamp update unexpectedly succeeded';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
  BEGIN
    DELETE FROM public.child_profiles WHERE id = '20000000-0000-0000-0000-000000000001';
    RAISE EXCEPTION 'profile deletion unexpectedly succeeded';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;

  BEGIN
    INSERT INTO public.child_profiles (family_id, display_name)
    VALUES ('10000000-0000-0000-0000-000000000001', '');
    RAISE EXCEPTION 'blank nickname unexpectedly succeeded';
  EXCEPTION WHEN check_violation THEN NULL;
  END;
  BEGIN
    INSERT INTO public.child_profiles (family_id, display_name)
    VALUES ('10000000-0000-0000-0000-000000000001', ' padded ');
    RAISE EXCEPTION 'padded nickname unexpectedly succeeded';
  EXCEPTION WHEN check_violation THEN NULL;
  END;
  BEGIN
    INSERT INTO public.child_profiles (family_id, display_name)
    VALUES ('10000000-0000-0000-0000-000000000001', repeat('x', 41));
    RAISE EXCEPTION 'overlong nickname unexpectedly succeeded';
  EXCEPTION WHEN check_violation THEN NULL;
  END;
  BEGIN
    INSERT INTO public.child_profiles (family_id, display_name)
    VALUES ('10000000-0000-0000-0000-000000000001', E'line\nbreak');
    RAISE EXCEPTION 'multiline nickname unexpectedly succeeded';
  EXCEPTION WHEN check_violation THEN NULL;
  END;
END $$;

SELECT set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-000000000003', true);
DO $$
DECLARE n integer;
BEGIN
  UPDATE public.child_profiles SET display_name = 'Non-owner update'
  WHERE id = '20000000-0000-0000-0000-000000000001';
  GET DIAGNOSTICS n = ROW_COUNT;
  IF n <> 0 THEN RAISE EXCEPTION 'non-owner update changed % rows', n; END IF;

  INSERT INTO public.child_profiles (family_id, display_name)
  VALUES ('10000000-0000-0000-0000-000000000001', 'No claim owner');
  RAISE EXCEPTION 'authenticated non-owner insert unexpectedly succeeded';
EXCEPTION WHEN insufficient_privilege THEN NULL;
END $$;

SELECT set_config('request.jwt.claim.sub', '', true);
DO $$
DECLARE n integer;
BEGIN
  UPDATE public.child_profiles SET display_name = 'Missing identity update'
  WHERE id = '20000000-0000-0000-0000-000000000001';
  GET DIAGNOSTICS n = ROW_COUNT;
  IF n <> 0 THEN RAISE EXCEPTION 'identity-free update changed % rows', n; END IF;

  INSERT INTO public.child_profiles (family_id, display_name)
  VALUES ('10000000-0000-0000-0000-000000000001', 'Missing identity');
  RAISE EXCEPTION 'authenticated role without identity unexpectedly inserted';
EXCEPTION WHEN insufficient_privilege THEN NULL;
END $$;

RESET ROLE;
SET LOCAL ROLE anon;
DO $$
BEGIN
  INSERT INTO public.child_profiles (family_id, display_name)
  VALUES ('10000000-0000-0000-0000-000000000001', 'Anonymous');
  RAISE EXCEPTION 'anonymous insert unexpectedly succeeded';
EXCEPTION WHEN insufficient_privilege THEN NULL;
END $$;
DO $$
BEGIN
  UPDATE public.child_profiles SET display_name = 'Anonymous update'
  WHERE id = '20000000-0000-0000-0000-000000000001';
  RAISE EXCEPTION 'anonymous update unexpectedly succeeded';
EXCEPTION WHEN insufficient_privilege THEN NULL;
END $$;
ROLLBACK;
