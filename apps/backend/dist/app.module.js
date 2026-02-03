"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const event_emitter_1 = require("@nestjs/event-emitter");
const schedule_1 = require("@nestjs/schedule");
const database_module_1 = require("./database/database.module");
const cache_module_1 = require("./modules/cache/cache.module");
const applications_module_1 = require("./modules/applications/applications.module");
const risk_engine_module_1 = require("./modules/risk-engine/risk-engine.module");
const countries_module_1 = require("./modules/countries/countries.module");
const bank_providers_module_1 = require("./modules/bank-providers/bank-providers.module");
const notifications_module_1 = require("./modules/notifications/notifications.module");
const jobs_module_1 = require("./modules/jobs/jobs.module");
const webhooks_module_1 = require("./modules/webhooks/webhooks.module");
const events_module_1 = require("./modules/events/events.module");
const auth_module_1 = require("./modules/auth/auth.module");
const app_config_1 = require("./config/app.config");
const jwt_config_1 = require("./config/jwt.config");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                load: [app_config_1.default, jwt_config_1.default],
                envFilePath: ['.env.local', '.env'],
            }),
            event_emitter_1.EventEmitterModule.forRoot({
                wildcard: true,
                delimiter: '.',
                maxListeners: 10,
                verboseMemoryLeak: true,
            }),
            schedule_1.ScheduleModule.forRoot(),
            database_module_1.DatabaseModule,
            cache_module_1.CacheModule,
            jobs_module_1.JobsModule,
            events_module_1.EventsModule,
            applications_module_1.ApplicationsModule,
            risk_engine_module_1.RiskEngineModule,
            countries_module_1.CountriesModule,
            bank_providers_module_1.BankProvidersModule,
            notifications_module_1.NotificationsModule,
            webhooks_module_1.WebhooksModule,
            auth_module_1.AuthModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map