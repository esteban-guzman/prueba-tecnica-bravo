import { Processor, Process } from '@nestjs/bull';
import { Logger } from '@nestjs/common';
import { Job } from 'bull';
import { RiskEngineService } from '@modules/risk-engine/application/services/risk-engine.service';

export interface RiskEvaluationJob {
  creditId: string;
}

@Processor('risk-evaluation')
export class RiskEvaluationProcessor {
  private readonly logger = new Logger(RiskEvaluationProcessor.name);

  constructor(private readonly riskEngineService: RiskEngineService) {}

  @Process('evaluate')
  async handleRiskEvaluation(job: Job<RiskEvaluationJob>): Promise<void> {
    const { creditId } = job.data;

    this.logger.log(`Processing risk evaluation job for application: ${creditId}`);

    try {
      const result = await this.riskEngineService.evaluateApplication(creditId);

      this.logger.log(`Risk evaluation completed for ${creditId}: Score=${result.score}, Level=${result.level}`);
    } catch (error) {
      this.logger.error(`Error evaluating risk for application ${creditId}:`, error);
      throw error;
    }
  }
}
