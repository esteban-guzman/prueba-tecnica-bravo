import { Controller, Post, Param, Body, ParseUUIDPipe, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { SetRiskEvaluationUseCase } from '@modules/credits/application/use-cases/set-risk-evaluation.usecase';
import { SetRiskEvaluationDto } from '@modules/credits/application/dto/set-risk-evaluation.dto';
import { JwtAuthGuard } from '@modules/auth/infrastructure/guards/jwt-auth.guard';
import { Roles } from '@common/decorators/roles.decorator';
import { RolesGuard } from '@common/guards/roles.guard';

@ApiTags('credits')
@Controller('credits')
export class SetRiskEvaluationController {
  constructor(private readonly setRiskEvaluationUseCase: SetRiskEvaluationUseCase) {}

  @Post(':id/risk-evaluation/set')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'ANALYST')
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Set risk evaluation result for a credit' })
  @ApiParam({ name: 'id', description: 'Credit UUID' })
  @ApiResponse({
    status: 200,
    description: 'Risk evaluation result set',
  })
  @ApiResponse({ status: 404, description: 'Credit not found' })
  async setRiskEvaluation(@Param('id', ParseUUIDPipe) id: string, @Body() dto: SetRiskEvaluationDto): Promise<void> {
    return this.setRiskEvaluationUseCase.execute(id, dto.score, dto.level, dto.factors);
  }
}
