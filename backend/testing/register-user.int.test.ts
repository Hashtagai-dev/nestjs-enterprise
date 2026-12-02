import { PostgreSqlContainer, type StartedPostgreSqlContainer } from '@testcontainers/postgresql';
import { Test } from '@nestjs/testing';
import { execSync } from 'node:child_process';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { AppModule } from '../src/app.module.js';
import { RegisterUserUseCase } from '../src/modules/users/application/register-user.use-case.js';

describe('RegisterUserUseCase (PostgreSQL)', () => {
  let container: StartedPostgreSqlContainer;
  let registerUser: RegisterUserUseCase;

  beforeAll(async () => {
    container = await new PostgreSqlContainer('postgres:16-alpine').start();
    process.env.DATABASE_URL = container.getConnectionUri();
    execSync('npx prisma migrate deploy', { env: process.env, stdio: 'pipe' });

    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    registerUser = moduleRef.get(RegisterUserUseCase);
  }, 120_000);

  afterAll(async () => {
    await container?.stop();
  });

  it('registers a user and refuses the same email twice', async () => {
    await expect(registerUser.execute({ email: 'Ana@Example.com' })).resolves.toHaveProperty('id');
    await expect(registerUser.execute({ email: 'ana@example.com' })).rejects.toMatchObject({ code: 'EMAIL_TAKEN' });
  });
});
