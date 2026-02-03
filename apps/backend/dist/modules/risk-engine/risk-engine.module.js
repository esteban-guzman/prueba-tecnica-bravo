"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RiskEngineModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const application_typeorm_entity_1 = require("../applications/infrastructure/persistence/typeorm/entities/application.typeorm-entity");
const risk_engine_service_1 = require("./application/services/risk-engine.service");
const debt_calculator_1 = require("./application/calculators/debt-calculator");
const credit_history_calculator_1 = require("./application/calculators/credit-history-calculator");
const employment_calculator_1 = require("./application/calculators/employment-calculator");
const risk_engine_controller_1 = require("./infrastructure/controllers/risk-engine.controller");
const application_created_listener_1 = require("./infrastructure/listeners/application-created.listener");
const cache_module_1 = require("../cache/cache.module");
const auth_module_1 = require("../auth/auth.module");
let RiskEngineModule = class RiskEngineModule {
};
exports.RiskEngineModule = RiskEngineModule;
exports.RiskEngineModule = RiskEngineModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([application_typeorm_entity_1.ApplicationTypeOrmEntity]),
            cache_module_1.CacheModule,
            (0, common_1.forwardRef)(() => auth_module_1.AuthModule),
        ],
        controllers: [risk_engine_controller_1.RiskEngineController],
        providers: [
            risk_engine_service_1.RiskEngineService,
            debt_calculator_1.DebtCalculator,
            credit_history_calculator_1.CreditHistoryCalculator,
            employment_calculator_1.EmploymentCalculator,
            application_created_listener_1.RiskEngineApplicationCreatedListener,
        ],
        exports: [risk_engine_service_1.RiskEngineService],
    })
], RiskEngineModule);
//# sourceMappingURL=risk-engine.module.js.map