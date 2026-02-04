import { Injectable, Inject, Logger } from '@nestjs/common';
import { ICreditRepository, CREDIT_REPOSITORY } from '@modules/credits/domain/repositories/credit.repository.interface';
import { CreditStatsDto } from '../dto/credit-response.dto';
import { ApplicationCacheStrategy } from '@modules/cache/strategies/application-cache.strategy';

@Injectable()
export class GetCreditStatsUseCase {
  private readonly logger = new Logger(GetCreditStatsUseCase.name);

  constructor(
    @Inject(CREDIT_REPOSITORY)
    private readonly repository: ICreditRepository,
    private readonly cacheStrategy: ApplicationCacheStrategy,
  ) {}

  async execute(country?: string): Promise<CreditStatsDto> {
    const cached = await this.cacheStrategy.getStats(country);
    if (cached) {
      return cached;
    }

    const stats = await this.repository.countByStatus(country);

    const response: CreditStatsDto = {
      PENDING: stats.PENDING || 0,
      RISK_EVALUATION: stats.RISK_EVALUATION || 0,
      ADDITIONAL_REVIEW: stats.ADDITIONAL_REVIEW || 0,
      APPROVED: stats.APPROVED || 0,
      REJECTED: stats.REJECTED || 0,
      CANCELLED: stats.CANCELLED || 0,
      DISBURSED: stats.DISBURSED || 0,
    };

    await this.cacheStrategy.cacheStats(country, response);

    return response;
  }
}
