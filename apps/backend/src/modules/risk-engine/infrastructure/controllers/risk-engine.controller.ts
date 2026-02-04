import { Controller, Get, Post, Param, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { RiskEngineService, RiskEvaluationResult } from '@modules/risk-engine/application/services/risk-engine.service';
import { JwtAuthGuard } from '@modules/auth/infrastructure/guards/jwt-auth.guard';
import { SimulateRiskDto } from '@modules/risk-engine/application/dtos/simulate-risk.dto';
import { RiskEngineParamsDto } from '@modules/risk-engine/application/dtos/params.dto';

@ApiTags('risk-engine')
@Controller('risk-engine')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class RiskEngineController {
  constructor(private readonly riskEngineService: RiskEngineService) {}

  @Get('evaluate/:creditId')
  @ApiOperation({ summary: 'Evaluate risk for an application' })
  @ApiParam({ name: 'creditId', description: 'Credit UUID' })
  @ApiResponse({
    status: 200,
    description: 'Risk evaluation result',
  })
  async evaluate(@Param() params: RiskEngineParamsDto): Promise<RiskEvaluationResult> {
    return this.riskEngineService.evaluateApplication(params.creditId);
  }

  @Post('reevaluate/:creditId')
  @ApiOperation({ summary: 'Force re-evaluation of risk' })
  @ApiParam({ name: 'creditId', description: 'Credit UUID' })
  @ApiResponse({
    status: 200,
    description: 'Risk evaluation result (recalculated)',
  })
  async reevaluate(@Param() params: RiskEngineParamsDto): Promise<RiskEvaluationResult> {
    return this.riskEngineService.reevaluateApplication(params.creditId);
  }

  @Post('simulate')
  @ApiOperation({ summary: 'Simulate risk evaluation without creating application' })
  @ApiResponse({
    status: 200,
    description: 'Simulated risk evaluation result',
  })
  async simulate(@Body() dto: SimulateRiskDto): Promise<Omit<RiskEvaluationResult, 'creditId'>> {
    return this.riskEngineService.simulateRisk(dto);
  }
}
