# shared/
Technical concerns only. Examples here: `app-error.ts`, `problem-details.filter.ts`.
Also expected in a real app:
- **Logging**: `nestjs-pino` with `genReqId` reading/creating `x-request-id`, redaction of
  `authorization`, `cookie`, `password` fields.
- **Transactions**: `nestjs-cls` + `@nestjs-cls/transactional` with the Prisma/Drizzle adapter.
- **Outbox**: table `outbox(id, type, payload, occurred_at, published_at)`; relay with
  `FOR UPDATE SKIP LOCKED` in a worker entrypoint.
- **Auth**: global `JwtAuthGuard` + `@Public()`; `PermissionsGuard` with `@Can('update', 'Project')`.
- **Health**: `@nestjs/terminus` `/health/live` (process) and `/health/ready` (DB, Redis).
