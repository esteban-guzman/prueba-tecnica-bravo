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
exports.CountryValidationService = void 0;
const common_1 = require("@nestjs/common");
const validator_factory_1 = require("../factories/validator.factory");
let CountryValidationService = class CountryValidationService {
    constructor(validatorFactory) {
        this.validatorFactory = validatorFactory;
    }
    validateDocument(countryCode, documentNumber) {
        const validator = this.validatorFactory.getValidator(countryCode);
        return validator.validateDocument(documentNumber);
    }
    validatePhone(countryCode, phone) {
        const validator = this.validatorFactory.getValidator(countryCode);
        return validator.validatePhone(phone);
    }
    validateAmount(countryCode, amount) {
        const validator = this.validatorFactory.getValidator(countryCode);
        return validator.validateAmount(amount);
    }
    validateAll(params) {
        const validator = this.validatorFactory.getValidator(params.countryCode);
        const document = validator.validateDocument(params.documentNumber);
        const phone = validator.validatePhone(params.phone);
        const amount = validator.validateAmount(params.amount);
        const allErrors = [
            ...document.errors.map((e) => `Document: ${e}`),
            ...phone.errors.map((e) => `Phone: ${e}`),
            ...amount.errors.map((e) => `Amount: ${e}`),
        ];
        return {
            country: {
                code: validator.countryCode,
                name: validator.countryName,
                currency: validator.currency,
            },
            document,
            phone,
            amount,
            isValid: document.isValid && phone.isValid && amount.isValid,
            errors: allErrors,
        };
    }
    getSupportedDocumentTypes(countryCode) {
        const validator = this.validatorFactory.getValidator(countryCode);
        return validator.getSupportedDocumentTypes();
    }
    getSupportedCountries() {
        return this.validatorFactory.getSupportedCountries().map((code) => {
            const validator = this.validatorFactory.getValidator(code);
            return {
                code: validator.countryCode,
                name: validator.countryName,
                currency: validator.currency,
                documentTypes: validator.getSupportedDocumentTypes(),
            };
        });
    }
};
exports.CountryValidationService = CountryValidationService;
exports.CountryValidationService = CountryValidationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [validator_factory_1.ValidatorFactory])
], CountryValidationService);
//# sourceMappingURL=country-validation.service.js.map