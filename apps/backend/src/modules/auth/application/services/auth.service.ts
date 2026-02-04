import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserPayload } from '@modules/auth/domain/entities/user';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(private readonly jwtService: JwtService) {}

  signPayload(payload: UserPayload): string {
    return this.jwtService.sign(payload);
  }

  async verifyToken(token: string): Promise<UserPayload> {
    try {
      return this.jwtService.verify<UserPayload>(token);
    } catch (error) {
      this.logger.error(`Error verifying token: ${error.message}`);
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
