# Blueprint: nestjs-enterprise

A production-grade NestJS backend: modular monolith with clear module boundaries, layered modules
(domain, application, infrastructure, interface), validated configuration, structured logging,
consistent errors, transactions, events with an outbox, background jobs, auth and permissions,
OpenAPI, health checks, tests at three levels and a Docker/CI setup.

Use it as the base for any backend, or together with a product Blueprint (`#saas-starter`,
`#ecommerce`, `#banking-core`) that describes *what* to build.

## Read only what the request needs
Always start with `architecture/overview.md` and `architecture/anti-patterns.md`.

| Request | Then read |
|---|---|
| New backend from scratch | `architecture/` → `backend/structure.md` → `backend/bootstrap/` → `backend/modules/users/` → `infra/` |
| New module in an existing app | `backend/modules/users/` → skill `new-module` |
| Errors, validation, logging | `backend/shared/` |
| Transactions and events | `architecture/decisions/003-transactions-and-outbox.md` → `backend/shared/` |
| Auth and permissions | `backend/modules/auth/` |
| Tests | `backend/testing/` |

## Map
```
nestjs-enterprise/
├── architecture/   overview, security, anti-patterns, references, decisions
├── backend/        structure, bootstrap/, shared/, modules/, testing/
├── api/            REST conventions
├── data/           persistence conventions and migrations
├── infra/          Docker, CI, observability, configuration
├── skills/         tasks the agent can run
└── workflows/      processes
```

## Rules
- Reference, not a template: adapt names and libraries to the project.
- A module never imports another module's internals; only what it exports (its public API).
- Business rules live in the domain/application layers, not in controllers or ORM entities.
- Configuration is validated at startup; the app refuses to start with a bad config.
# nestjs-enterprise
# nestjs-enterprise
# nestjs-enterprise
# nestjs-enterprise
