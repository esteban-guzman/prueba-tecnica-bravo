import { Injectable, UnauthorizedException, Logger, Inject } from '@nestjs/common';
import { AuthService } from '@modules/auth/application/services/auth.service';
import { LoginDto } from '@modules/auth/application/dtos/login.dto';
import * as bcrypt from 'bcrypt';
import { IUserRepository, USER_REPOSITORY } from '@modules/auth/domain/interfaces/user-repository.interface';
import { AuthResponse, UserPayload } from '@modules/auth/domain/entities/user';

@Injectable()
export class LoginUseCase {
  private readonly logger = new Logger(LoginUseCase.name);

  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepo: IUserRepository,
    private readonly authService: AuthService,
  ) {}

  async execute(dto: LoginDto): Promise<AuthResponse> {
    const user = await this.userRepo.findByEmail(dto.email);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload: UserPayload = {
      id: user.id,
      email: user.email,
      country: user.country ?? null,
      roles: user.roles ?? [],
    };

    const accessToken = this.authService.signPayload(payload);

    this.logger.log(`User logged in: ${user.email}`);

    return {
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        country: user.country ?? null,
        roles: user.roles ?? [],
      },
    };
  }
}
