import { z } from 'zod';

/** Validated once at startup. Inject `AppConfig` instead of reading process.env. */
export const configSchema = z.object({
  env: z.enum(['development', 'test', 'staging', 'production']),
  port: z.coerce.number().int().default(3000),
  databaseUrl: z.string().url(),
  redisUrl: z.string().url(),
  jwt: z.object({
    secret: z.string().min(32),
    issuer: z.string(),
    accessTtlSeconds: z.coerce.number().int().default(900),
  }),
  corsOrigins: z.string().transform((value) => value.split(',').map((origin) => origin.trim())),
  logLevel: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
});

export type AppConfigShape = z.infer<typeof configSchema>;

/** Class token so Nest can inject it. */
export abstract class AppConfig {}
export interface AppConfig extends AppConfigShape {}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfigShape {
  const result = configSchema.safeParse({
    env: env.NODE_ENV,
    port: env.PORT,
    databaseUrl: env.DATABASE_URL,
    redisUrl: env.REDIS_URL,
    jwt: { secret: env.JWT_SECRET, issuer: env.JWT_ISSUER, accessTtlSeconds: env.JWT_ACCESS_TTL },
    corsOrigins: env.CORS_ORIGINS ?? '',
    logLevel: env.LOG_LEVEL,
  });
  if (!result.success) {
    // Fail fast with every problem listed, without printing secret values.
    const problems = result.error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`);
    throw new Error(`Invalid configuration:\n- ${problems.join('\n- ')}`);
  }
  return result.data;
}
