import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { WebhooksService } from '../../application/services/webhooks.service';
import { ApplicationCreatedEvent } from '@modules/credits/domain/events/application-created.event';
import { StatusChangedEvent } from '@modules/credits/domain/events/status-changed.event';
import { ApplicationApprovedEvent } from '@modules/credits/domain/events/application-approved.event';
import { RiskEvaluatedEvent } from '@modules/risk-engine/domain/events/risk-evaluated.event';

@Injectable()
export class WebhooksEventsListener {
  private readonly logger = new Logger(WebhooksEventsListener.name);

  constructor(private readonly webhooksService: WebhooksService) {}

  @OnEvent('CreditCreated')
  async handleCreditCreated(event: ApplicationCreatedEvent): Promise<void> {
    this.logger.debug(`Dispatching webhook for CreditCreated event: ${event.creditId}`);
    await this.webhooksService.dispatch('application.created', {
      creditId: event.creditId,
      country: event.country,
      requestedAmount: event.requestedAmount,
      currency: event.currency,
      documentNumber: event.documentNumber,
      timestamp: event.occurredAt.toISOString(),
    });
  }

  @OnEvent('StatusChanged')
  async handleStatusChanged(event: StatusChangedEvent): Promise<void> {
    this.logger.debug(`Dispatching webhook for StatusChanged event: ${event.creditId}`);
    await this.webhooksService.dispatch('application.status_changed', {
      creditId: event.creditId,
      previousStatus: event.previousStatus,
      newStatus: event.newStatus,
      reason: event.reason,
      timestamp: event.occurredAt.toISOString(),
    });
  }

  @OnEvent('ApplicationApproved')
  async handleApplicationApproved(event: ApplicationApprovedEvent): Promise<void> {
    this.logger.debug(`Dispatching webhook for ApplicationApproved event: ${event.creditId}`);
    await this.webhooksService.dispatch('application.approved', {
      creditId: event.creditId,
      country: event.country,
      approvedAmount: event.approvedAmount,
      riskScore: event.riskScore,
      riskLevel: event.riskLevel,
      timestamp: event.occurredAt.toISOString(),
    });
  }

  @OnEvent('RiskEvaluated')
  async handleRiskEvaluated(event: RiskEvaluatedEvent): Promise<void> {
    this.logger.debug(`Dispatching webhook for RiskEvaluated event: ${event.creditId}`);
    await this.webhooksService.dispatch('risk.evaluated', {
      creditId: event.creditId,
      score: event.score,
      level: event.level,
      factors: event.factors,
      recommendation: event.recommendation,
      timestamp: event.occurredAt.toISOString(),
    });
  }
}
