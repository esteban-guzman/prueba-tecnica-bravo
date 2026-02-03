"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankProvidersModule = void 0;
const common_1 = require("@nestjs/common");
const spain_bank_adapter_1 = require("./infrastructure/adapters/spain-bank.adapter");
const mexico_bank_adapter_1 = require("./infrastructure/adapters/mexico-bank.adapter");
const portugal_bank_adapter_1 = require("./infrastructure/adapters/portugal-bank.adapter");
const bank_adapter_factory_1 = require("./application/factories/bank-adapter.factory");
const bank_provider_service_1 = require("./application/services/bank-provider.service");
const bank_providers_controller_1 = require("./infrastructure/controllers/bank-providers.controller");
const auth_module_1 = require("../auth/auth.module");
let BankProvidersModule = class BankProvidersModule {
};
exports.BankProvidersModule = BankProvidersModule;
exports.BankProvidersModule = BankProvidersModule = __decorate([
    (0, common_1.Module)({
        imports: [(0, common_1.forwardRef)(() => auth_module_1.AuthModule)],
        controllers: [bank_providers_controller_1.BankProvidersController],
        providers: [
            spain_bank_adapter_1.SpainBankAdapter,
            mexico_bank_adapter_1.MexicoBankAdapter,
            portugal_bank_adapter_1.PortugalBankAdapter,
            bank_adapter_factory_1.BankAdapterFactory,
            bank_provider_service_1.BankProviderService,
        ],
        exports: [bank_provider_service_1.BankProviderService, bank_adapter_factory_1.BankAdapterFactory],
    })
], BankProvidersModule);
//# sourceMappingURL=bank-providers.module.js.map