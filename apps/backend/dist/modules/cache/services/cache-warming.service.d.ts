import { OnModuleInit } from '@nestjs/common';
import { ApplicationCacheStrategy } from '../strategies/application-cache.strategy';
import { RiskCacheStrategy } from '../strategies/risk-cache.strategy';
export declare class CacheWarmingService implements OnModuleInit {
    private readonly applicationCache;
    private readonly riskCache;
    private readonly logger;
    constructor(applicationCache: ApplicationCacheStrategy, riskCache: RiskCacheStrategy);
    onModuleInit(): Promise<void>;
    private warmupRiskConfigs;
    warmupFrequentData(): Promise<void>;
    forceRefreshAll(): Promise<void>;
}
