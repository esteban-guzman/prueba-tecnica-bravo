import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { RiskEvaluatedEvent } from '@modules/risk-engine/domain/events/risk-evaluated.event';
import { NotificationService } from '@modules/notifications/application/services/notification.service';

@Injectable()
export class RiskEvaluatedListener {
  private readonly logger = new Logger(RiskEvaluatedListener.name);

  constructor(private readonly notificationService: NotificationService) {}

  @OnEvent('RiskEvaluated')
  async handleRiskEvaluated(event: RiskEvaluatedEvent): Promise<void> {
    this.logger.log(`Handling RiskEvaluated for: ${event.creditId} - Score: ${event.score}, Level: ${event.level}`);

    try {
      await this.notificationService.notifyRiskEvaluationCompleted(event.creditId, event.score, event.level);

      if (event.level === 'HIGH') {
        this.logger.warn(`High risk application detected: ${event.creditId}`);
      }
    } catch (error) {
      this.logger.error(`Error handling risk evaluated event: ${error.message}`);
    }
  }
}
