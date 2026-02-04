import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { ApplicationCreatedEvent } from '@modules/credits/domain/events/application-created.event';
import { StatusChangedEvent } from '@modules/credits/domain/events/status-changed.event';
import { EventsService } from '@modules/events/services/events.service';
import { RiskEvaluatedEvent } from '@modules/risk-engine/domain/events/risk-evaluated.event';

@Injectable()
export class CreditEventsListener {
  private readonly logger = new Logger(CreditEventsListener.name);

  constructor(private readonly eventsService: EventsService) {}

  @OnEvent('CreditCreated')
  async handleApplicationCreated(event: ApplicationCreatedEvent): Promise<void> {
    this.logger.log(`Credit created: ${event.creditId} (${event.country})`);

    await this.eventsService.emitToCountry(event.country, 'credit:created', {
      creditId: event.creditId,
      country: event.country,
      requestedAmount: event.requestedAmount,
      currency: event.currency,
      timestamp: event.occurredAt.toISOString(),
    });
  }

  @OnEvent('StatusChanged')
  async handleStatusChanged(event: StatusChangedEvent): Promise<void> {
    this.logger.log(`Status changed for ${event.creditId}: ${event.previousStatus} -> ${event.newStatus}`);

    await this.eventsService.emitToApplication(event.creditId, 'credit:status-changed', {
      creditId: event.creditId,
      previousStatus: event.previousStatus,
      newStatus: event.newStatus,
      reason: event.reason,
      timestamp: event.occurredAt.toISOString(),
    });
  }

  @OnEvent('RiskEvaluated')
  async handleRiskEvaluated(event: RiskEvaluatedEvent): Promise<void> {
    this.logger.log(`Risk evaluated for ${event.creditId}: Score ${event.score}, Level ${event.level}`);

    await this.eventsService.emitToApplication(event.creditId, 'credit:risk-evaluated', {
      creditId: event.creditId,
      score: event.score,
      level: event.level,
      factors: event.factors,
      recommendation: event.recommendation,
      timestamp: event.occurredAt.toISOString(),
    });
  }
}
