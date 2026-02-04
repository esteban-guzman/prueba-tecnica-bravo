import { Injectable, Inject, Logger } from '@nestjs/common';
import {
  ICreditRepository,
  CREDIT_REPOSITORY,
  FilterCreditsParams,
} from '@modules/credits/domain/repositories/credit.repository.interface';
import { FilterCreditsDto } from '../dto/filter-credits.dto';
import { CreditMapper } from '../mappers/credit.mapper';
import { PaginatedCreditsResponseDto } from '../dto/credit-response.dto';
import { ApplicationCacheStrategy } from '@modules/cache/strategies/application-cache.strategy';

@Injectable()
export class FindAllCreditsUseCase {
  private readonly logger = new Logger(FindAllCreditsUseCase.name);

  constructor(
    @Inject(CREDIT_REPOSITORY)
    private readonly repository: ICreditRepository,
    private readonly cacheStrategy: ApplicationCacheStrategy,
  ) {}

  async execute(filters: FilterCreditsDto): Promise<PaginatedCreditsResponseDto> {
    // Normalizar filtros vacíos a undefined
    const normalizedFilters: FilterCreditsDto = {
      ...filters,
      country: filters.country && filters.country.trim() ? filters.country.trim() : undefined,
      status: filters.status && filters.status.trim() ? filters.status.trim() : undefined,
    };

    const cached = await this.cacheStrategy.getApplicationList(normalizedFilters);
    if (cached) {
      this.logger.debug(`Cache hit for credit list`);
      return cached;
    }

    const params: FilterCreditsParams = {
      country: normalizedFilters.country,
      status: normalizedFilters.status,
      fromDate: normalizedFilters.fromDate ? new Date(normalizedFilters.fromDate) : undefined,
      toDate: normalizedFilters.toDate ? new Date(normalizedFilters.toDate) : undefined,
      page: normalizedFilters.page,
      limit: normalizedFilters.limit,
    };

    const result = await this.repository.findAll(params);

    const response: PaginatedCreditsResponseDto = {
      data: CreditMapper.toResponseList(result.data),
      total: result.total,
      page: result.page,
      limit: result.limit,
      totalPages: result.totalPages,
    };

    await this.cacheStrategy.cacheApplicationList(normalizedFilters, response);

    return response;
  }
}
