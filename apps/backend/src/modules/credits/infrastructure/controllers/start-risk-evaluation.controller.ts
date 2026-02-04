import { Controller, Post, Param, ParseUUIDPipe, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { StartRiskEvaluationUseCase } from '@modules/credits/application/use-cases/start-risk-evaluation.usecase';
import { JwtAuthGuard } from '@modules/auth/infrastructure/guards/jwt-auth.guard';
import { Roles } from '@common/decorators/roles.decorator';
import { RolesGuard } from '@common/guards/roles.guard';

@ApiTags('credits')
@Controller('credits')
export class StartRiskEvaluationController {
  constructor(private readonly startRiskEvaluationUseCase: StartRiskEvaluationUseCase) {}

  @Post(':id/risk-evaluation/start')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'ANALYST')
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Start risk evaluation for a credit' })
  @ApiParam({ name: 'id', description: 'Credit UUID' })
  @ApiResponse({
    status: 200,
    description: 'Risk evaluation started',
  })
  @ApiResponse({ status: 404, description: 'Credit not found' })
  async startRiskEvaluation(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.startRiskEvaluationUseCase.execute(id);
  }
}
