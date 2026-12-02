---
name: new-module
description: Create a new NestJS module with the Blueprint's layers, public API, persistence, tests and boundaries.
---

# Create a module
1. Decide if it has business rules. Yes → four layers (domain, application, infrastructure, interface). No → controller/service/repository.
2. Create `modules/<name>/` with `index.ts` exporting only the module and its facade.
3. Domain: entities/value objects with rules and errors; repository interfaces.
4. Application: one use case per action, `@Transactional()`, outbox events for side effects.
5. Infrastructure: repository adapter; register `{ provide: Port, useClass: Adapter }`.
6. Interface: controller + DTOs with validation and Swagger decorators; permissions.
7. Migration for the module's tables.
8. Tests: unit for domain, integration for use cases, one e2e happy path + auth failure.
9. Add the module to the boundaries lint config.
