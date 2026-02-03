import { Injectable } from '@nestjs/common';
import { CacheService } from '../services/cache.service';
import { ApplicationResponseDto, PaginatedApplicationsResponseDto, ApplicationStatsDto } from '../../applications/application/dto/application-response.dto';
import { FilterApplicationsDto } from '../../applications/application/dto/filter-applications.dto';

@Injectable()
export class ApplicationCacheStrategy {
  private readonly CACHE_PREFIX = 'app';
  private readonly APP_TTL = 600; // 10 minutes
  private readonly LIST_TTL = 300; // 5 minutes
  private readonly STATS_TTL = 900; // 15 minutes

  constructor(private readonly cacheService: CacheService) {}


  private getApplicationKey(id: string): string {
    return `${this.CACHE_PREFIX}:${id}`;
  }

  private getApplicationListKey(filters: FilterApplicationsDto): string {
    const country = filters.country || 'all';
    const status = filters.status || 'all';
    const page = filters.page || 1;
    const limit = filters.limit || 50;
    return `${this.CACHE_PREFIX}:list:${country}:${status}:${page}:${limit}`;
  }

  private getStatsKey(country?: string): string {
    return `${this.CACHE_PREFIX}:stats:${country || 'all'}`;
  }


  async cacheApplication(application: ApplicationResponseDto): Promise<void> {
    const key = this.getApplicationKey(application.id);
    await this.cacheService.set(key, application, this.APP_TTL);
  }

  async getApplication(id: string): Promise<ApplicationResponseDto | null> {
    const key = this.getApplicationKey(id);
    return this.cacheService.get<ApplicationResponseDto>(key);
  }

  async invalidateApplication(id: string): Promise<void> {
    const key = this.getApplicationKey(id);
    await this.cacheService.invalidate(key);
  }


  async cacheApplicationList(
    filters: FilterApplicationsDto,
    data: PaginatedApplicationsResponseDto,
  ): Promise<void> {
    const key = this.getApplicationListKey(filters);
    await this.cacheService.set(key, data, this.LIST_TTL);
  }

  async getApplicationList(
    filters: FilterApplicationsDto,
  ): Promise<PaginatedApplicationsResponseDto | null> {
    const key = this.getApplicationListKey(filters);
    return this.cacheService.get<PaginatedApplicationsResponseDto>(key);
  }

  async invalidateApplicationLists(country: string): Promise<void> {
    await this.cacheService.invalidate([
      `${this.CACHE_PREFIX}:list:${country}:*`,
      `${this.CACHE_PREFIX}:list:all:*`,
    ]);
  }


  async cacheStats(
    country: string | undefined,
    stats: ApplicationStatsDto,
  ): Promise<void> {
    const key = this.getStatsKey(country);
    await this.cacheService.set(key, stats, this.STATS_TTL);
  }

  async getStats(country?: string): Promise<ApplicationStatsDto | null> {
    const key = this.getStatsKey(country);
    return this.cacheService.get<ApplicationStatsDto>(key);
  }

  async invalidateStats(country?: string): Promise<void> {
    if (country) {
      await this.cacheService.invalidate([
        this.getStatsKey(country),
        this.getStatsKey(), // Also invalidate global stats
      ]);
    } else {
      await this.cacheService.invalidate(`${this.CACHE_PREFIX}:stats:*`);
    }
  }


  async cacheApplications(
    applications: ApplicationResponseDto[],
  ): Promise<void> {
    const entries = applications.map((app) => ({
      key: this.getApplicationKey(app.id),
      value: app,
      ttl: this.APP_TTL,
    }));
    await this.cacheService.mset(entries);
  }

  async getApplications(
    ids: string[],
  ): Promise<Map<string, ApplicationResponseDto>> {
    const keys = ids.map((id) => this.getApplicationKey(id));
    return this.cacheService.mget<ApplicationResponseDto>(keys);
  }

  async invalidateAll(): Promise<void> {
    await this.cacheService.invalidate(`${this.CACHE_PREFIX}:*`);
  }
}
