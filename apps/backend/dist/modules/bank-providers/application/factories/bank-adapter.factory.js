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
exports.BankAdapterFactory = void 0;
const common_1 = require("@nestjs/common");
const spain_bank_adapter_1 = require("../../infrastructure/adapters/spain-bank.adapter");
const mexico_bank_adapter_1 = require("../../infrastructure/adapters/mexico-bank.adapter");
const portugal_bank_adapter_1 = require("../../infrastructure/adapters/portugal-bank.adapter");
let BankAdapterFactory = class BankAdapterFactory {
    constructor(spainAdapter, mexicoAdapter, portugalAdapter) {
        this.spainAdapter = spainAdapter;
        this.mexicoAdapter = mexicoAdapter;
        this.portugalAdapter = portugalAdapter;
        this.adapters = new Map([
            ['ES', this.spainAdapter],
            ['MX', this.mexicoAdapter],
            ['PT', this.portugalAdapter],
        ]);
    }
    getAdapter(countryCode) {
        const adapter = this.adapters.get(countryCode.toUpperCase());
        if (!adapter) {
            throw new common_1.BadRequestException(`No bank provider available for country: ${countryCode}`);
        }
        return adapter;
    }
    getSupportedCountries() {
        return Array.from(this.adapters.keys());
    }
    async getAvailableProviders() {
        const providers = [];
        for (const [country, adapter] of this.adapters) {
            const available = await adapter.isAvailable();
            providers.push({
                country,
                providerCode: adapter.providerCode,
                providerName: adapter.providerName,
                available,
            });
        }
        return providers;
    }
};
exports.BankAdapterFactory = BankAdapterFactory;
exports.BankAdapterFactory = BankAdapterFactory = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [spain_bank_adapter_1.SpainBankAdapter,
        mexico_bank_adapter_1.MexicoBankAdapter,
        portugal_bank_adapter_1.PortugalBankAdapter])
], BankAdapterFactory);
//# sourceMappingURL=bank-adapter.factory.js.map