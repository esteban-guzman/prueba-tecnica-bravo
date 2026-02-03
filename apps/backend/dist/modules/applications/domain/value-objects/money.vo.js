"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Money = void 0;
const CURRENCY_BY_COUNTRY = {
    ES: 'EUR',
    PT: 'EUR',
    MX: 'MXN',
};
const MIN_AMOUNT = {
    EUR: 100,
    MXN: 1000,
};
const MAX_AMOUNT = {
    EUR: 500000,
    MXN: 10000000,
};
class Money {
    constructor(amount, currency) {
        this.amount = amount;
        this.currency = currency;
    }
    static create(amount, currency) {
        if (!Number.isFinite(amount) || amount < 0) {
            throw new Error('Amount must be a positive finite number');
        }
        const min = MIN_AMOUNT[currency];
        const max = MAX_AMOUNT[currency];
        if (amount < min) {
            throw new Error(`Minimum amount for ${currency} is ${min}`);
        }
        if (amount > max) {
            throw new Error(`Maximum amount for ${currency} is ${max}`);
        }
        const roundedAmount = Math.round(amount * 100) / 100;
        return new Money(roundedAmount, currency);
    }
    static fromCountry(amount, country) {
        const currency = CURRENCY_BY_COUNTRY[country.toUpperCase()];
        if (!currency) {
            throw new Error(`Unknown country: ${country}`);
        }
        return Money.create(amount, currency);
    }
    static reconstitute(amount, currency) {
        return new Money(amount, currency);
    }
    static createIncome(amount, currency) {
        if (!Number.isFinite(amount) || amount < 0) {
            throw new Error('Income must be a positive finite number');
        }
        const roundedAmount = Math.round(amount * 100) / 100;
        return new Money(roundedAmount, currency);
    }
    static incomeFromCountry(amount, country) {
        const currency = CURRENCY_BY_COUNTRY[country.toUpperCase()];
        if (!currency) {
            throw new Error(`Unknown country: ${country}`);
        }
        return Money.createIncome(amount, currency);
    }
    getValue() {
        return this.amount;
    }
    getCurrency() {
        return this.currency;
    }
    add(other) {
        this.assertSameCurrency(other);
        return new Money(this.amount + other.amount, this.currency);
    }
    subtract(other) {
        this.assertSameCurrency(other);
        const result = this.amount - other.amount;
        if (result < 0) {
            throw new Error('Result cannot be negative');
        }
        return new Money(result, this.currency);
    }
    multiply(factor) {
        return new Money(Math.round(this.amount * factor * 100) / 100, this.currency);
    }
    isGreaterThan(other) {
        this.assertSameCurrency(other);
        return this.amount > other.amount;
    }
    isLessThan(other) {
        this.assertSameCurrency(other);
        return this.amount < other.amount;
    }
    equals(other) {
        return this.amount === other.amount && this.currency === other.currency;
    }
    assertSameCurrency(other) {
        if (this.currency !== other.currency) {
            throw new Error(`Cannot operate on different currencies: ${this.currency} vs ${other.currency}`);
        }
    }
    format() {
        const formatter = new Intl.NumberFormat(this.currency === 'EUR' ? 'es-ES' : 'es-MX', {
            style: 'currency',
            currency: this.currency,
        });
        return formatter.format(this.amount);
    }
    toString() {
        return `${this.amount} ${this.currency}`;
    }
}
exports.Money = Money;
//# sourceMappingURL=money.vo.js.map