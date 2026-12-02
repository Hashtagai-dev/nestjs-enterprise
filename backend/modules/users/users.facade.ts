import { Injectable } from '@nestjs/common';

import { UserRepository } from './domain/user.repository.js';

/** Public API of the users module for other modules: plain data, no entities. */
@Injectable()
export class UsersFacade {
  constructor(private readonly users: UserRepository) {}

  async isActive(userId: string): Promise<boolean> {
    return (await this.users.findById(userId))?.currentStatus === 'active';
  }
}
