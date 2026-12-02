# api/ — REST conventions
| Topic | Rule |
|---|---|
| Paths | Plural nouns, kebab-case: `/v1/purchase-orders/{id}` |
| Versioning | URI (`/v1`); breaking changes only in a new version |
| Errors | RFC 9457 problem details with stable `code` |
| Pagination | Cursor: `?cursor=&limit=` → `{ items, nextCursor }`; max limit enforced |
| Filtering/sorting | `?status=active&sort=-createdAt` with an allow-list |
| Idempotency | `Idempotency-Key` on POSTs that create or charge |
| Dates | ISO 8601 UTC |
| Ids | UUIDv7/ULID strings |
| Docs | OpenAPI generated from DTOs (`@nestjs/swagger` CLI plugin); published per version |
| Async work | `202 Accepted` + `Location: /v1/jobs/{id}` |
