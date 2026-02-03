import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { ApplicationCreatedEvent } from '../../domain/events/application-created.event';
import { StatusChangedEvent } from '../../domain/events/status-changed.event';
import { EventsService } from '../../../events/services/events.service';

@Injectable()
export class ApplicationEventsListener {
  private readonly logger = new Logger(ApplicationEventsListener.name);

  constructor(private readonly eventsService: EventsService) {}

  @OnEvent('ApplicationCreated')
  async handleApplicationCreated(event: ApplicationCreatedEvent): Promise<void> {
    this.logger.log(
      `Application created: ${event.applicationId} (${event.country})`,
    );

    await this.eventsService.emitToCountry(event.country, 'application:created', {
      applicationId: event.applicationId,
      country: event.country,
      requestedAmount: event.requestedAmount,
      currency: event.currency,
      timestamp: event.occurredAt.toISOString(),
    });
  }

  @OnEvent('StatusChanged')
  async handleStatusChanged(event: StatusChangedEvent): Promise<void> {
    this.logger.log(
      `Status changed for ${event.applicationId}: ${event.previousStatus} -> ${event.newStatus}`,
    );

    await this.eventsService.emitToApplication(
      event.applicationId,
      'application:status-changed',
      {
        applicationId: event.applicationId,
        previousStatus: event.previousStatus,
        newStatus: event.newStatus,
        reason: event.reason,
        timestamp: event.occurredAt.toISOString(),
      },
    );
  }
}
