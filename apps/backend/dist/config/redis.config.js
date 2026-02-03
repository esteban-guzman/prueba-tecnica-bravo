"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bullRedisConfig = exports.redisConfig = void 0;
const redisConfig = () => ({
    config: {
        host: process.env.REDIS_HOST || 'localhost',
        port: parseInt(process.env.REDIS_PORT, 10) || 6379,
        password: process.env.REDIS_PASSWORD || undefined,
        retryStrategy: (times) => {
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
exports.redisConfig = redisConfig;
const bullRedisConfig = () => ({
    host: process.env.BULL_REDIS_HOST || process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.BULL_REDIS_PORT ?? process.env.REDIS_PORT ?? '6379', 10),
    password: process.env.REDIS_PASSWORD || undefined,
});
exports.bullRedisConfig = bullRedisConfig;
exports.default = exports.redisConfig;
//# sourceMappingURL=redis.config.js.map