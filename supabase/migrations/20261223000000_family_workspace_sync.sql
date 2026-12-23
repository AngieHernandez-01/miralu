-- Owner-scoped encrypted-at-rest family workspace sync for Miralu web & mobile apps.
-- Enforces strict row-level isolation so an authenticated adult can only read/write their own family workspace.

CREATE TABLE IF NOT EXISTS public.family_workspaces (
  owner_id uuid PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

REVOKE ALL ON public.family_workspaces FROM PUBLIC, anon, authenticated;

ALTER TABLE public.family_workspaces ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS family_workspaces_owner_select ON public.family_workspaces;
CREATE POLICY family_workspaces_owner_select ON public.family_workspaces
  FOR SELECT TO authenticated
  USING (owner_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS family_workspaces_owner_insert ON public.family_workspaces;
CREATE POLICY family_workspaces_owner_insert ON public.family_workspaces
  FOR INSERT TO authenticated
  WITH CHECK (owner_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS family_workspaces_owner_update ON public.family_workspaces;
CREATE POLICY family_workspaces_owner_update ON public.family_workspaces
  FOR UPDATE TO authenticated
  USING (owner_id = (SELECT auth.uid()))
  WITH CHECK (owner_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS family_workspaces_owner_delete ON public.family_workspaces;
CREATE POLICY family_workspaces_owner_delete ON public.family_workspaces
  FOR DELETE TO authenticated
  USING (owner_id = (SELECT auth.uid()));

GRANT SELECT, INSERT, UPDATE, DELETE ON public.family_workspaces TO authenticated;
