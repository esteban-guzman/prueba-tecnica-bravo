export class InvalidRiskScoreException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidRiskScoreException';
    Object.setPrototypeOf(this, InvalidRiskScoreException.prototype);
  }
}
