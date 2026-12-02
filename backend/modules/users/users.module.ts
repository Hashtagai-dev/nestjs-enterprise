import { Module } from '@nestjs/common';

import { RegisterUserUseCase } from './application/register-user.use-case.js';
import { UserRepository } from './domain/user.repository.js';
import { PrismaUserRepository } from './infrastructure/prisma-user.repository.js';
import { UsersController } from './interface/users.controller.js';
import { UsersFacade } from './users.facade.js';

@Module({
  controllers: [UsersController],
  providers: [
    RegisterUserUseCase,
    UsersFacade,
    { provide: UserRepository, useClass: PrismaUserRepository }, // port → adapter
  ],
  exports: [UsersFacade], // the only thing other modules may use
})
export class UsersModule {}
