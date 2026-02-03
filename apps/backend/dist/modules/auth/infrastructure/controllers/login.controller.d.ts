import { LoginUseCase } from '../../../application/use-cases/login.usecase';
import { LoginDto } from '../../../application/dtos/login.dto';
export declare class LoginController {
    private readonly loginUseCase;
    constructor(loginUseCase: LoginUseCase);
    login(dto: LoginDto): Promise<any>;
}
