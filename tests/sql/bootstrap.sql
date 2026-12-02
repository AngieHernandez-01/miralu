-- Test-only Supabase auth shim. Never apply this file outside the isolated test DB.
CREATE ROLE anon NOLOGIN;
CREATE ROLE authenticated NOLOGIN;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT ALL ON TABLES TO anon, authenticated;
CREATE TABLE public.preexisting_sentinel (id integer PRIMARY KEY);
INSERT INTO public.preexisting_sentinel VALUES (1);
GRANT USAGE ON SCHEMA public TO PUBLIC, anon, authenticated;
GRANT SELECT ON public.preexisting_sentinel TO anon, authenticated;
CREATE SCHEMA auth;
CREATE TABLE auth.users (id uuid PRIMARY KEY);
CREATE FUNCTION auth.uid() RETURNS uuid
LANGUAGE sql STABLE
AS $$ SELECT nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
GRANT USAGE ON SCHEMA auth TO anon, authenticated;
GRANT EXECUTE ON FUNCTION auth.uid() TO anon, authenticated;
