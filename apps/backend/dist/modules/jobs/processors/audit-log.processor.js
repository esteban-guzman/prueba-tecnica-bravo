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
var AuditLogProcessor_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditLogProcessor = void 0;
const bull_1 = require("@nestjs/bull");
const common_1 = require("@nestjs/common");
let AuditLogProcessor = AuditLogProcessor_1 = class AuditLogProcessor {
    constructor() {
        this.logger = new common_1.Logger(AuditLogProcessor_1.name);
    }
    async handleAuditLog(job) {
        const { action, entityType, entityId, userId, changes, metadata, timestamp } = job.data;
        this.logger.log(`Processing audit log: ${action} on ${entityType}:${entityId}`);
        try {
            const auditEntry = {
                action,
                entityType,
                entityId,
                userId: userId || 'system',
                changes,
                metadata,
                timestamp,
                processedAt: new Date(),
            };
            this.logger.debug(`Audit entry: ${JSON.stringify(auditEntry)}`);
            await new Promise((resolve) => setTimeout(resolve, 50));
            this.logger.log(`Audit log processed for ${entityType}:${entityId}`);
        }
        catch (error) {
            this.logger.error(`Error processing audit log: ${error.message}`);
            throw error;
        }
    }
};
exports.AuditLogProcessor = AuditLogProcessor;
__decorate([
    (0, bull_1.Process)('log'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuditLogProcessor.prototype, "handleAuditLog", null);
exports.AuditLogProcessor = AuditLogProcessor = AuditLogProcessor_1 = __decorate([
    (0, bull_1.Processor)('audit-log')
], AuditLogProcessor);
//# sourceMappingURL=audit-log.processor.js.map