import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  ParseUUIDPipe,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { RiskEngineService, RiskEvaluationResult } from '../../application/services/risk-engine.service';
import { JwtAuthGuard } from '../../../auth/infrastructure/guards/jwt-auth.guard';

class SimulateRiskDto {
  country: string;
  requestedAmount: number;
  monthlyIncome: number;
  employmentType: string;
  employmentMonths: number;
}

@ApiTags('risk-engine')
@Controller('risk-engine')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class RiskEngineController {
  constructor(private readonly riskEngineService: RiskEngineService) {}

  @Get('evaluate/:applicationId')
  @ApiOperation({ summary: 'Evaluate risk for an application' })
  @ApiParam({ name: 'applicationId', description: 'Application UUID' })
  @ApiResponse({
    status: 200,
    description: 'Risk evaluation result',
  })
  async evaluate(
    @Param('applicationId', ParseUUIDPipe) applicationId: string,
  ): Promise<RiskEvaluationResult> {
    return this.riskEngineService.evaluateApplication(applicationId);
  }

  @Post('reevaluate/:applicationId')
  @ApiOperation({ summary: 'Force re-evaluation of risk' })
  @ApiParam({ name: 'applicationId', description: 'Application UUID' })
  @ApiResponse({
    status: 200,
    description: 'Risk evaluation result (recalculated)',
  })
  async reevaluate(
    @Param('applicationId', ParseUUIDPipe) applicationId: string,
  ): Promise<RiskEvaluationResult> {
    return this.riskEngineService.reevaluateApplication(applicationId);
  }

  @Post('simulate')
  @ApiOperation({ summary: 'Simulate risk evaluation without creating application' })
  @ApiResponse({
    status: 200,
    description: 'Simulated risk evaluation result',
  })
  async simulate(
    @Body() dto: SimulateRiskDto,
  ): Promise<Omit<RiskEvaluationResult, 'applicationId'>> {
    return this.riskEngineService.simulateRisk(dto);
  }
}
