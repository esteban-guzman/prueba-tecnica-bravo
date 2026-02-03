"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpainValidator = void 0;
const common_1 = require("@nestjs/common");
let SpainValidator = class SpainValidator {
    constructor() {
        this.countryCode = 'ES';
        this.countryName = 'Spain';
        this.currency = 'EUR';
        this.MIN_AMOUNT = 100;
        this.MAX_AMOUNT = 500000;
        this.DNI_LETTERS = 'TRWAGMYFPDXBNJZSQVHLCKE';
    }
    validateDocument(documentNumber) {
        const normalized = documentNumber.toUpperCase().replace(/[\s-]/g, '');
        const errors = [];
        if (/^\d{8}[A-Z]$/.test(normalized)) {
            const number = parseInt(normalized.slice(0, 8), 10);
            const expectedLetter = this.DNI_LETTERS[number % 23];
            if (normalized[8] === expectedLetter) {
                return {
                    isValid: true,
                    documentType: 'DNI',
                    normalizedValue: normalized,
                    errors: [],
                };
            }
            else {
                errors.push('Invalid DNI control letter');
            }
        }
        if (/^[XYZ]\d{7}[A-Z]$/.test(normalized)) {
            const niePrefix = { X: '0', Y: '1', Z: '2' };
            const nieNumber = parseInt(niePrefix[normalized[0]] + normalized.slice(1, 8), 10);
            const expectedLetter = this.DNI_LETTERS[nieNumber % 23];
            if (normalized[8] === expectedLetter) {
                return {
                    isValid: true,
                    documentType: 'NIE',
                    normalizedValue: normalized,
                    errors: [],
                };
            }
            else {
                errors.push('Invalid NIE control letter');
            }
        }
        if (errors.length === 0) {
            errors.push('Document must be a valid Spanish DNI (12345678Z) or NIE (X1234567L)');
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
        if (normalized.startsWith('+34')) {
            normalized = normalized.slice(3);
        }
        else if (normalized.startsWith('0034')) {
            normalized = normalized.slice(4);
        }
        const errors = [];
        if (!/^[6-9]\d{8}$/.test(normalized)) {
            errors.push('Spanish phone number must have 9 digits starting with 6, 7, 8, or 9');
        }
        return {
            isValid: errors.length === 0,
            normalizedValue: `+34${normalized}`,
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
        return ['DNI', 'NIE'];
    }
};
exports.SpainValidator = SpainValidator;
exports.SpainValidator = SpainValidator = __decorate([
    (0, common_1.Injectable)()
], SpainValidator);
//# sourceMappingURL=spain.validator.js.map