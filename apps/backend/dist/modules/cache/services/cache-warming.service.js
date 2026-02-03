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
var CacheWarmingService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CacheWarmingService = void 0;
const common_1 = require("@nestjs/common");
const schedule_1 = require("@nestjs/schedule");
const application_cache_strategy_1 = require("../strategies/application-cache.strategy");
const risk_cache_strategy_1 = require("../strategies/risk-cache.strategy");
const spain_risk_config_1 = require("../../risk-engine/application/config/spain.risk-config");
const mexico_risk_config_1 = require("../../risk-engine/application/config/mexico.risk-config");
let CacheWarmingService = CacheWarmingService_1 = class CacheWarmingService {
    constructor(applicationCache, riskCache) {
        this.applicationCache = applicationCache;
        this.riskCache = riskCache;
        this.logger = new common_1.Logger(CacheWarmingService_1.name);
    }
    async onModuleInit() {
        await this.warmupRiskConfigs();
    }
    async warmupRiskConfigs() {
        this.logger.log('Warming up risk configurations...');
        const configs = [
            { country: 'ES', config: spain_risk_config_1.SPAIN_RISK_CONFIG },
            { country: 'MX', config: mexico_risk_config_1.MEXICO_RISK_CONFIG },
            { country: 'PT', config: spain_risk_config_1.SPAIN_RISK_CONFIG },
        ];
        for (const { country, config } of configs) {
            const cacheConfig = {
                country,
                weights: config.weights,
                thresholds: config.thresholds,
                factors: Object.keys(config.weights),
            };
            await this.riskCache.cacheConfig(country, cacheConfig);
            this.logger.debug(`Cached risk config for ${country}`);
        }
        this.logger.log('Risk configurations warmed up');
    }
    async warmupFrequentData() {
        this.logger.debug('Running periodic cache warming...');
        await this.warmupRiskConfigs();
    }
    async forceRefreshAll() {
        this.logger.log('Force refreshing all caches...');
        await this.applicationCache.invalidateAll();
        await this.riskCache.invalidateAll();
        await this.warmupRiskConfigs();
        this.logger.log('All caches refreshed');
    }
};
exports.CacheWarmingService = CacheWarmingService;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_5_MINUTES),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CacheWarmingService.prototype, "warmupFrequentData", null);
exports.CacheWarmingService = CacheWarmingService = CacheWarmingService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [application_cache_strategy_1.ApplicationCacheStrategy,
        risk_cache_strategy_1.RiskCacheStrategy])
], CacheWarmingService);
//# sourceMappingURL=cache-warming.service.js.map