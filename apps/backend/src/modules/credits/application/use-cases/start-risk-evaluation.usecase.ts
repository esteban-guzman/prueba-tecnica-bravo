import { Injectable, Inject, Logger } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { ICreditRepository, CREDIT_REPOSITORY } from '@modules/credits/domain/repositories/credit.repository.interface';
import { Credit } from '@modules/credits/domain/entities/credit.entity';
import { CreditMapper } from '../mappers/credit.mapper';
import { ApplicationCacheStrategy } from '@modules/cache/strategies/application-cache.strategy';

@Injectable()
export class StartRiskEvaluationUseCase {
  private readonly logger = new Logger(StartRiskEvaluationUseCase.name);

  constructor(
    @Inject(CREDIT_REPOSITORY)
    private readonly repository: ICreditRepository,
    private readonly cacheStrategy: ApplicationCacheStrategy,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async execute(id: string): Promise<void> {
    const credit = await this.repository.findById(id);

    if (!credit) {
      this.logger.error(`Credit ${id} not found for risk evaluation`);
      return;
    }

    credit.startRiskEvaluation();
    await this.repository.save(credit);

    const response = CreditMapper.toResponse(credit);
    await this.cacheStrategy.cacheApplication(response);

    await this.publishDomainEvents(credit);
  }

  private async publishDomainEvents(credit: Credit): Promise<void> {
    const events = credit.getDomainEvents();
    for (const event of events) {
      if (event && typeof event === 'object' && 'eventName' in event) {
        const domainEvent = event as { eventName: string; [key: string]: unknown };
        this.logger.debug(`Publishing event: ${domainEvent.eventName}`);
        this.eventEmitter.emit(domainEvent.eventName, event);
      }
    }
    credit.clearDomainEvents();
  }
}
