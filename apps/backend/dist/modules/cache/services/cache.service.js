"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var CacheService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CacheService = void 0;
const common_1 = require("@nestjs/common");
const nestjs_redis_1 = require("@liaoliaots/nestjs-redis");
let CacheService = CacheService_1 = class CacheService {
    constructor(redisService) {
        this.redisService = redisService;
        this.logger = new common_1.Logger(CacheService_1.name);
        this.DEFAULT_TTL = 300;
    }
    get client() {
        return this.redisService.getOrThrow();
    }
    async get(key) {
        try {
            const data = await this.client.get(key);
            if (!data)
                return null;
            this.logger.debug(`Cache HIT: ${key}`);
            return JSON.parse(data);
        }
        catch (error) {
            this.logger.error(`Cache GET error for key ${key}:`, error);
            return null;
        }
    }
    async set(key, value, ttlSeconds) {
        try {
            const serialized = JSON.stringify(value);
            const ttl = ttlSeconds || this.DEFAULT_TTL;
            await this.client.setex(key, ttl, serialized);
            this.logger.debug(`Cache SET: ${key} (TTL: ${ttl}s)`);
        }
        catch (error) {
            this.logger.error(`Cache SET error for key ${key}:`, error);
        }
    }
    async invalidate(keyOrPattern) {
        try {
            const keys = Array.isArray(keyOrPattern) ? keyOrPattern : [keyOrPattern];
            for (const key of keys) {
                if (key.includes('*')) {
                    const matchedKeys = await this.client.keys(key);
                    if (matchedKeys.length > 0) {
                        await this.client.del(...matchedKeys);
                        this.logger.debug(`Cache INVALIDATE pattern: ${key} (${matchedKeys.length} keys)`);
                    }
                }
                else {
                    await this.client.del(key);
                    this.logger.debug(`Cache INVALIDATE: ${key}`);
                }
            }
        }
        catch (error) {
            this.logger.error(`Cache invalidation error:`, error);
        }
    }
    async remember(key, ttlSeconds, factory) {
        const cached = await this.get(key);
        if (cached)
            return cached;
        this.logger.debug(`Cache MISS: ${key}`);
        const fresh = await factory();
        await this.set(key, fresh, ttlSeconds);
        return fresh;
    }
    async mget(keys) {
        try {
            if (keys.length === 0)
                return new Map();
            const values = await this.client.mget(...keys);
            const result = new Map();
            keys.forEach((key, index) => {
                if (values[index]) {
                    try {
                        result.set(key, JSON.parse(values[index]));
                    }
                    catch {
                    }
                }
            });
            return result;
        }
        catch (error) {
            this.logger.error('Cache MGET error:', error);
            return new Map();
        }
    }
    async mset(entries) {
        try {
            const pipeline = this.client.pipeline();
            for (const entry of entries) {
                const serialized = JSON.stringify(entry.value);
                const ttl = entry.ttl || this.DEFAULT_TTL;
                pipeline.setex(entry.key, ttl, serialized);
            }
            await pipeline.exec();
            this.logger.debug(`Cache MSET: ${entries.length} keys`);
        }
        catch (error) {
            this.logger.error('Cache MSET error:', error);
        }
    }
    async increment(key, ttlSeconds) {
        try {
            const value = await this.client.incr(key);
            if (value === 1 && ttlSeconds) {
                await this.client.expire(key, ttlSeconds);
            }
            return value;
        }
        catch (error) {
            this.logger.error(`Cache INCREMENT error for key ${key}:`, error);
            return 0;
        }
    }
    async exists(key) {
        try {
            const result = await this.client.exists(key);
            return result === 1;
        }
        catch (error) {
            this.logger.error(`Cache EXISTS error for key ${key}:`, error);
            return false;
        }
    }
    async ttl(key) {
        try {
            return await this.client.ttl(key);
        }
        catch (error) {
            this.logger.error(`Cache TTL error for key ${key}:`, error);
            return -1;
        }
    }
    async flush() {
        try {
            await this.client.flushdb();
            this.logger.warn('Cache FLUSHED');
        }
        catch (error) {
            this.logger.error('Cache FLUSH error:', error);
        }
    }
};
exports.CacheService = CacheService;
exports.CacheService = CacheService = CacheService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [nestjs_redis_1.RedisService])
], CacheService);
//# sourceMappingURL=cache.service.js.map