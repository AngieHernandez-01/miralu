-- Support owner-scoped family lookups and account-reference cascades.
-- Each family has one owner; one account may own multiple families.
-- These are ordinary, non-unique indexes.

CREATE INDEX families_owner_id_idx ON public.families (owner_id);
CREATE INDEX child_approvals_approved_by_idx ON public.child_approvals (approved_by);
