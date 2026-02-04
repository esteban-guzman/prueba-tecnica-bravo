import { InvalidRiskScoreException } from '@common/exceptions/domain';

export class RiskScore {
  private static readonly MIN_SCORE = 300;
  private static readonly MAX_SCORE = 850;

  private constructor(private readonly value: number) {}

  static create(rawScore: number): RiskScore {
    const normalized = RiskScore.MIN_SCORE + rawScore * 5.5;
    const clamped = Math.max(RiskScore.MIN_SCORE, Math.min(RiskScore.MAX_SCORE, Math.round(normalized)));

    return new RiskScore(clamped);
  }

  static fromValue(value: number): RiskScore {
    if (value < RiskScore.MIN_SCORE || value > RiskScore.MAX_SCORE) {
      throw new InvalidRiskScoreException(
        `Risk score must be between ${RiskScore.MIN_SCORE} and ${RiskScore.MAX_SCORE}`,
      );
    }
    return new RiskScore(value);
  }

  getValue(): number {
    return this.value;
  }

  isExcellent(): boolean {
    return this.value >= 750;
  }

  isGood(): boolean {
    return this.value >= 650 && this.value < 750;
  }

  isFair(): boolean {
    return this.value >= 550 && this.value < 650;
  }

  isPoor(): boolean {
    return this.value < 550;
  }

  getPercentile(): number {
    const range = RiskScore.MAX_SCORE - RiskScore.MIN_SCORE;
    return Math.round(((this.value - RiskScore.MIN_SCORE) / range) * 100);
  }

  toString(): string {
    return this.value.toString();
  }
}
