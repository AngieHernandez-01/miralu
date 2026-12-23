-- RED check: pairing tables must not exist before the B4 migration.
SELECT count(*) FROM public.pairing_codes;
