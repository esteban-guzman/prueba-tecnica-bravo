import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';

export interface UserPayload {
  id: string;
  email: string;
  country: string;
  roles: string[];
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  user: {
    id: string;
    email: string;
    country: string;
    roles: string[];
  };
}

const MOCK_USERS = [
  {
    id: '1',
    email: 'admin@example.com',
    password: '$2b$10$rQZqFJ.VuPdT9UKp8T5VhOiR7i6VL3lN0xmS5lF3M7R8Y.Qv6aUeW', // "admin123"
    country: 'ES',
    roles: ['ADMIN', 'ANALYST'],
  },
  {
    id: '2',
    email: 'analyst.es@example.com',
    password: '$2b$10$rQZqFJ.VuPdT9UKp8T5VhOiR7i6VL3lN0xmS5lF3M7R8Y.Qv6aUeW', // "admin123"
    country: 'ES',
    roles: ['ANALYST'],
  },
  {
    id: '3',
    email: 'analyst.mx@example.com',
    password: '$2b$10$rQZqFJ.VuPdT9UKp8T5VhOiR7i6VL3lN0xmS5lF3M7R8Y.Qv6aUeW', // "admin123"
    country: 'MX',
    roles: ['ANALYST'],
  },
];

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async validateUser(email: string, password: string): Promise<UserPayload | null> {
    const user = MOCK_USERS.find((u) => u.email === email);

    if (!user) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return null;
    }

    return {
      id: user.id,
      email: user.email,
      country: user.country,
      roles: user.roles,
    };
  }

  async login(dto: LoginDto): Promise<AuthResponse> {
    const user = await this.validateUser(dto.email, dto.password);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload: UserPayload = {
      id: user.id,
      email: user.email,
      country: user.country,
      roles: user.roles,
    };

    const accessToken = this.jwtService.sign(payload);

    this.logger.log(`User logged in: ${user.email}`);

    return {
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        country: user.country,
        roles: user.roles,
      },
    };
  }

  async verifyToken(token: string): Promise<UserPayload> {
    try {
      return this.jwtService.verify<UserPayload>(token);
    } catch (error) {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }

  async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
  }
}
