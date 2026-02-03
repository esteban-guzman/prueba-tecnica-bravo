import { Module, Global } from '@nestjs/common';
import { RedisModule } from '@liaoliaots/nestjs-redis';
import { redisConfig } from '../../config/redis.config';
import { CacheService } from './services/cache.service';
import { ApplicationCacheStrategy } from './strategies/application-cache.strategy';
import { RiskCacheStrategy } from './strategies/risk-cache.strategy';
import { CacheWarmingService } from './services/cache-warming.service';

@Global()
@Module({
  imports: [
    RedisModule.forRoot(redisConfig()),
  ],
  providers: [
    CacheService,
    ApplicationCacheStrategy,
    RiskCacheStrategy,
    CacheWarmingService,
  ],
  exports: [
    CacheService,
    ApplicationCacheStrategy,
    RiskCacheStrategy,
  ],
})
export class CacheModule {}
