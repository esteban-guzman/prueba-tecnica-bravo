import { RedisModuleOptions } from '@liaoliaots/nestjs-redis';
export declare const redisConfig: () => RedisModuleOptions;
export declare const bullRedisConfig: () => {
    host: string;
    port: number;
    password: string | undefined;
};
export default redisConfig;
