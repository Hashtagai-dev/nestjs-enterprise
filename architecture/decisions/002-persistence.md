# 002: Persistence

- PostgreSQL. ORM: Prisma or Drizzle (type-safe, migrations) — TypeORM/MikroORM are acceptable if
  the team knows them. Pick one; do not mix.
- Each module owns its tables (prefix or schema per module, e.g. `billing.*`). No cross-module joins
  in code; read models can join in SQL views owned by the reading module.
- Migrations versioned in the repo, run by a job before the new version starts, backward compatible
  (expand → migrate → contract).
- UUIDv7/ULID ids generated in the app (sortable, no round trip).
