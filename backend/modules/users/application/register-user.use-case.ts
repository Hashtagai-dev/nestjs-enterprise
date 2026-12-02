import { Injectable } from '@nestjs/common';
import { Transactional } from '@nestjs-cls/transactional';
import { uuidv7 } from 'uuidv7';

import { ConflictError } from '../../../shared/app-error.js';
import { Outbox } from '../../../shared/outbox/outbox.js';
import { Email, User } from '../domain/user.js';
import { UserRepository } from '../domain/user.repository.js';

export interface RegisterUserCommand {
  email: string;
}

@Injectable()
export class RegisterUserUseCase {
  constructor(
    private readonly users: UserRepository,
    private readonly outbox: Outbox,
  ) {}

  /** One transaction: user row + outbox event, or nothing. */
  @Transactional()
  async execute(command: RegisterUserCommand): Promise<{ id: string }> {
    const email = Email.parse(command.email);
    if (await this.users.findByEmail(email)) {
      throw new ConflictError('EMAIL_TAKEN', 'This email is already registered');
    }

    const user = User.register(uuidv7(), email, new Date());
    await this.users.save(user);
    await this.outbox.add('users.user_registered', { userId: user.id, email: email.value });
    return { id: user.id };
  }
}
