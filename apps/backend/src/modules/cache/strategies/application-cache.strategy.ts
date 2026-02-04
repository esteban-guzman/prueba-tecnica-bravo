import { Injectable } from '@nestjs/common';
import { CacheService } from '@modules/cache/services/cache.service';
import {
  CreditResponseDto,
  PaginatedCreditsResponseDto,
  CreditStatsDto,
} from '@modules/credits/application/dto/credit-response.dto';
import { FilterCreditsDto } from '@modules/credits/application/dto/filter-credits.dto';
import { TimeCache } from '../enum/time.cache';

@Injectable()
export class ApplicationCacheStrategy {
  private readonly CACHE_PREFIX = 'app';

  constructor(private readonly cacheService: CacheService) {}

  private getApplicationKey(id: string): string {
    return `${this.CACHE_PREFIX}:${id}`;
  }

  private getApplicationListKey(filters: FilterCreditsDto): string {
    const country = (filters.country && filters.country.trim()) || 'all';
    const status = (filters.status && filters.status.trim()) || 'all';
    const page = filters.page || 1;
    const limit = filters.limit || 50;

    const fromDate = filters.fromDate || 'none';
    const toDate = filters.toDate || 'none';

    return `${this.CACHE_PREFIX}:list:${country}:${status}:${page}:${limit}:${fromDate}:${toDate}`;
  }

  private getStatsKey(country?: string): string {
    return `${this.CACHE_PREFIX}:status:${country || 'all'}`;
  }

  async cacheApplication(application: CreditResponseDto): Promise<void> {
    const key = this.getApplicationKey(application.id);

    await this.cacheService.set(key, application, TimeCache.CACHE_APPLICATION);
  }

  async getApplication(id: string): Promise<CreditResponseDto | null> {
    const key = this.getApplicationKey(id);
    return this.cacheService.get<CreditResponseDto>(key);
  }

  async invalidateApplication(id: string): Promise<void> {
    const key = this.getApplicationKey(id);
    await this.cacheService.invalidate(key);
  }

  async cacheApplicationList(filters: FilterCreditsDto, data: PaginatedCreditsResponseDto): Promise<void> {
    const key = this.getApplicationListKey(filters);
    await this.cacheService.set(key, data, TimeCache.CACHE_APPLICATION_LIST);
  }

  async getApplicationList(filters: FilterCreditsDto): Promise<PaginatedCreditsResponseDto | null> {
    const key = this.getApplicationListKey(filters);
    return this.cacheService.get<PaginatedCreditsResponseDto>(key);
  }

  async invalidateApplicationLists(country: string): Promise<void> {
    await this.cacheService.invalidate([`${this.CACHE_PREFIX}:list:${country}:*`, `${this.CACHE_PREFIX}:list:all:*`]);
  }

  async invalidateAllApplicationLists(): Promise<void> {
    await this.cacheService.invalidate(`${this.CACHE_PREFIX}:list:*`);
  }

  async cacheStats(country: string | undefined, stats: CreditStatsDto): Promise<void> {
    const key = this.getStatsKey(country);
    await this.cacheService.set(key, stats, TimeCache.CACHE_STATS);
  }

  async getStats(country?: string): Promise<CreditStatsDto | null> {
    const key = this.getStatsKey(country);
    return this.cacheService.get<CreditStatsDto>(key);
  }

  async invalidateStats(country?: string): Promise<void> {
    if (country) {
      await this.cacheService.invalidate([this.getStatsKey(country), this.getStatsKey()]);
      return;
    }

    await this.cacheService.invalidate(`${this.CACHE_PREFIX}:status:*`);
  }

  async cacheApplications(credits: CreditResponseDto[]): Promise<void> {
    const entries = credits.map((credit) => ({
      key: this.getApplicationKey(credit.id),
      value: credit,
      ttl: TimeCache.CACHE_APPLICATION,
    }));
    await this.cacheService.mset(entries);
  }

  async getApplications(ids: string[]): Promise<Map<string, CreditResponseDto>> {
    const keys = ids.map((id) => this.getApplicationKey(id));
    return this.cacheService.mget<CreditResponseDto>(keys);
  }

  async invalidateAll(): Promise<void> {
    await this.cacheService.invalidate(`${this.CACHE_PREFIX}:*`);
  }
}
