import type { Email, User } from './user.js';

/** Port: the domain says what it needs; infrastructure decides how. */
export abstract class UserRepository {
  abstract findByEmail(email: Email): Promise<User | undefined>;
  abstract findById(id: string): Promise<User | undefined>;
  abstract save(user: User): Promise<void>;
}
