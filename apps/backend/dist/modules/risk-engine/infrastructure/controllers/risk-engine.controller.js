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
Object.defineProperty(exports, "__esModule", { value: true });
exports.RiskEngineController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const risk_engine_service_1 = require("../../application/services/risk-engine.service");
const jwt_auth_guard_1 = require("../../../auth/infrastructure/guards/jwt-auth.guard");
class SimulateRiskDto {
}
let RiskEngineController = class RiskEngineController {
    constructor(riskEngineService) {
        this.riskEngineService = riskEngineService;
    }
    async evaluate(applicationId) {
        return this.riskEngineService.evaluateApplication(applicationId);
    }
    async reevaluate(applicationId) {
        return this.riskEngineService.reevaluateApplication(applicationId);
    }
    async simulate(dto) {
        return this.riskEngineService.simulateRisk(dto);
    }
};
exports.RiskEngineController = RiskEngineController;
__decorate([
    (0, common_1.Get)('evaluate/:applicationId'),
    (0, swagger_1.ApiOperation)({ summary: 'Evaluate risk for an application' }),
    (0, swagger_1.ApiParam)({ name: 'applicationId', description: 'Application UUID' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Risk evaluation result',
    }),
    __param(0, (0, common_1.Param)('applicationId', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], RiskEngineController.prototype, "evaluate", null);
__decorate([
    (0, common_1.Post)('reevaluate/:applicationId'),
    (0, swagger_1.ApiOperation)({ summary: 'Force re-evaluation of risk' }),
    (0, swagger_1.ApiParam)({ name: 'applicationId', description: 'Application UUID' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Risk evaluation result (recalculated)',
    }),
    __param(0, (0, common_1.Param)('applicationId', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], RiskEngineController.prototype, "reevaluate", null);
__decorate([
    (0, common_1.Post)('simulate'),
    (0, swagger_1.ApiOperation)({ summary: 'Simulate risk evaluation without creating application' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Simulated risk evaluation result',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [SimulateRiskDto]),
    __metadata("design:returntype", Promise)
], RiskEngineController.prototype, "simulate", null);
exports.RiskEngineController = RiskEngineController = __decorate([
    (0, swagger_1.ApiTags)('risk-engine'),
    (0, common_1.Controller)('risk-engine'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [risk_engine_service_1.RiskEngineService])
], RiskEngineController);
//# sourceMappingURL=risk-engine.controller.js.map