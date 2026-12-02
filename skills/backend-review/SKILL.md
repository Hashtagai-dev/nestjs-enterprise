---
name: backend-review
description: Review NestJS code against the Blueprint's rules for boundaries, layering, errors, transactions, security and tests.
---

# Backend review
Report file:line for each problem.
- Imports across modules only through `index.ts`; no circular deps or `forwardRef`.
- No business logic in controllers; no ORM entities in responses.
- Config only through the validated config; no `process.env` elsewhere.
- Errors are `AppError`s; no `HttpException` in domain/application.
- Writes inside `@Transactional()`; events via outbox.
- DTOs validate and whitelist; auth by default; permission checks per resource.
- Logs structured, no secrets/PII.
- Tests exist at the right level; no ORM mocks.
