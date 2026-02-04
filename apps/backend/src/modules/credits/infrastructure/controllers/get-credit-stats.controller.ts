import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { GetCreditStatsUseCase } from '@modules/credits/application/use-cases/get-credit-stats.usecase';
import { CreditStatsDto } from '@modules/credits/application/dto/credit-response.dto';
import { JwtAuthGuard } from '@modules/auth/infrastructure/guards/jwt-auth.guard';

@ApiTags('credits')
@Controller('credits')
export class GetCreditStatsController {
  constructor(private readonly getCreditStatsUseCase: GetCreditStatsUseCase) {}

  @Get('status')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get credit statistics by status' })
  @ApiQuery({ name: 'country', required: false, enum: ['ES', 'MX', 'PT'] })
  @ApiResponse({
    status: 200,
    description: 'Credit statistics',
    type: CreditStatsDto,
  })
  async getStats(@Query('country') country?: string): Promise<CreditStatsDto> {
    return this.getCreditStatsUseCase.execute(country);
  }
}
