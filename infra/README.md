# infra/
## Docker (multi-stage)
```dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm install --frozen-lockfile
COPY . .
RUN pnpm build && pnpm prune --prod

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/main.js"]
```
## Processes
`api` and `worker` from the same image with different commands; migrations as a one-off job.

## CI
install → lint (incl. boundaries) → typecheck → unit → integration (Testcontainers) → e2e → build image → scan image.

## Observability
JSON logs with correlation id; OpenTelemetry traces (HTTP, DB, queue); metrics (RED per route,
queue depth, outbox lag); `/health/live` and `/health/ready`.
