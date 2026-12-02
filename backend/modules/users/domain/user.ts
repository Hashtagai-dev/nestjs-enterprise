import { BusinessRuleError } from '../../../shared/app-error.js';

export class Email {
  private constructor(readonly value: string) {}

  static parse(raw: string): Email {
    const value = raw.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || value.length > 254) {
      throw new BusinessRuleError('INVALID_EMAIL', 'Email is not valid');
    }
    return new Email(value);
  }
}

export type UserStatus = 'active' | 'suspended';

export class User {
  private constructor(
    readonly id: string,
    readonly email: Email,
    private status: UserStatus,
    readonly createdAt: Date,
  ) {}

  static register(id: string, email: Email, now: Date): User {
    return new User(id, email, 'active', now);
  }

  static restore(props: { id: string; email: string; status: UserStatus; createdAt: Date }): User {
    return new User(props.id, Email.parse(props.email), props.status, props.createdAt);
  }

  suspend(): void {
    if (this.status === 'suspended') throw new BusinessRuleError('ALREADY_SUSPENDED', 'User is already suspended');
    this.status = 'suspended';
  }

  get currentStatus(): UserStatus {
    return this.status;
  }
}
