import { Injectable, Inject, BadRequestException, Logger } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { ICreditRepository, CREDIT_REPOSITORY } from '@modules/credits/domain/repositories/credit.repository.interface';
import { Credit } from '@modules/credits/domain/entities/credit.entity';
import { CreateCreditDto } from '@modules/credits/application/dto/create-credit.dto';
import { CreditMapper } from '../mappers/credit.mapper';
import { CreditResponseDto } from '../dto/credit-response.dto';
import { ApplicationCacheStrategy } from '@modules/cache/strategies/application-cache.strategy';
import { DocumentNumberFactory } from '../factories/document-number.factory';
import { MoneyFactory } from '../factories/money.factory';

@Injectable()
export class CreateCreditUseCase {
  private readonly logger = new Logger(CreateCreditUseCase.name);

  constructor(
    @Inject(CREDIT_REPOSITORY)
    private readonly repository: ICreditRepository,
    private readonly documentNumberFactory: DocumentNumberFactory,
    private readonly moneyFactory: MoneyFactory,
    private readonly cacheStrategy: ApplicationCacheStrategy,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async execute(dto: CreateCreditDto): Promise<CreditResponseDto> {
    this.logger.log(`Creating credit for country: ${dto.country}`);

    const existing = await this.repository.findByDocumentNumber(dto.documentNumber, dto.country);
    if (existing) {
      throw new BadRequestException('A credit with this document number already exists');
    }

    const documentNumber = this.documentNumberFactory.createFromCountry(dto.documentNumber, dto.country);
    const requestedAmount = this.moneyFactory.createFromCountry(dto.requestedAmount, dto.country);
    const monthlyIncome = this.moneyFactory.createIncomeFromCountry(dto.monthlyIncome, dto.country);

    const credit = Credit.create({
      country: dto.country,
      fullName: dto.fullName,
      email: dto.email,
      phone: dto.phone,
      documentNumber,
      requestedAmount,
      monthlyIncome,
      employmentType: dto.employmentType,
      employmentMonths: dto.employmentMonths,
      timezone: dto.timezone ?? 'UTC',
    });

    await this.repository.save(credit);

    const response = CreditMapper.toResponse(credit);
    await this.cacheStrategy.cacheApplication(response);

    await this.publishDomainEvents(credit);

    await this.cacheStrategy.invalidateAllApplicationLists();

    this.logger.log(`Credit created: ${credit.id}`);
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
