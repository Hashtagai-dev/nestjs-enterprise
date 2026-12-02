# users module (layered example)
Shows the four layers on a small but real use case: registering a user with a unique email and a
`UserRegistered` event.

| File | Layer |
|---|---|
| `domain/user.ts` | Entity + value object, rules |
| `domain/user.repository.ts` | Port (interface) |
| `application/register-user.use-case.ts` | Use case, transaction, event |
| `infrastructure/prisma-user.repository.ts` | Adapter |
| `interface/users.controller.ts` | HTTP |
| `index.ts` | Public API of the module |
