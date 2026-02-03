"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentNumber = void 0;
class DocumentNumber {
    constructor(value, type, country) {
        this.value = value;
        this.type = type;
        this.country = country;
    }
    static fromSpain(dni) {
        const normalized = dni.toUpperCase().trim();
        if (!this.isValidSpanishDNI(normalized)) {
            throw new Error('Invalid Spanish DNI format');
        }
        return new DocumentNumber(normalized, 'DNI', 'ES');
    }
    static fromMexico(curp) {
        const normalized = curp.toUpperCase().trim();
        if (!this.isValidMexicanCURP(normalized)) {
            throw new Error('Invalid Mexican CURP format');
        }
        return new DocumentNumber(normalized, 'CURP', 'MX');
    }
    static fromPortugal(nif) {
        const normalized = nif.trim();
        if (!this.isValidPortugueseNIF(normalized)) {
            throw new Error('Invalid Portuguese NIF format');
        }
        return new DocumentNumber(normalized, 'NIF', 'PT');
    }
    static fromCountry(value, country) {
        switch (country.toUpperCase()) {
            case 'ES':
                return this.fromSpain(value);
            case 'MX':
                return this.fromMexico(value);
            case 'PT':
                return this.fromPortugal(value);
            default:
                throw new Error(`Unsupported country: ${country}`);
        }
    }
    static reconstitute(value, type, country) {
        return new DocumentNumber(value, type, country);
    }
    static isValidSpanishDNI(dni) {
        const dniRegex = /^\d{8}[A-Z]$/;
        if (!dniRegex.test(dni))
            return false;
        const letters = 'TRWAGMYFPDXBNJZSQVHLCKE';
        const number = parseInt(dni.slice(0, 8), 10);
        const expectedLetter = letters[number % 23];
        return dni[8] === expectedLetter;
    }
    static isValidMexicanCURP(curp) {
        const curpRegex = /^[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z0-9]\d$/;
        return curpRegex.test(curp);
    }
    static isValidPortugueseNIF(nif) {
        if (!/^\d{9}$/.test(nif))
            return false;
        const firstDigit = parseInt(nif[0], 10);
        if (![1, 2, 3, 5, 6, 7, 8, 9].includes(firstDigit))
            return false;
        let sum = 0;
        for (let i = 0; i < 8; i++) {
            sum += parseInt(nif[i], 10) * (9 - i);
        }
        const remainder = sum % 11;
        const checkDigit = remainder < 2 ? 0 : 11 - remainder;
        return parseInt(nif[8], 10) === checkDigit;
    }
    getValue() {
        return this.value;
    }
    getType() {
        return this.type;
    }
    getCountry() {
        return this.country;
    }
    equals(other) {
        return (this.value === other.value &&
            this.type === other.type &&
            this.country === other.country);
    }
    toString() {
        return `${this.type}:${this.value} (${this.country})`;
    }
}
exports.DocumentNumber = DocumentNumber;
//# sourceMappingURL=document-number.vo.js.map