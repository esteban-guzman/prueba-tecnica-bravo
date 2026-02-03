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
exports.ApplicationCacheStrategy = void 0;
const common_1 = require("@nestjs/common");
const cache_service_1 = require("../services/cache.service");
let ApplicationCacheStrategy = class ApplicationCacheStrategy {
    constructor(cacheService) {
        this.cacheService = cacheService;
        this.CACHE_PREFIX = 'app';
        this.APP_TTL = 600;
        this.LIST_TTL = 300;
        this.STATS_TTL = 900;
    }
    getApplicationKey(id) {
        return `${this.CACHE_PREFIX}:${id}`;
    }
    getApplicationListKey(filters) {
        const country = filters.country || 'all';
        const status = filters.status || 'all';
        const page = filters.page || 1;
        const limit = filters.limit || 50;
        return `${this.CACHE_PREFIX}:list:${country}:${status}:${page}:${limit}`;
    }
    getStatsKey(country) {
        return `${this.CACHE_PREFIX}:stats:${country || 'all'}`;
    }
    async cacheApplication(application) {
        const key = this.getApplicationKey(application.id);
        await this.cacheService.set(key, application, this.APP_TTL);
    }
    async getApplication(id) {
        const key = this.getApplicationKey(id);
        return this.cacheService.get(key);
    }
    async invalidateApplication(id) {
        const key = this.getApplicationKey(id);
        await this.cacheService.invalidate(key);
    }
    async cacheApplicationList(filters, data) {
        const key = this.getApplicationListKey(filters);
        await this.cacheService.set(key, data, this.LIST_TTL);
    }
    async getApplicationList(filters) {
        const key = this.getApplicationListKey(filters);
        return this.cacheService.get(key);
    }
    async invalidateApplicationLists(country) {
        await this.cacheService.invalidate([
            `${this.CACHE_PREFIX}:list:${country}:*`,
            `${this.CACHE_PREFIX}:list:all:*`,
        ]);
    }
    async cacheStats(country, stats) {
        const key = this.getStatsKey(country);
        await this.cacheService.set(key, stats, this.STATS_TTL);
    }
    async getStats(country) {
        const key = this.getStatsKey(country);
        return this.cacheService.get(key);
    }
    async invalidateStats(country) {
        if (country) {
            await this.cacheService.invalidate([
                this.getStatsKey(country),
                this.getStatsKey(),
            ]);
        }
        else {
            await this.cacheService.invalidate(`${this.CACHE_PREFIX}:stats:*`);
        }
    }
    async cacheApplications(applications) {
        const entries = applications.map((app) => ({
            key: this.getApplicationKey(app.id),
            value: app,
            ttl: this.APP_TTL,
        }));
        await this.cacheService.mset(entries);
    }
    async getApplications(ids) {
        const keys = ids.map((id) => this.getApplicationKey(id));
        return this.cacheService.mget(keys);
    }
    async invalidateAll() {
        await this.cacheService.invalidate(`${this.CACHE_PREFIX}:*`);
    }
};
exports.ApplicationCacheStrategy = ApplicationCacheStrategy;
exports.ApplicationCacheStrategy = ApplicationCacheStrategy = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [cache_service_1.CacheService])
], ApplicationCacheStrategy);
//# sourceMappingURL=application-cache.strategy.js.map