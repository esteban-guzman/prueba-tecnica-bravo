export type Currency = 'EUR' | 'MXN';
export declare class Money {
    private readonly amount;
    private readonly currency;
    private constructor();
    static create(amount: number, currency: Currency): Money;
    static fromCountry(amount: number, country: string): Money;
    static reconstitute(amount: number, currency: Currency): Money;
    static createIncome(amount: number, currency: Currency): Money;
    static incomeFromCountry(amount: number, country: string): Money;
    getValue(): number;
    getCurrency(): Currency;
    add(other: Money): Money;
    subtract(other: Money): Money;
    multiply(factor: number): Money;
    isGreaterThan(other: Money): boolean;
    isLessThan(other: Money): boolean;
    equals(other: Money): boolean;
    private assertSameCurrency;
    format(): string;
    toString(): string;
}
