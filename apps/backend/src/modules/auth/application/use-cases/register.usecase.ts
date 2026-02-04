import { Injectable, ConflictException, Inject } from '@nestjs/common';
import { RegisterDto } from '@modules/auth/application/dtos/register.dto';
import { IUserRepository, USER_REPOSITORY } from '@modules/auth/domain/interfaces/user-repository.interface';
import { User } from '@modules/auth/domain/entities/user';
import * as bcrypt from 'bcrypt';

@Injectable()
export class RegisterUseCase {
  constructor(@Inject(USER_REPOSITORY) private readonly userRepo: IUserRepository) {}

  async execute(dto: RegisterDto): Promise<User> {
    const existing = await this.userRepo.findByEmail(dto.email);

    if (existing) {
      throw new ConflictException('Email already registered');
    }

    const hashed = await bcrypt.hash(dto.password, 10);

    const user = await this.userRepo.save({
      email: dto.email,
      password: hashed,
      country: dto.country,
      roles: dto.roles,
    });

    return user;
  }
}
