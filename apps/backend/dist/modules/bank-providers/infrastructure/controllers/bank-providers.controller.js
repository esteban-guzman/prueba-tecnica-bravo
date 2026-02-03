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
exports.BankProvidersController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const bank_provider_service_1 = require("../../application/services/bank-provider.service");
const jwt_auth_guard_1 = require("../../../auth/infrastructure/guards/jwt-auth.guard");
let BankProvidersController = class BankProvidersController {
    constructor(bankService) {
        this.bankService = bankService;
    }
    async getProviders() {
        return this.bankService.getAvailableProviders();
    }
    async getCustomerData(country, document) {
        return this.bankService.fetchCustomerData(country, document);
    }
    async verifyAccount(country, document, account) {
        const verified = await this.bankService.verifyAccount(country, document, account);
        return { verified };
    }
    async analyzeIncome(country, document) {
        return this.bankService.analyzeIncome(country, document);
    }
};
exports.BankProvidersController = BankProvidersController;
__decorate([
    (0, common_1.Get)('providers'),
    (0, swagger_1.ApiOperation)({ summary: 'Get list of available bank providers' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'List of bank providers with availability status',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], BankProvidersController.prototype, "getProviders", null);
__decorate([
    (0, common_1.Get)('customer-data'),
    (0, swagger_1.ApiOperation)({ summary: 'Fetch customer data from bank' }),
    (0, swagger_1.ApiQuery)({ name: 'country', description: 'Country code' }),
    (0, swagger_1.ApiQuery)({ name: 'document', description: 'Document number' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Customer bank data',
    }),
    __param(0, (0, common_1.Query)('country')),
    __param(1, (0, common_1.Query)('document')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], BankProvidersController.prototype, "getCustomerData", null);
__decorate([
    (0, common_1.Get)('verify-account'),
    (0, swagger_1.ApiOperation)({ summary: 'Verify bank account ownership' }),
    (0, swagger_1.ApiQuery)({ name: 'country', description: 'Country code' }),
    (0, swagger_1.ApiQuery)({ name: 'document', description: 'Document number' }),
    (0, swagger_1.ApiQuery)({ name: 'account', description: 'Account number' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Account verification result',
    }),
    __param(0, (0, common_1.Query)('country')),
    __param(1, (0, common_1.Query)('document')),
    __param(2, (0, common_1.Query)('account')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], BankProvidersController.prototype, "verifyAccount", null);
__decorate([
    (0, common_1.Get)('income-analysis'),
    (0, swagger_1.ApiOperation)({ summary: 'Analyze income from bank transactions' }),
    (0, swagger_1.ApiQuery)({ name: 'country', description: 'Country code' }),
    (0, swagger_1.ApiQuery)({ name: 'document', description: 'Document number' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Income analysis result',
    }),
    __param(0, (0, common_1.Query)('country')),
    __param(1, (0, common_1.Query)('document')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], BankProvidersController.prototype, "analyzeIncome", null);
exports.BankProvidersController = BankProvidersController = __decorate([
    (0, swagger_1.ApiTags)('bank-providers'),
    (0, common_1.Controller)('bank-providers'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [bank_provider_service_1.BankProviderService])
], BankProvidersController);
//# sourceMappingURL=bank-providers.controller.js.map