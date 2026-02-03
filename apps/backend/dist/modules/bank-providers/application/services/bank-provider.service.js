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
var BankProviderService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankProviderService = void 0;
const common_1 = require("@nestjs/common");
const bank_adapter_factory_1 = require("../factories/bank-adapter.factory");
let BankProviderService = BankProviderService_1 = class BankProviderService {
    constructor(adapterFactory) {
        this.adapterFactory = adapterFactory;
        this.logger = new common_1.Logger(BankProviderService_1.name);
    }
    async fetchCustomerData(countryCode, documentNumber) {
        this.logger.log(`Fetching bank data for country: ${countryCode}`);
        const adapter = this.adapterFactory.getAdapter(countryCode);
        return adapter.fetchCustomerData(documentNumber);
    }
    async verifyAccount(countryCode, documentNumber, accountNumber) {
        this.logger.log(`Verifying account for country: ${countryCode}`);
        const adapter = this.adapterFactory.getAdapter(countryCode);
        return adapter.verifyAccount(documentNumber, accountNumber);
    }
    async getTransactionHistory(countryCode, documentNumber, fromDate, toDate) {
        this.logger.log(`Fetching transaction history for country: ${countryCode}`);
        const adapter = this.adapterFactory.getAdapter(countryCode);
        return adapter.getTransactionHistory(documentNumber, fromDate, toDate);
    }
    async analyzeIncome(countryCode, documentNumber) {
        const data = await this.fetchCustomerData(countryCode, documentNumber);
        const creditTransactions = data.recentTransactions.filter((t) => t.type === 'credit' && t.amount > 500);
        const incomeStability = creditTransactions.length >= 3
            ? 'stable'
            : creditTransactions.length >= 1
                ? 'variable'
                : 'insufficient_data';
        const incomeSources = [...new Set(creditTransactions.map((t) => t.category || 'unknown'))];
        return {
            averageMonthlyIncome: data.averageMonthlyIncome || 0,
            incomeStability,
            incomeSources,
        };
    }
    async getAvailableProviders() {
        return this.adapterFactory.getAvailableProviders();
    }
};
exports.BankProviderService = BankProviderService;
exports.BankProviderService = BankProviderService = BankProviderService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [bank_adapter_factory_1.BankAdapterFactory])
], BankProviderService);
//# sourceMappingURL=bank-provider.service.js.map