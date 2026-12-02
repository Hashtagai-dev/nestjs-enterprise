import { Injectable } from '@nestjs/common';
import { TransactionHost } from '@nestjs-cls/transactional';
import type { TransactionalAdapterPrisma } from '@nestjs-cls/transactional-adapter-prisma';

import { Email, User } from '../domain/user.js';
import { UserRepository } from '../domain/user.repository.js';

@Injectable()
export class PrismaUserRepository extends UserRepository {
  // `tx` is the current transaction if a use case opened one, otherwise the plain client.
  constructor(private readonly host: TransactionHost<TransactionalAdapterPrisma>) {
    super();
  }

  async findByEmail(email: Email) {
    const row = await this.host.tx.user.findUnique({ where: { email: email.value } });
    return row ? User.restore(row) : undefined;
  }

  async findById(id: string) {
    const row = await this.host.tx.user.findUnique({ where: { id } });
    return row ? User.restore(row) : undefined;
  }

  async save(user: User) {
    await this.host.tx.user.upsert({
      where: { id: user.id },
      create: { id: user.id, email: user.email.value, status: user.currentStatus, createdAt: user.createdAt },
      update: { status: user.currentStatus },
    });
  }
}
