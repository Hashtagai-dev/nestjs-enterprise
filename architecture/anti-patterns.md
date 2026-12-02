# Anti-patterns

| Common mistake | Do this instead |
|---|---|
| A `common`/`utils` module that every module imports and that keeps growing | Small `shared/` with technical concerns only; business code stays in its module |
| Module A injecting module B's repository | B exports a facade/service; A uses it or reacts to B's events |
| Fat controllers with business logic | Controllers map HTTP ↔ use case; rules in application/domain |
| ORM entities returned from controllers | Response DTOs/mappers; entities never leave the module |
| `process.env.X` read all over the code | One typed config, validated at boot |
| `console.log` | Structured logger with levels and correlation id |
| `throw new HttpException` inside services | Domain/application errors mapped to HTTP in one filter |
| Passing a transaction object through every method | Transaction context with CLS (`@Transactional()`) |
| Emitting events to a broker inside a transaction | Outbox table written in the transaction; relay publishes after commit |
| Circular dependencies solved with `forwardRef` | Rethink boundaries: events, or extract the shared concept |
| Tests that mock the ORM | Integration tests against a real database (Testcontainers) |
| `synchronize: true` in production | Versioned migrations reviewed in PRs |
