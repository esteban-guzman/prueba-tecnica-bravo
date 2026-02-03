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
var RiskEngineApplicationCreatedListener_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RiskEngineApplicationCreatedListener = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const application_created_event_1 = require("../../../applications/domain/events/application-created.event");
const risk_engine_service_1 = require("../../application/services/risk-engine.service");
let RiskEngineApplicationCreatedListener = RiskEngineApplicationCreatedListener_1 = class RiskEngineApplicationCreatedListener {
    constructor(riskEngine) {
        this.riskEngine = riskEngine;
        this.logger = new common_1.Logger(RiskEngineApplicationCreatedListener_1.name);
    }
    async handleApplicationCreated(event) {
        this.logger.log(`Received ApplicationCreated event for: ${event.applicationId}`);
        try {
            await new Promise((resolve) => setTimeout(resolve, 100));
            const result = await this.riskEngine.evaluateApplication(event.applicationId);
            this.logger.log(`Risk evaluation completed for ${event.applicationId}: ` +
                `Score=${result.score}, Level=${result.level}`);
        }
        catch (error) {
            this.logger.error(`Error evaluating risk for application ${event.applicationId}:`, error);
        }
    }
};
exports.RiskEngineApplicationCreatedListener = RiskEngineApplicationCreatedListener;
__decorate([
    (0, event_emitter_1.OnEvent)('ApplicationCreated'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [application_created_event_1.ApplicationCreatedEvent]),
    __metadata("design:returntype", Promise)
], RiskEngineApplicationCreatedListener.prototype, "handleApplicationCreated", null);
exports.RiskEngineApplicationCreatedListener = RiskEngineApplicationCreatedListener = RiskEngineApplicationCreatedListener_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [risk_engine_service_1.RiskEngineService])
], RiskEngineApplicationCreatedListener);
//# sourceMappingURL=application-created.listener.js.map