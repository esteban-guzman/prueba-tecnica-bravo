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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var JobProducer_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobProducer = void 0;
const common_1 = require("@nestjs/common");
const bull_1 = require("@nestjs/bull");
let JobProducer = JobProducer_1 = class JobProducer {
    constructor(auditLogQueue, notificationsQueue) {
        this.auditLogQueue = auditLogQueue;
        this.notificationsQueue = notificationsQueue;
        this.logger = new common_1.Logger(JobProducer_1.name);
    }
    async addAuditLog(data) {
        const job = {
            ...data,
            timestamp: new Date(),
        };
        await this.auditLogQueue.add('log', job, {
            attempts: 3,
            backoff: {
                type: 'exponential',
                delay: 1000,
            },
            removeOnComplete: 100,
            removeOnFail: 50,
        });
        this.logger.debug(`Audit log job added: ${data.action} on ${data.entityType}`);
    }
    async addNotification(data) {
        await this.notificationsQueue.add('send', data, {
            attempts: 5,
            backoff: {
                type: 'exponential',
                delay: 2000,
            },
            removeOnComplete: 50,
            removeOnFail: 20,
        });
        this.logger.debug(`Notification job added: ${data.type} to ${data.recipient}`);
    }
    async addBatchNotifications(notifications) {
        await this.notificationsQueue.add('batch', { notifications }, {
            attempts: 3,
            backoff: {
                type: 'exponential',
                delay: 5000,
            },
        });
        this.logger.debug(`Batch notification job added: ${notifications.length} items`);
    }
    async addDelayedNotification(data, delayMs) {
        await this.notificationsQueue.add('send', data, {
            delay: delayMs,
            attempts: 3,
        });
        this.logger.debug(`Delayed notification job added: ${data.type} to ${data.recipient} (delay: ${delayMs}ms)`);
    }
    async getQueueStats() {
        const [auditLogCounts, notificationsCounts] = await Promise.all([
            this.auditLogQueue.getJobCounts(),
            this.notificationsQueue.getJobCounts(),
        ]);
        return {
            auditLog: auditLogCounts,
            notifications: notificationsCounts,
        };
    }
};
exports.JobProducer = JobProducer;
exports.JobProducer = JobProducer = JobProducer_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, bull_1.InjectQueue)('audit-log')),
    __param(1, (0, bull_1.InjectQueue)('notifications')),
    __metadata("design:paramtypes", [Object, Object])
], JobProducer);
//# sourceMappingURL=job.producer.js.map