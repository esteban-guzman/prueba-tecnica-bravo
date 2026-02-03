import { Injectable } from '@nestjs/common';
import { AuthService, AuthResponse } from '../../application/services/auth.service';
import { LoginDto } from '../dtos/login.dto';

@Injectable()
export class LoginUseCase {
  constructor(private readonly authService: AuthService) {}

  async execute(dto: LoginDto): Promise<AuthResponse> {
    // Delegate to existing AuthService.login for now.
    return this.authService.login({ email: dto.email, password: dto.password });
  }
}

