# testing/
| Level | Scope | Tools |
|---|---|---|
| Unit | Domain entities, value objects, pure functions | Vitest/Jest, no Nest |
| Integration | Use case + real repository + real PostgreSQL | Testcontainers, Nest `Test.createTestingModule` |
| E2E | HTTP through the full app | supertest, seeded database |

Rules: no ORM mocks; each test file gets a fresh schema/database; tests are parallel-safe;
factories for test data; CI runs all three.
See `register-user.int.test.ts`.
