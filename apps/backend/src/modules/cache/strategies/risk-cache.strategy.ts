import { Injectable } from '@nestjs/common';
import { CacheService } from '../services/cache.service';

export interface RiskConfigCache {
  country: string;
  weights: Record<string, number>;
  thresholds: Record<string, number>;
  factors: string[];
}

export interface RiskResultCache {
  creditId: string;
  score: number;
  level: string;
  factors: Record<string, number>;
  evaluatedAt: string;
  recommendation?: string;
}

@Injectable()
export class RiskCacheStrategy {
  private readonly CACHE_PREFIX = 'risk';
  private readonly CONFIG_TTL = 3600; // 1 hour (configs change rarely)
  private readonly RESULT_TTL = 1800; // 30 minutes

  constructor(private readonly cacheService: CacheService) {}

  private getConfigKey(country: string): string {
    return `${this.CACHE_PREFIX}:config:${country}`;
  }

  private getResultKey(creditId: string): string {
    return `${this.CACHE_PREFIX}:result:${creditId}`;
  }

  async cacheConfig(country: string, config: RiskConfigCache): Promise<void> {
    const key = this.getConfigKey(country);
    await this.cacheService.set(key, config, this.CONFIG_TTL);
  }

  async getConfig(country: string): Promise<RiskConfigCache | null> {
    const key = this.getConfigKey(country);
    return this.cacheService.get<RiskConfigCache>(key);
  }

  async invalidateConfig(country: string): Promise<void> {
    const key = this.getConfigKey(country);
    await this.cacheService.invalidate(key);
  }

  async cacheResult(creditId: string, result: RiskResultCache): Promise<void> {
    const key = this.getResultKey(creditId);
    await this.cacheService.set(key, result, this.RESULT_TTL);
  }

  async getResult(creditId: string): Promise<RiskResultCache | null> {
    const key = this.getResultKey(creditId);
    return this.cacheService.get<RiskResultCache>(key);
  }

  async invalidateResult(creditId: string): Promise<void> {
    const key = this.getResultKey(creditId);
    await this.cacheService.invalidate(key);
  }

  async invalidateAll(): Promise<void> {
    await this.cacheService.invalidate(`${this.CACHE_PREFIX}:*`);
  }
}
