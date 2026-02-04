import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RegisterDto } from '@modules/auth/application/dtos/register.dto';
import { RegisterUseCase } from '@modules/auth/application/use-cases/register.usecase';

@ApiTags('auth')
@Controller('auth')
export class RegisterController {
  constructor(private readonly registerUseCase: RegisterUseCase) {}

  @Post('signup')
  @ApiOperation({ summary: 'Register a new user' })
  @ApiResponse({
    status: 201,
    description: 'User created',
  })
  async register(@Body() dto: RegisterDto) {
    const user = await this.registerUseCase.execute(dto);

    return {
      id: user.id,
      email: user.email,
      country: user.country,
      roles: user.roles,
      createdAt: user.createdAt,
    };
  }
}
