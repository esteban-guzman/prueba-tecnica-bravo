export class InvalidCreditStatusException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidCreditStatusException';
    Object.setPrototypeOf(this, InvalidCreditStatusException.prototype);
  }
}
