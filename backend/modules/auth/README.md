# auth module
- `JwtAuthGuard` registered globally (`APP_GUARD`); `@Public()` marks open routes.
- Access token 15 min, refresh token rotated on each use and stored hashed with a family id
  (reuse of an old refresh token revokes the family).
- `PermissionsGuard` + `@Can(action, subject)`; policies in one place (CASL `defineAbility` or a
  `policies.ts` map). Resource-level checks happen in the use case with the loaded resource.
- Passwords with argon2id; login rate-limited per IP and account.
