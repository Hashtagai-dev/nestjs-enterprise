# Overview

## Modular monolith
One deployable, many modules. Each module is a bounded context with its own tables and a small
public API (an exported service or facade). Modules talk through that API or through domain events.
Splitting a module into a service later means replacing the facade with an HTTP/queue client.

## Layers inside a module
```
interface/        controllers, DTOs, guards usage, mapping to/from domain     (Nest-aware)
application/      use cases (one class per action), transactions, events      (thin orchestration)
domain/           entities, value objects, domain errors, rules               (no Nest, no ORM)
infrastructure/   repositories (ORM), external clients, queue processors      (Nest-aware)
```
Dependency rule: interface → application → domain ← infrastructure. The domain imports nothing
from the others. Repositories are interfaces in `domain/` (or `application/`) implemented in
`infrastructure/`.

For simple CRUD modules, collapse to `controller → service → repository`; do not force layers
where there are no rules.

## Cross-cutting (in `shared/`)
Config (validated), logger (pino, JSON, correlation id), error model and exception filter,
validation pipe, transaction context (CLS), outbox, pagination, auth guards, health checks.

## Request lifecycle
```
request → correlation id middleware → helmet/cors → throttler → auth guard → permission guard
        → validation pipe → controller → use case (transaction) → repository
        → response mapper → exception filter (on error) → structured log line
```
