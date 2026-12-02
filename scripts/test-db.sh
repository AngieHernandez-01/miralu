#!/bin/sh
set -eu

image=postgres:18
container="miralu-b1-test-$$"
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
  --name "$container" --label purpose=miralu-b1-offline-test \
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
echo "PASS: isolated PostgreSQL authorization integration checks"
