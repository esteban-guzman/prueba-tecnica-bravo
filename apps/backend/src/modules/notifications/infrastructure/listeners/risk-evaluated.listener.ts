import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { RiskEvaluatedEvent } from '../../../risk-engine/domain/events/risk-evaluated.event';
import { NotificationService } from '../../application/services/notification.service';

@Injectable()
export class RiskEvaluatedListener {
  private readonly logger = new Logger(RiskEvaluatedListener.name);

  constructor(private readonly notificationService: NotificationService) {}

  @OnEvent('RiskEvaluated')
  async handleRiskEvaluated(event: RiskEvaluatedEvent): Promise<void> {
    this.logger.log(
      `Handling RiskEvaluated for: ${event.applicationId} - Score: ${event.score}, Level: ${event.level}`,
    );

    try {
      await this.notificationService.notifyRiskEvaluationCompleted(
        event.applicationId,
        event.score,
        event.level,
      );

      if (event.level === 'HIGH') {
        this.logger.warn(
          `High risk application detected: ${event.applicationId}`,
        );
      }
    } catch (error) {
      this.logger.error(`Error handling risk evaluated event: ${error.message}`);
    }
  }
}
