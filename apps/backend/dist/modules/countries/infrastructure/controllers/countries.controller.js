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
exports.CountriesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const country_validation_service_1 = require("../../application/services/country-validation.service");
let CountriesController = class CountriesController {
    constructor(validationService) {
        this.validationService = validationService;
    }
    getSupportedCountries() {
        return this.validationService.getSupportedCountries();
    }
    getDocumentTypes(countryCode) {
        return this.validationService.getSupportedDocumentTypes(countryCode);
    }
    validateDocument(country, document) {
        return this.validationService.validateDocument(country, document);
    }
    validatePhone(country, phone) {
        return this.validationService.validatePhone(country, phone);
    }
    validateAmount(country, amount) {
        return this.validationService.validateAmount(country, amount);
    }
    validateAll(country, document, phone, amount) {
        return this.validationService.validateAll({
            countryCode: country,
            documentNumber: document,
            phone,
            amount,
        });
    }
};
exports.CountriesController = CountriesController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get list of supported countries' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'List of supported countries with their details',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CountriesController.prototype, "getSupportedCountries", null);
__decorate([
    (0, common_1.Get)(':countryCode/document-types'),
    (0, swagger_1.ApiOperation)({ summary: 'Get supported document types for a country' }),
    (0, swagger_1.ApiParam)({ name: 'countryCode', description: 'Country code (ES, MX, PT)' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'List of supported document types',
    }),
    __param(0, (0, common_1.Param)('countryCode')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Array)
], CountriesController.prototype, "getDocumentTypes", null);
__decorate([
    (0, common_1.Get)('validate/document'),
    (0, swagger_1.ApiOperation)({ summary: 'Validate a document number' }),
    (0, swagger_1.ApiQuery)({ name: 'country', description: 'Country code' }),
    (0, swagger_1.ApiQuery)({ name: 'document', description: 'Document number to validate' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Document validation result',
    }),
    __param(0, (0, common_1.Query)('country')),
    __param(1, (0, common_1.Query)('document')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Object)
], CountriesController.prototype, "validateDocument", null);
__decorate([
    (0, common_1.Get)('validate/phone'),
    (0, swagger_1.ApiOperation)({ summary: 'Validate a phone number' }),
    (0, swagger_1.ApiQuery)({ name: 'country', description: 'Country code' }),
    (0, swagger_1.ApiQuery)({ name: 'phone', description: 'Phone number to validate' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Phone validation result',
    }),
    __param(0, (0, common_1.Query)('country')),
    __param(1, (0, common_1.Query)('phone')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Object)
], CountriesController.prototype, "validatePhone", null);
__decorate([
    (0, common_1.Get)('validate/amount'),
    (0, swagger_1.ApiOperation)({ summary: 'Validate an amount' }),
    (0, swagger_1.ApiQuery)({ name: 'country', description: 'Country code' }),
    (0, swagger_1.ApiQuery)({ name: 'amount', description: 'Amount to validate' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Amount validation result',
    }),
    __param(0, (0, common_1.Query)('country')),
    __param(1, (0, common_1.Query)('amount')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", Object)
], CountriesController.prototype, "validateAmount", null);
__decorate([
    (0, common_1.Get)('validate'),
    (0, swagger_1.ApiOperation)({ summary: 'Validate all fields at once' }),
    (0, swagger_1.ApiQuery)({ name: 'country', description: 'Country code' }),
    (0, swagger_1.ApiQuery)({ name: 'document', description: 'Document number' }),
    (0, swagger_1.ApiQuery)({ name: 'phone', description: 'Phone number' }),
    (0, swagger_1.ApiQuery)({ name: 'amount', description: 'Amount' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Full validation result',
    }),
    __param(0, (0, common_1.Query)('country')),
    __param(1, (0, common_1.Query)('document')),
    __param(2, (0, common_1.Query)('phone')),
    __param(3, (0, common_1.Query)('amount')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, Number]),
    __metadata("design:returntype", Object)
], CountriesController.prototype, "validateAll", null);
exports.CountriesController = CountriesController = __decorate([
    (0, swagger_1.ApiTags)('countries'),
    (0, common_1.Controller)('countries'),
    __metadata("design:paramtypes", [country_validation_service_1.CountryValidationService])
], CountriesController);
//# sourceMappingURL=countries.controller.js.map