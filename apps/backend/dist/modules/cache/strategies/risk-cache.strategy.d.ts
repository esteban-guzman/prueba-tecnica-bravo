import { CacheService } from '../services/cache.service';
export interface RiskConfigCache {
    country: string;
    weights: Record<string, number>;
    thresholds: Record<string, number>;
    factors: string[];
}
export interface RiskResultCache {
    applicationId: string;
    score: number;
    level: string;
    factors: Record<string, number>;
    evaluatedAt: string;
}
export declare class RiskCacheStrategy {
    private readonly cacheService;
    private readonly CACHE_PREFIX;
    private readonly CONFIG_TTL;
    private readonly RESULT_TTL;
    constructor(cacheService: CacheService);
    private getConfigKey;
    private getResultKey;
    cacheConfig(country: string, config: RiskConfigCache): Promise<void>;
    getConfig(country: string): Promise<RiskConfigCache | null>;
    invalidateConfig(country: string): Promise<void>;
    cacheResult(applicationId: string, result: RiskResultCache): Promise<void>;
    getResult(applicationId: string): Promise<RiskResultCache | null>;
    invalidateResult(applicationId: string): Promise<void>;
    invalidateAll(): Promise<void>;
}
