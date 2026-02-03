"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CacheModule = void 0;
const common_1 = require("@nestjs/common");
const nestjs_redis_1 = require("@liaoliaots/nestjs-redis");
const redis_config_1 = require("../../config/redis.config");
const cache_service_1 = require("./services/cache.service");
const application_cache_strategy_1 = require("./strategies/application-cache.strategy");
const risk_cache_strategy_1 = require("./strategies/risk-cache.strategy");
const cache_warming_service_1 = require("./services/cache-warming.service");
let CacheModule = class CacheModule {
};
exports.CacheModule = CacheModule;
exports.CacheModule = CacheModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [
            nestjs_redis_1.RedisModule.forRoot((0, redis_config_1.redisConfig)()),
        ],
        providers: [
            cache_service_1.CacheService,
            application_cache_strategy_1.ApplicationCacheStrategy,
            risk_cache_strategy_1.RiskCacheStrategy,
            cache_warming_service_1.CacheWarmingService,
        ],
        exports: [
            cache_service_1.CacheService,
            application_cache_strategy_1.ApplicationCacheStrategy,
            risk_cache_strategy_1.RiskCacheStrategy,
        ],
    })
], CacheModule);
//# sourceMappingURL=cache.module.js.map