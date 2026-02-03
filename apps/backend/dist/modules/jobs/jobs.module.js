"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobsModule = void 0;
const common_1 = require("@nestjs/common");
const bull_1 = require("@nestjs/bull");
const redis_config_1 = require("../../config/redis.config");
const audit_log_processor_1 = require("./processors/audit-log.processor");
const notification_processor_1 = require("./processors/notification.processor");
const job_producer_1 = require("./producers/job.producer");
const notifications_module_1 = require("../notifications/notifications.module");
let JobsModule = class JobsModule {
};
exports.JobsModule = JobsModule;
exports.JobsModule = JobsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            bull_1.BullModule.forRoot({
                redis: (0, redis_config_1.bullRedisConfig)(),
                defaultJobOptions: {
                    removeOnComplete: true,
                    removeOnFail: false,
                },
            }),
            bull_1.BullModule.registerQueue({
                name: 'audit-log',
            }, {
                name: 'notifications',
            }),
            notifications_module_1.NotificationsModule,
        ],
        providers: [audit_log_processor_1.AuditLogProcessor, notification_processor_1.NotificationProcessor, job_producer_1.JobProducer],
        exports: [job_producer_1.JobProducer],
    })
], JobsModule);
//# sourceMappingURL=jobs.module.js.map