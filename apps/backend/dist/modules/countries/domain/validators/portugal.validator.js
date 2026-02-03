"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PortugalValidator = void 0;
const common_1 = require("@nestjs/common");
let PortugalValidator = class PortugalValidator {
    constructor() {
        this.countryCode = 'PT';
        this.countryName = 'Portugal';
        this.currency = 'EUR';
        this.MIN_AMOUNT = 100;
        this.MAX_AMOUNT = 500000;
    }
    validateDocument(documentNumber) {
        const normalized = documentNumber.replace(/[\s-]/g, '');
        const errors = [];
        if (/^\d{9}$/.test(normalized)) {
            const firstDigit = parseInt(normalized[0], 10);
            const validFirstDigits = [1, 2, 3, 5, 6, 7, 8, 9];
            if (!validFirstDigits.includes(firstDigit)) {
                errors.push('Invalid NIF: first digit must be 1, 2, 3, 5, 6, 7, 8, or 9');
            }
            let sum = 0;
            for (let i = 0; i < 8; i++) {
                sum += parseInt(normalized[i], 10) * (9 - i);
            }
            const remainder = sum % 11;
            const checkDigit = remainder < 2 ? 0 : 11 - remainder;
            if (parseInt(normalized[8], 10) !== checkDigit) {
                errors.push('Invalid NIF check digit');
            }
            if (errors.length === 0) {
                return {
                    isValid: true,
                    documentType: 'NIF',
                    normalizedValue: normalized,
                    errors: [],
                };
            }
        }
        const ccRegex = /^(\d{8})(\d)([A-Z]{2})(\d)$/;
        const cleanedCC = normalized.toUpperCase().replace(/\s/g, '');
        if (ccRegex.test(cleanedCC)) {
            return {
                isValid: true,
                documentType: 'CC',
                normalizedValue: cleanedCC,
                errors: [],
            };
        }
        if (errors.length === 0) {
            errors.push('Document must be a valid Portuguese NIF (9 digits) or Citizen Card');
        }
        return {
            isValid: false,
            documentType: 'UNKNOWN',
            normalizedValue: normalized,
            errors,
        };
    }
    validatePhone(phone) {
        let normalized = phone.replace(/[\s-]/g, '');
        if (normalized.startsWith('+351')) {
            normalized = normalized.slice(4);
        }
        else if (normalized.startsWith('00351')) {
            normalized = normalized.slice(5);
        }
        const errors = [];
        if (!/^[29]\d{8}$/.test(normalized)) {
            errors.push('Portuguese phone number must have 9 digits starting with 9 (mobile) or 2 (landline)');
        }
        return {
            isValid: errors.length === 0,
            normalizedValue: `+351${normalized}`,
            errors,
        };
    }
    validateAmount(amount) {
        const errors = [];
        if (amount < this.MIN_AMOUNT) {
            errors.push(`Minimum amount is ${this.MIN_AMOUNT} EUR`);
        }
        if (amount > this.MAX_AMOUNT) {
            errors.push(`Maximum amount is ${this.MAX_AMOUNT} EUR`);
        }
        return {
            isValid: errors.length === 0,
            currency: this.currency,
            minAmount: this.MIN_AMOUNT,
            maxAmount: this.MAX_AMOUNT,
            errors,
        };
    }
    getSupportedDocumentTypes() {
        return ['NIF', 'CC'];
    }
};
exports.PortugalValidator = PortugalValidator;
exports.PortugalValidator = PortugalValidator = __decorate([
    (0, common_1.Injectable)()
], PortugalValidator);
//# sourceMappingURL=portugal.validator.js.map