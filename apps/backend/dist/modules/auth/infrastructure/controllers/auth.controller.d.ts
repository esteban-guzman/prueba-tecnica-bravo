import { AuthService, AuthResponse } from '../../application/services/auth.service';
declare class LoginRequestDto {
    email: string;
    password: string;
}
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(dto: LoginRequestDto): Promise<AuthResponse>;
    getProfile(req: any): {
        id: any;
        email: any;
        country: any;
        roles: any;
    };
    verifyToken(req: any): {
        valid: boolean;
        user: {
            id: any;
            email: any;
            country: any;
            roles: any;
        };
    };
}
export {};
