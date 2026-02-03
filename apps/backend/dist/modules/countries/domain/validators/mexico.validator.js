"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MexicoValidator = void 0;
const common_1 = require("@nestjs/common");
let MexicoValidator = class MexicoValidator {
    constructor() {
        this.countryCode = 'MX';
        this.countryName = 'Mexico';
        this.currency = 'MXN';
        this.MIN_AMOUNT = 1000;
        this.MAX_AMOUNT = 10000000;
    }
    validateDocument(documentNumber) {
        const normalized = documentNumber.toUpperCase().replace(/[\s-]/g, '');
        const errors = [];
        const curpRegex = /^[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z0-9]\d$/;
        if (curpRegex.test(normalized)) {
            const dateStr = normalized.slice(4, 10);
            const year = parseInt(dateStr.slice(0, 2), 10);
            const month = parseInt(dateStr.slice(2, 4), 10);
            const day = parseInt(dateStr.slice(4, 6), 10);
            if (month < 1 || month > 12) {
                errors.push('Invalid birth month in CURP');
            }
            if (day < 1 || day > 31) {
                errors.push('Invalid birth day in CURP');
            }
            const gender = normalized[10];
            if (gender !== 'H' && gender !== 'M') {
                errors.push('Invalid gender marker in CURP');
            }
            if (errors.length === 0) {
                return {
                    isValid: true,
                    documentType: 'CURP',
                    normalizedValue: normalized,
                    errors: [],
                };
            }
        }
        const rfcRegex = /^[A-Z]{4}\d{6}[A-Z0-9]{3}$/;
        if (rfcRegex.test(normalized)) {
            return {
                isValid: true,
                documentType: 'RFC',
                normalizedValue: normalized,
                errors: [],
            };
        }
        if (errors.length === 0) {
            errors.push('Document must be a valid Mexican CURP or RFC');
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
        if (normalized.startsWith('+52')) {
            normalized = normalized.slice(3);
        }
        else if (normalized.startsWith('0052')) {
            normalized = normalized.slice(4);
        }
        if (normalized.startsWith('1') && normalized.length === 11) {
            normalized = normalized.slice(1);
        }
        const errors = [];
        if (!/^\d{10}$/.test(normalized)) {
            errors.push('Mexican phone number must have 10 digits');
        }
        return {
            isValid: errors.length === 0,
            normalizedValue: `+52${normalized}`,
            errors,
        };
    }
    validateAmount(amount) {
        const errors = [];
        if (amount < this.MIN_AMOUNT) {
            errors.push(`Minimum amount is ${this.MIN_AMOUNT} MXN`);
        }
        if (amount > this.MAX_AMOUNT) {
            errors.push(`Maximum amount is ${this.MAX_AMOUNT} MXN`);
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
        return ['CURP', 'RFC'];
    }
};
exports.MexicoValidator = MexicoValidator;
exports.MexicoValidator = MexicoValidator = __decorate([
    (0, common_1.Injectable)()
], MexicoValidator);
//# sourceMappingURL=mexico.validator.js.map