# 004: One error model

- Domain/application code throws `AppError(code, message, details?)` subclasses
  (`NotFoundError`, `ConflictError`, `ForbiddenError`, `ValidationError`, `BusinessRuleError`).
- A global filter maps them to HTTP using RFC 9457 problem details:
  `{ type, title, status, detail, code, correlationId, errors? }`.
- Unknown errors → 500 with a generic message; full error logged with the correlation id.
- Error `code`s are stable and documented for clients.
