#!/bin/sh
set -eu

image=postgres:18
container="miralu-profile-test-$$"
root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
created=0

cleanup() {
  if [ "$created" -eq 1 ]; then
    docker --host=unix:///var/run/docker.sock rm -f "$container" >/dev/null 2>&1 || true
  fi
}
trap cleanup EXIT HUP INT TERM

if ! docker --host=unix:///var/run/docker.sock image inspect "$image" >/dev/null 2>&1; then
  echo "Required cached image $image is unavailable; refusing to pull." >&2
  exit 2
fi

docker --host=unix:///var/run/docker.sock run --pull=never --network=none --rm -d \
  --name "$container" --label purpose=miralu-profile-offline-test \
  -e POSTGRES_HOST_AUTH_METHOD=trust "$image" >/dev/null
created=1

ready=0
for attempt in $(seq 1 40); do
  if docker --host=unix:///var/run/docker.sock exec "$container" pg_isready -U postgres -d postgres >/dev/null 2>&1; then
    ready=1
    break
  fi
  sleep 1
done
if [ "$ready" -ne 1 ]; then
  echo "PostgreSQL test container did not become ready." >&2
  exit 1
fi

psql() {
  docker --host=unix:///var/run/docker.sock exec -i "$container" \
    psql -v ON_ERROR_STOP=1 -U postgres -d postgres "$@"
}

psql < "$root/tests/sql/bootstrap.sql"
if [ "${1:-}" = "red" ]; then
  printf '%s\n' 'SELECT count(*) FROM public.child_approvals;' | psql
  echo "Unexpected pass: child_approvals should not exist before migration." >&2
  exit 1
fi

psql < "$root/supabase/migrations/20261202000000_create_parent_approval_boundary.sql"
psql < "$root/tests/sql/authorization.sql"
if [ "${1:-}" = "profiles-red" ]; then
  if output=$(psql < "$root/tests/sql/profiles-red.sql" 2>&1); then
    echo "Unexpected pass: profile INSERT must be denied before B2." >&2
    exit 1
  elif ! printf '%s\n' "$output" | grep -qi 'permission denied'; then
    printf '%s\n' "$output" >&2
    echo "Profile RED failed for a reason other than database permission denial." >&2
    exit 1
  fi
  echo "PASS: profiles-red observed PostgreSQL permission denied before B2"
  exit 0
fi
psql < "$root/supabase/migrations/20261202000100_child_profile_management.sql"
psql < "$root/tests/sql/profiles-authorization.sql"
if [ "${1:-}" = "indexes-red" ]; then
  if output=$(psql < "$root/tests/sql/indexes.sql" 2>&1); then
    echo "Unexpected pass: relationship indexes must be absent before B3." >&2
    exit 1
  elif ! printf '%s\n' "$output" | grep -Fxq \
      'ERROR:  MIRALU_INDEX_ASSERTION: expected one valid non-unique B-tree index on public.families(owner_id)'; then
    printf '%s\n' "$output" >&2
    echo "Index RED failed for a reason other than the expected catalog assertion." >&2
    exit 1
  elif [ "$(printf '%s\n' "$output" | grep -c '^ERROR:')" -ne 1 ]; then
    printf '%s\n' "$output" >&2
    echo "Index RED emitted an unexpected additional database error." >&2
    exit 1
  fi
  echo "PASS: indexes-red observed the expected missing-index assertion before B3"
  exit 0
fi
psql < "$root/supabase/migrations/20261202000200_index_family_and_approval_references.sql"
psql < "$root/tests/sql/indexes.sql"
if [ "${1:-}" = "pairing-red" ]; then
  if output=$(psql < "$root/tests/sql/pairing-red.sql" 2>&1); then
    echo "Unexpected pass: pairing_codes must not exist before B4." >&2
    exit 1
  elif ! printf '%s\n' "$output" | grep -qi 'relation "public.pairing_codes" does not exist'; then
    printf '%s\n' "$output" >&2
    echo "Pairing RED failed for a reason other than missing pairing_codes table." >&2
    exit 1
  fi
  echo "PASS: pairing-red observed missing public.pairing_codes before B4"
  exit 0
fi
psql < "$root/supabase/migrations/20261212000000_device_pairing_and_revocation.sql"
psql < "$root/tests/sql/pairing-authorization.sql"
echo "PASS: isolated PostgreSQL B1, B2, B3, and B4 authorization/index integration checks"
