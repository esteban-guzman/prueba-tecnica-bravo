import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { ApplicationCacheStrategy } from '@modules/cache/strategies/application-cache.strategy';
import { RiskCacheStrategy } from '@modules/cache/strategies/risk-cache.strategy';
import { SPAIN_RISK_CONFIG } from '@modules/risk-engine/application/config/spain.risk-config';
import { MEXICO_RISK_CONFIG } from '@modules/risk-engine/application/config/mexico.risk-config';
import { RiskConfig } from '@/modules/risk-engine/application/config/risk-config.interface';

@Injectable()
export class CacheWarmingService implements OnModuleInit {
  private readonly logger = new Logger(CacheWarmingService.name);

  constructor(
    private readonly applicationCache: ApplicationCacheStrategy,
    private readonly riskCache: RiskCacheStrategy,
  ) {}

  async onModuleInit() {
    await this.warmupRiskConfigs();
  }

  private async warmupRiskConfigs(): Promise<void> {
    this.logger.log('Warming up risk configurations...');

    const configs: Array<{ country: string; config: RiskConfig }> = [
      { country: 'ES', config: SPAIN_RISK_CONFIG },
      { country: 'MX', config: MEXICO_RISK_CONFIG },
      { country: 'PT', config: SPAIN_RISK_CONFIG },
    ];

    for (const { country, config } of configs) {
      const cacheConfig: RiskConfig = {
        country,
        weights: config.weights,
        thresholds: config.thresholds,
        employmentScores: config.employmentScores,
      };
      await this.riskCache.cacheConfig(country, cacheConfig);
      this.logger.debug(`Cached risk config for ${country}`);
    }

    this.logger.log('Risk configurations warmed up');
  }

  @Cron(CronExpression.EVERY_5_MINUTES)
  async warmupFrequentData(): Promise<void> {
    this.logger.debug('Running periodic cache warming...');

    await this.warmupRiskConfigs();
  }

  async forceRefreshAll(): Promise<void> {
    this.logger.log('Force refreshing all caches...');

    await this.applicationCache.invalidateAll();
    await this.riskCache.invalidateAll();

    await this.warmupRiskConfigs();

    this.logger.log('All caches refreshed');
  }
}
