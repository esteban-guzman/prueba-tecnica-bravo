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
var RiskEvaluatedListener_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RiskEvaluatedListener = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const risk_evaluated_event_1 = require("../../../risk-engine/domain/events/risk-evaluated.event");
const notification_service_1 = require("../../application/services/notification.service");
let RiskEvaluatedListener = RiskEvaluatedListener_1 = class RiskEvaluatedListener {
    constructor(notificationService) {
        this.notificationService = notificationService;
        this.logger = new common_1.Logger(RiskEvaluatedListener_1.name);
    }
    async handleRiskEvaluated(event) {
        this.logger.log(`Handling RiskEvaluated for: ${event.applicationId} - Score: ${event.score}, Level: ${event.level}`);
        try {
            await this.notificationService.notifyRiskEvaluationCompleted(event.applicationId, event.score, event.level);
            if (event.level === 'HIGH') {
                this.logger.warn(`High risk application detected: ${event.applicationId}`);
            }
        }
        catch (error) {
            this.logger.error(`Error handling risk evaluated event: ${error.message}`);
        }
    }
};
exports.RiskEvaluatedListener = RiskEvaluatedListener;
__decorate([
    (0, event_emitter_1.OnEvent)('RiskEvaluated'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [risk_evaluated_event_1.RiskEvaluatedEvent]),
    __metadata("design:returntype", Promise)
], RiskEvaluatedListener.prototype, "handleRiskEvaluated", null);
exports.RiskEvaluatedListener = RiskEvaluatedListener = RiskEvaluatedListener_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [notification_service_1.NotificationService])
], RiskEvaluatedListener);
//# sourceMappingURL=risk-evaluated.listener.js.map