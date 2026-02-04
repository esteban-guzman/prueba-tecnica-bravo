export class InvalidRiskLevelException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidRiskLevelException';
    Object.setPrototypeOf(this, InvalidRiskLevelException.prototype);
  }
}
