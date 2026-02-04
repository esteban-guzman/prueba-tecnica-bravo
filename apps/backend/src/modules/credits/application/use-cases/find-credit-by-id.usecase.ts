import { Injectable, Inject, NotFoundException, Logger } from '@nestjs/common';
import { ICreditRepository, CREDIT_REPOSITORY } from '@modules/credits/domain/repositories/credit.repository.interface';
import { CreditMapper } from '../mappers/credit.mapper';
import { CreditResponseDto } from '../dto/credit-response.dto';
import { ApplicationCacheStrategy } from '@modules/cache/strategies/application-cache.strategy';

@Injectable()
export class FindCreditByIdUseCase {
  private readonly logger = new Logger(FindCreditByIdUseCase.name);

  constructor(
    @Inject(CREDIT_REPOSITORY)
    private readonly repository: ICreditRepository,
    private readonly cacheStrategy: ApplicationCacheStrategy,
  ) {}

  async execute(id: string): Promise<CreditResponseDto> {
    const cached = await this.cacheStrategy.getApplication(id);
    if (cached) {
      this.logger.debug(`Cache hit for credit: ${id}`);
      return cached;
    }

    const credit = await this.repository.findById(id);
    if (!credit) {
      throw new NotFoundException(`Credit with ID ${id} not found`);
    }

    const response = CreditMapper.toResponse(credit);
    await this.cacheStrategy.cacheApplication(response);

    return response;
  }
}
