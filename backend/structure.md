# Structure
```
src/
├── main.ts                     bootstrap (see bootstrap/main.ts)
├── app.module.ts
├── config/                     config.schema.ts, config.module.ts
├── shared/
│   ├── errors/                 app-error.ts, problem-details.filter.ts
│   ├── logging/                logger.module.ts (pino), correlation-id.middleware.ts
│   ├── database/               prisma.service.ts, transactional setup
│   ├── outbox/                 outbox.repository.ts, outbox.relay.ts
│   ├── auth/                   jwt.guard.ts, public.decorator.ts, permissions.guard.ts
│   └── http/                   pagination.ts, validation.pipe.ts
├── modules/
│   └── users/
│       ├── index.ts            public API: UsersFacade, types
│       ├── users.module.ts
│       ├── domain/             user.ts, email.ts, user.errors.ts, user.repository.ts (interface)
│       ├── application/        register-user.use-case.ts, get-user.use-case.ts
│       ├── infrastructure/     prisma-user.repository.ts
│       └── interface/          users.controller.ts, dto/
├── workers/                    outbox relay, queue processors (separate entrypoint)
test/
├── integration/                Testcontainers PostgreSQL
└── e2e/                        supertest against the full app
```
