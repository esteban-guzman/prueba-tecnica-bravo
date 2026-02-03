import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { ApplicationCreatedEvent } from '../../../applications/domain/events/application-created.event';
import { RiskEngineService } from '../../application/services/risk-engine.service';

@Injectable()
export class RiskEngineApplicationCreatedListener {
  private readonly logger = new Logger(RiskEngineApplicationCreatedListener.name);

  constructor(private readonly riskEngine: RiskEngineService) {}

  @OnEvent('ApplicationCreated')
  async handleApplicationCreated(event: ApplicationCreatedEvent): Promise<void> {
    this.logger.log(
      `Received ApplicationCreated event for: ${event.applicationId}`,
    );

    try {
      await new Promise((resolve) => setTimeout(resolve, 100));

      const result = await this.riskEngine.evaluateApplication(event.applicationId);

      this.logger.log(
        `Risk evaluation completed for ${event.applicationId}: ` +
        `Score=${result.score}, Level=${result.level}`,
      );
    } catch (error) {
      this.logger.error(
        `Error evaluating risk for application ${event.applicationId}:`,
        error,
      );
    }
  }
}
