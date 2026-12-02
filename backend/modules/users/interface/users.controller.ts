import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { IsEmail, MaxLength } from 'class-validator';

import { Public } from '../../../shared/auth/public.decorator.js';
import { RegisterUserUseCase } from '../application/register-user.use-case.js';

class RegisterUserDto {
  @IsEmail()
  @MaxLength(254)
  email!: string;
}

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly registerUser: RegisterUserUseCase) {}

  @Public()
  @Post()
  @HttpCode(201)
  register(@Body() dto: RegisterUserDto) {
    return this.registerUser.execute({ email: dto.email });
  }
}
