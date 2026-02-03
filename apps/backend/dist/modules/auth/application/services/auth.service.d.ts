import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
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
export declare class AuthService {
    private readonly jwtService;
    private readonly configService;
    private readonly logger;
    constructor(jwtService: JwtService, configService: ConfigService);
    validateUser(email: string, password: string): Promise<UserPayload | null>;
    login(dto: LoginDto): Promise<AuthResponse>;
    verifyToken(token: string): Promise<UserPayload>;
    hashPassword(password: string): Promise<string>;
}
