# Database reference

This is the current local PostgreSQL source of truth, not a deployed Supabase schema. The migrations are additive: B1 establishes family ownership, child profiles, catalog eligibility, approvals and RLS; B2 grants the current family owner limited profile creation and nickname updates; B3 adds two relationship indexes without changing authorization or data behavior.

The four tables (`families`, `child_profiles`, `media_items`, `child_approvals`) each use a generated UUID primary key. The approval business key is unique `(child_profile_id, media_item_id)`, allowing one approval per profile and media item.

## Relationships and deletion

| Relationship | Current rule |
|---|---|
| Family → account | `families.owner_id` references `auth.users(id)` with `ON DELETE CASCADE`. It is indexed but not unique: one account may own multiple families. There is one owner per family in this slice. |
| Profile → family | `child_profiles.family_id` cascades when a family is deleted. |
| Approval → profile | `child_approvals.child_profile_id` cascades when a profile is deleted. |
| Approval → media | `child_approvals.media_item_id` uses `ON DELETE RESTRICT`; referenced media cannot be deleted while approvals exist. |
| Approval → account | `child_approvals.approved_by` defaults to `auth.uid()`, references `auth.users(id)` with `ON DELETE CASCADE`, and is indexed by B3. |

## Authorization boundary

B1 enables RLS on `families`, `child_profiles`, `media_items` and `child_approvals`; it revokes inherited browser-role grants on those tables and grants `authenticated` SELECT. Family reads are owner-scoped. Profile reads and B2's column-limited INSERT (`family_id`, `display_name`) and UPDATE (`display_name`) require current family ownership. Authenticated catalog reads require the current account to own at least one family and the item to have `rights_status = 'cleared'` plus a non-null clearance timestamp. Catalog rows retain `title`, `activity_prompt`, `source_uri`, `creator`, `license_name` and `attribution`; completeness is not evidence that any item is licensed or deployed.

Approval SELECT and DELETE access are based on current ownership of the profile's family, not on `approved_by`. INSERT is column-limited to `child_profile_id` and `media_item_id`; its policy additionally requires that current owner, a cleared item and `approved_by = auth.uid()`. Approval deletion remains allowed if media rights later change, so an existing approval row is not playback permission. Browser roles do not provision families or curate catalog items. B3 changes no grants or RLS policies.

## Indexes and verification

B3 adds ordinary, non-unique B-tree indexes on exactly `families(owner_id)` and `child_approvals(approved_by)`. The first supports owner lookups used by authorization and the account foreign key; the second supports the account foreign key. Tests inspect PostgreSQL catalog definitions (table, access method, single key column, uniqueness, predicate and validity/readiness), not only index names.

Run `./scripts/test-db.sh indexes-red` to prove both earlier migration suites pass and the new assertion detects the missing B3 index before that migration. Run `./scripts/test-db.sh` for B1, B2 and B3. These offline PostgreSQL 18 checks use synthetic fixtures and a test-only Auth shim; they do not verify Supabase Auth/PostgREST, production configuration, query plans, or throughput.

## Rollout and scaling limits

This baseline assumes a small local schema. Do not apply the standard index-building B3 DDL blindly to a large, already-populated production table: assess the lock window, or plan a separate concurrent-index migration after verifying the target provider's PostgreSQL/version and migration execution semantics. No pagination index or partitioning is justified by current evidence. Deployment, data retention and production rollout remain undecided.

Rollback is a forward migration that drops only `families_owner_id_idx` and `child_approvals_approved_by_idx`; it must not remove or rewrite B1/B2 schema, grants, policies or data.
