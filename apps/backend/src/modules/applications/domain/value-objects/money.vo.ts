export type Currency = 'EUR' | 'MXN';

const CURRENCY_BY_COUNTRY: Record<string, Currency> = {
  ES: 'EUR',
  PT: 'EUR',
  MX: 'MXN',
};

const MIN_AMOUNT: Record<Currency, number> = {
  EUR: 100,
  MXN: 1000,
};

const MAX_AMOUNT: Record<Currency, number> = {
  EUR: 500000,
  MXN: 10000000,
};

export class Money {
  private constructor(
    private readonly amount: number,
    private readonly currency: Currency,
  ) {}

  static create(amount: number, currency: Currency): Money {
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

  static fromCountry(amount: number, country: string): Money {
    const currency = CURRENCY_BY_COUNTRY[country.toUpperCase()];
    if (!currency) {
      throw new Error(`Unknown country: ${country}`);
    }
    return Money.create(amount, currency);
  }

  static reconstitute(amount: number, currency: Currency): Money {
    return new Money(amount, currency);
  }

  static createIncome(amount: number, currency: Currency): Money {
    if (!Number.isFinite(amount) || amount < 0) {
      throw new Error('Income must be a positive finite number');
    }
    const roundedAmount = Math.round(amount * 100) / 100;
    return new Money(roundedAmount, currency);
  }

  static incomeFromCountry(amount: number, country: string): Money {
    const currency = CURRENCY_BY_COUNTRY[country.toUpperCase()];
    if (!currency) {
      throw new Error(`Unknown country: ${country}`);
    }
    return Money.createIncome(amount, currency);
  }

  getValue(): number {
    return this.amount;
  }

  getCurrency(): Currency {
    return this.currency;
  }

  add(other: Money): Money {
    this.assertSameCurrency(other);
    return new Money(this.amount + other.amount, this.currency);
  }

  subtract(other: Money): Money {
    this.assertSameCurrency(other);
    const result = this.amount - other.amount;
    if (result < 0) {
      throw new Error('Result cannot be negative');
    }
    return new Money(result, this.currency);
  }

  multiply(factor: number): Money {
    return new Money(
      Math.round(this.amount * factor * 100) / 100,
      this.currency,
    );
  }

  isGreaterThan(other: Money): boolean {
    this.assertSameCurrency(other);
    return this.amount > other.amount;
  }

  isLessThan(other: Money): boolean {
    this.assertSameCurrency(other);
    return this.amount < other.amount;
  }

  equals(other: Money): boolean {
    return this.amount === other.amount && this.currency === other.currency;
  }

  private assertSameCurrency(other: Money): void {
    if (this.currency !== other.currency) {
      throw new Error(
        `Cannot operate on different currencies: ${this.currency} vs ${other.currency}`,
      );
    }
  }

  format(): string {
    const formatter = new Intl.NumberFormat(
      this.currency === 'EUR' ? 'es-ES' : 'es-MX',
      {
        style: 'currency',
        currency: this.currency,
      },
    );
    return formatter.format(this.amount);
  }

  toString(): string {
    return `${this.amount} ${this.currency}`;
  }
}
