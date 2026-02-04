export class InvalidCreditStateException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidCreditStateException';
    Object.setPrototypeOf(this, InvalidCreditStateException.prototype);
  }
}
