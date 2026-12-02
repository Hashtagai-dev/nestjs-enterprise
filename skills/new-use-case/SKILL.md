---
name: new-use-case
description: Add a use case (command or query) to an existing module following the layering, transaction and error conventions.
---

# Add a use case
1. Name it as an action (`ApproveInvoiceUseCase`).
2. Input as a plain command object; validate shape at the controller, rules in the domain.
3. Load aggregates through repository ports; call domain methods; save.
4. Wrap in `@Transactional()` when it writes; add outbox events for other modules.
5. Throw `AppError` subclasses with stable codes; document new codes.
6. Integration test against PostgreSQL covering success and each business error.
