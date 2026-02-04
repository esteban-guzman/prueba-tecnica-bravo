import { RedisModuleOptions } from '@liaoliaots/nestjs-redis';

export const redisConfig = (): RedisModuleOptions => ({
  config: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT as string, 10) || 6379,
    password: process.env.REDIS_PASSWORD || undefined,

    retryStrategy: (times: number) => {
      if (times > 3) {
        console.error('Redis connection failed after 3 retries');
        return null;
      }

      return Math.min(times * 200, 2000);
    },

    maxRetriesPerRequest: 3,
    enableReadyCheck: true,

    keyPrefix: 'loan:',
  },
});

export const bullRedisConfig = () => ({
  host: process.env.BULL_REDIS_HOST || process.env.REDIS_HOST || 'localhost',
  port: parseInt((process.env.BULL_REDIS_PORT as string) ?? (process.env.REDIS_PORT as string) ?? '6379', 10),
  password: process.env.REDIS_PASSWORD || undefined,
});

export default redisConfig;
