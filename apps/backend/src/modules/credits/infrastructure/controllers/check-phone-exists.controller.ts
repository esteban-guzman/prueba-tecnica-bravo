import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiBearerAuth } from '@nestjs/swagger';
import { CheckPhoneExistsUseCase } from '@modules/credits/application/use-cases/check-phone-exists.usecase';
import { JwtAuthGuard } from '@modules/auth/infrastructure/guards/jwt-auth.guard';

@ApiTags('credits')
@Controller('credits')
export class CheckPhoneExistsController {
  constructor(private readonly checkPhoneExistsUseCase: CheckPhoneExistsUseCase) {}

  @Get('check/phone')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Check if phone already exists' })
  @ApiQuery({ name: 'phone', description: 'Phone number to check' })
  @ApiResponse({
    status: 200,
    description: 'Phone existence check result',
    schema: {
      type: 'object',
      properties: {
        exists: { type: 'boolean' },
      },
    },
  })
  async checkPhone(@Query('phone') phone: string): Promise<{ exists: boolean }> {
    return this.checkPhoneExistsUseCase.execute(phone);
  }
}
