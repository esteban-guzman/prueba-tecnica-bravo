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
Object.defineProperty(exports, "__esModule", { value: true });
exports.RiskCacheStrategy = void 0;
const common_1 = require("@nestjs/common");
const cache_service_1 = require("../services/cache.service");
let RiskCacheStrategy = class RiskCacheStrategy {
    constructor(cacheService) {
        this.cacheService = cacheService;
        this.CACHE_PREFIX = 'risk';
        this.CONFIG_TTL = 3600;
        this.RESULT_TTL = 1800;
    }
    getConfigKey(country) {
        return `${this.CACHE_PREFIX}:config:${country}`;
    }
    getResultKey(applicationId) {
        return `${this.CACHE_PREFIX}:result:${applicationId}`;
    }
    async cacheConfig(country, config) {
        const key = this.getConfigKey(country);
        await this.cacheService.set(key, config, this.CONFIG_TTL);
    }
    async getConfig(country) {
        const key = this.getConfigKey(country);
        return this.cacheService.get(key);
    }
    async invalidateConfig(country) {
        const key = this.getConfigKey(country);
        await this.cacheService.invalidate(key);
    }
    async cacheResult(applicationId, result) {
        const key = this.getResultKey(applicationId);
        await this.cacheService.set(key, result, this.RESULT_TTL);
    }
    async getResult(applicationId) {
        const key = this.getResultKey(applicationId);
        return this.cacheService.get(key);
    }
    async invalidateResult(applicationId) {
        const key = this.getResultKey(applicationId);
        await this.cacheService.invalidate(key);
    }
    async invalidateAll() {
        await this.cacheService.invalidate(`${this.CACHE_PREFIX}:*`);
    }
};
exports.RiskCacheStrategy = RiskCacheStrategy;
exports.RiskCacheStrategy = RiskCacheStrategy = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [cache_service_1.CacheService])
], RiskCacheStrategy);
//# sourceMappingURL=risk-cache.strategy.js.map