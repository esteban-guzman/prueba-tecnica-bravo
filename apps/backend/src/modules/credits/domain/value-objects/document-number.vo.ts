export class DocumentNumber {
  private constructor(
    private readonly value: string,
    private readonly type: string,
    private readonly country: string,
  ) {}

  static reconstitute(value: string, type: string, country: string): DocumentNumber {
    return new DocumentNumber(value, type, country);
  }

  getValue(): string {
    return this.value;
  }

  getType(): string {
    return this.type;
  }

  getCountry(): string {
    return this.country;
  }

  equals(other: DocumentNumber): boolean {
    return this.value === other.value && this.type === other.type && this.country === other.country;
  }

  toString(): string {
    return `${this.type}:${this.value} (${this.country})`;
  }
}
