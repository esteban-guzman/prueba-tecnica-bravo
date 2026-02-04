import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiBearerAuth } from '@nestjs/swagger';
import { CheckEmailExistsUseCase } from '@modules/credits/application/use-cases/check-email-exists.usecase';
import { JwtAuthGuard } from '@modules/auth/infrastructure/guards/jwt-auth.guard';

@ApiTags('credits')
@Controller('credits')
export class CheckEmailExistsController {
  constructor(private readonly checkEmailExistsUseCase: CheckEmailExistsUseCase) {}

  @Get('check/email')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Check if email already exists' })
  @ApiQuery({ name: 'email', description: 'Email address to check' })
  @ApiResponse({
    status: 200,
    description: 'Email existence check result',
    schema: {
      type: 'object',
      properties: {
        exists: { type: 'boolean' },
      },
    },
  })
  async checkEmail(@Query('email') email: string): Promise<{ exists: boolean }> {
    return this.checkEmailExistsUseCase.execute(email);
  }
}
