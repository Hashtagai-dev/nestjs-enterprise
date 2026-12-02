# Security

| Concern | Rule |
|---|---|
| Input | Global `ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true })` or Zod pipes; limit body size |
| Auth | JWT access tokens (short, 5–15 min) + refresh rotation, or server sessions; verify `alg`, `iss`, `aud` |
| Authorization | Deny by default: global guard requires auth; `@Public()` opts out; permissions via policies (CASL or own) checked per resource |
| Secrets | From environment/secret manager only; never in the repo or logs |
| Headers | `helmet()`; CORS allow-list from config |
| Rate limiting | `@nestjs/throttler` with Redis storage behind a load balancer |
| SQL | ORM/parameterized only; raw SQL reviewed |
| Errors | Never send stack traces or ORM messages to clients; log them with the correlation id |
| Dependencies | Lockfile committed; audit in CI; Renovate/Dependabot |
| Mass assignment | DTOs list allowed fields; never spread `req.body` into entities |
