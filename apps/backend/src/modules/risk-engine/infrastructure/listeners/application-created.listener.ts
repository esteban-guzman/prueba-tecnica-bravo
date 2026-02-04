import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { ApplicationCreatedEvent } from '@modules/credits/domain/events/application-created.event';
import { JobProducer } from '@modules/jobs/producers/job.producer';
import { StartRiskEvaluationUseCase } from '@modules/credits/application/use-cases/start-risk-evaluation.usecase';

@Injectable()
export class RiskEngineApplicationCreatedListener {
  private readonly logger = new Logger(RiskEngineApplicationCreatedListener.name);

  constructor(
    private readonly jobProducer: JobProducer,
    private readonly startRiskEvaluationUseCase: StartRiskEvaluationUseCase,
  ) {}

  @OnEvent('CreditCreated')
  async handleApplicationCreated(event: ApplicationCreatedEvent): Promise<void> {
    this.logger.log(`Received CreditCreated event for: ${event.creditId}`);

    try {
      await this.startRiskEvaluationUseCase.execute(event.creditId);
      await this.jobProducer.addRiskEvaluation(event.creditId);

      this.logger.log(`Risk evaluation job enqueued for application: ${event.creditId}`);
    } catch (error) {
      this.logger.error(`Error enqueueing risk evaluation for application ${event.creditId}:`, error);
    }
  }
}
