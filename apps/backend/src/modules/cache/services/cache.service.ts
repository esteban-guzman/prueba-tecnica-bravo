import { Injectable, Logger } from '@nestjs/common';
import { RedisService } from '@liaoliaots/nestjs-redis';
import Redis from 'ioredis';

@Injectable()
export class CacheService {
  private readonly logger = new Logger(CacheService.name);
  private readonly DEFAULT_TTL = 300; // 5 minutes

  constructor(private readonly redisService: RedisService) {}

  private get client(): Redis {
    return this.redisService.getOrThrow();
  }

  async get<T>(key: string): Promise<T | null> {
    try {
      const data = await this.client.get(key);
      if (!data) return null;

      this.logger.debug(`Cache HIT: ${key}`);
      return JSON.parse(data) as T;
    } catch (error) {
      this.logger.error(`Cache GET error for key ${key}:`, error);
      return null;
    }
  }

  async set(key: string, value: any, ttlSeconds?: number): Promise<void> {
    try {
      const serialized = JSON.stringify(value);
      const ttl = ttlSeconds || this.DEFAULT_TTL;

      await this.client.setex(key, ttl, serialized);
      this.logger.debug(`Cache SET: ${key} (TTL: ${ttl}s)`);
    } catch (error) {
      this.logger.error(`Cache SET error for key ${key}:`, error);
    }
  }

  async invalidate(keyOrPattern: string | string[]): Promise<void> {
    try {
      const keys = Array.isArray(keyOrPattern) ? keyOrPattern : [keyOrPattern];

      for (const key of keys) {
        if (key.includes('*')) {
          const matchedKeys = await this.client.keys(key);
          if (matchedKeys.length > 0) {
          await this.client.del(...matchedKeys);
            this.logger.debug(
              `Cache INVALIDATE pattern: ${key} (${matchedKeys.length} keys)`,
            );
          }
        } else {
          await this.client.del(key);
          this.logger.debug(`Cache INVALIDATE: ${key}`);
        }
      }
    } catch (error) {
      this.logger.error(`Cache invalidation error:`, error);
    }
  }

  async remember<T>(
    key: string,
    ttlSeconds: number,
    factory: () => Promise<T>,
  ): Promise<T> {
    const cached = await this.get<T>(key);
    if (cached) return cached;

    this.logger.debug(`Cache MISS: ${key}`);

    const fresh = await factory();

    await this.set(key, fresh, ttlSeconds);

    return fresh;
  }

  async mget<T>(keys: string[]): Promise<Map<string, T>> {
    try {
      if (keys.length === 0) return new Map();

      const values = await this.client.mget(...keys);
      const result = new Map<string, T>();

      keys.forEach((key, index) => {
        if (values[index]) {
          try {
            result.set(key, JSON.parse(values[index]) as T);
          } catch {
          }
        }
      });

      return result;
    } catch (error) {
      this.logger.error('Cache MGET error:', error);
      return new Map();
    }
  }

  async mset(
    entries: Array<{ key: string; value: any; ttl?: number }>,
  ): Promise<void> {
    try {
      const pipeline = this.client.pipeline();

      for (const entry of entries) {
        const serialized = JSON.stringify(entry.value);
        const ttl = entry.ttl || this.DEFAULT_TTL;
        pipeline.setex(entry.key, ttl, serialized);
      }

      await pipeline.exec();
      this.logger.debug(`Cache MSET: ${entries.length} keys`);
    } catch (error) {
      this.logger.error('Cache MSET error:', error);
    }
  }

  async increment(key: string, ttlSeconds?: number): Promise<number> {
    try {
      const value = await this.client.incr(key);

      if (value === 1 && ttlSeconds) {
        await this.client.expire(key, ttlSeconds);
      }

      return value;
    } catch (error) {
      this.logger.error(`Cache INCREMENT error for key ${key}:`, error);
      return 0;
    }
  }

  async exists(key: string): Promise<boolean> {
    try {
      const result = await this.client.exists(key);
      return result === 1;
    } catch (error) {
      this.logger.error(`Cache EXISTS error for key ${key}:`, error);
      return false;
    }
  }

  async ttl(key: string): Promise<number> {
    try {
      return await this.client.ttl(key);
    } catch (error) {
      this.logger.error(`Cache TTL error for key ${key}:`, error);
      return -1;
    }
  }

  async flush(): Promise<void> {
    try {
      await this.client.flushdb();
      this.logger.warn('Cache FLUSHED');
    } catch (error) {
      this.logger.error('Cache FLUSH error:', error);
    }
  }
}
