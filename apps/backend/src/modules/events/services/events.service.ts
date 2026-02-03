import { Injectable, Logger } from '@nestjs/common';
import { EventsGateway } from '../gateways/events.gateway';

@Injectable()
export class EventsService {
  private readonly logger = new Logger(EventsService.name);

  constructor(private readonly eventsGateway: EventsGateway) {}

  async emitToApplication(
    applicationId: string,
    event: string,
    data: any,
  ): Promise<void> {
    try {
      this.eventsGateway.emitToApplication(applicationId, event, data);
      this.logger.debug(`Event ${event} emitted to application ${applicationId}`);
    } catch (error) {
      this.logger.error(`Error emitting event to application: ${error.message}`);
    }
  }

  async emitToCountry(
    country: string,
    event: string,
    data: any,
  ): Promise<void> {
    try {
      this.eventsGateway.emitToCountry(country, event, data);
      this.logger.debug(`Event ${event} emitted to country ${country}`);
    } catch (error) {
      this.logger.error(`Error emitting event to country: ${error.message}`);
    }
  }

  async broadcast(event: string, data: any): Promise<void> {
    try {
      this.eventsGateway.broadcast(event, data);
      this.logger.debug(`Event ${event} broadcast to all clients`);
    } catch (error) {
      this.logger.error(`Error broadcasting event: ${error.message}`);
    }
  }

  async notifyNewApplication(
    applicationId: string,
    country: string,
    amount: number,
  ): Promise<void> {
    await this.emitToCountry(country, 'application:new', {
      applicationId,
      country,
      amount,
      timestamp: new Date().toISOString(),
    });
  }

  async notifyStatusChange(
    applicationId: string,
    previousStatus: string,
    newStatus: string,
  ): Promise<void> {
    await this.emitToApplication(applicationId, 'application:status-changed', {
      applicationId,
      previousStatus,
      newStatus,
      timestamp: new Date().toISOString(),
    });
  }

  async notifyRiskEvaluation(
    applicationId: string,
    score: number,
    level: string,
  ): Promise<void> {
    await this.emitToApplication(applicationId, 'application:risk-evaluated', {
      applicationId,
      score,
      level,
      timestamp: new Date().toISOString(),
    });
  }
}
