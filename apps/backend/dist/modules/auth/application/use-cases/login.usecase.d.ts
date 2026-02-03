import { AuthService, AuthResponse } from '../../application/services/auth.service';
import { LoginDto } from '../dtos/login.dto';
export declare class LoginUseCase {
    private readonly authService;
    constructor(authService: AuthService);
    execute(dto: LoginDto): Promise<AuthResponse>;
}
