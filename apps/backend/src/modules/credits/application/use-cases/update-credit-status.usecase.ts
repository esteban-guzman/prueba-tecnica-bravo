import { Injectable, Inject, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { ICreditRepository, CREDIT_REPOSITORY } from '@modules/credits/domain/repositories/credit.repository.interface';
import { Credit } from '@modules/credits/domain/entities/credit.entity';
import { UpdateStatusDto } from '../dto/update-status.dto';
import { CreditMapper } from '../mappers/credit.mapper';
import { CreditResponseDto } from '../dto/credit-response.dto';
import { ApplicationCacheStrategy } from '@modules/cache/strategies/application-cache.strategy';

@Injectable()
export class UpdateCreditStatusUseCase {
  private readonly logger = new Logger(UpdateCreditStatusUseCase.name);

  constructor(
    @Inject(CREDIT_REPOSITORY)
    private readonly repository: ICreditRepository,
    private readonly cacheStrategy: ApplicationCacheStrategy,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async execute(id: string, dto: UpdateStatusDto): Promise<CreditResponseDto> {
    const credit = await this.repository.findById(id);
    if (!credit) {
      throw new NotFoundException(`Credit with ID ${id} not found`);
    }

    switch (dto.status) {
      case 'APPROVED':
        credit.approve();
        break;
      case 'REJECTED':
        if (!dto.reason) {
          throw new BadRequestException('Reason is required for rejection');
        }
        credit.reject(dto.reason);
        break;
      case 'CANCELLED':
        credit.cancel(dto.reason);
        break;
      default:
        throw new BadRequestException(`Invalid status: ${dto.status}`);
    }

    await this.repository.save(credit);

    const response = CreditMapper.toResponse(credit);
    await this.cacheStrategy.cacheApplication(response);

    await this.publishDomainEvents(credit);

    await this.cacheStrategy.invalidateAllApplicationLists();

    this.logger.log(`Credit ${id} status updated to ${dto.status}`);
    return response;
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
