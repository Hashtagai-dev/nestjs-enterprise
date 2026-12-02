# 003: Transactions with CLS and a transactional outbox

- Use cases are the transaction boundary: `@Transactional()` (nestjs-cls transactional plugin).
  Repositories use the transaction from the context automatically.
- Domain events raised during the use case are written to `outbox` in the same transaction.
- An outbox relay (worker) publishes them to in-process handlers or a queue (BullMQ/RabbitMQ/SNS)
  with at-least-once delivery. Handlers are idempotent (store processed event ids).
