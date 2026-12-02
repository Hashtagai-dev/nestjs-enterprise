# data/ — persistence conventions
- Tables per module, prefixed or in a Postgres schema per module.
- Columns: `id` (uuid), `created_at`, `updated_at`, optional `deleted_at` (only if the domain needs soft delete).
- Optimistic concurrency where two users edit the same aggregate: `version` column, `WHERE version = $n`.
- Migrations: generated, reviewed, forward-only in production, expand/contract for renames.
- Seed data for local development in a separate script, never in migrations.
- Read-heavy screens: dedicated query services or SQL views; do not bend the domain model for reads.
