import { RedisService } from '@liaoliaots/nestjs-redis';
export declare class CacheService {
    private readonly redisService;
    private readonly logger;
    private readonly DEFAULT_TTL;
    constructor(redisService: RedisService);
    private get client();
    get<T>(key: string): Promise<T | null>;
    set(key: string, value: any, ttlSeconds?: number): Promise<void>;
    invalidate(keyOrPattern: string | string[]): Promise<void>;
    remember<T>(key: string, ttlSeconds: number, factory: () => Promise<T>): Promise<T>;
    mget<T>(keys: string[]): Promise<Map<string, T>>;
    mset(entries: Array<{
        key: string;
        value: any;
        ttl?: number;
    }>): Promise<void>;
    increment(key: string, ttlSeconds?: number): Promise<number>;
    exists(key: string): Promise<boolean>;
    ttl(key: string): Promise<number>;
    flush(): Promise<void>;
}
