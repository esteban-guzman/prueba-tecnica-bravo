import { RiskLevelValue } from '../enum/risk-level';
import { InvalidRiskLevelException } from '@common/exceptions/domain';

export class RiskLevel {
  private constructor(private readonly value: RiskLevelValue) {}

  static low(): RiskLevel {
    return new RiskLevel(RiskLevelValue.LOW);
  }

  static medium(): RiskLevel {
    return new RiskLevel(RiskLevelValue.MEDIUM);
  }

  static high(): RiskLevel {
    return new RiskLevel(RiskLevelValue.HIGH);
  }

  static fromScore(score: number, lowThreshold: number, mediumThreshold: number): RiskLevel {
    if (score >= lowThreshold) {
      return RiskLevel.low();
    }
    if (score >= mediumThreshold) {
      return RiskLevel.medium();
    }
    return RiskLevel.high();
  }

  static fromString(value: string): RiskLevel {
    const riskLevelValue = RiskLevelValue[value as keyof typeof RiskLevelValue];

    if (!riskLevelValue) {
      throw new InvalidRiskLevelException(`Invalid risk level: ${value}`);
    }
    return new RiskLevel(riskLevelValue);
  }

  getValue(): RiskLevelValue {
    return this.value;
  }

  isLow(): boolean {
    return this.value === RiskLevelValue.LOW;
  }

  isMedium(): boolean {
    return this.value === RiskLevelValue.MEDIUM;
  }

  isHigh(): boolean {
    return this.value === RiskLevelValue.HIGH;
  }

  getRecommendation(): string {
    switch (this.value) {
      case RiskLevelValue.LOW:
        return 'Auto-approve recommended';
      case RiskLevelValue.MEDIUM:
        return 'Manual review recommended';
      case RiskLevelValue.HIGH:
        return 'Additional verification required';
    }
  }

  getColor(): string {
    switch (this.value) {
      case RiskLevelValue.LOW:
        return '#22c55e'; // green
      case RiskLevelValue.MEDIUM:
        return '#f59e0b'; // amber
      case RiskLevelValue.HIGH:
        return '#ef4444'; // red
    }
  }

  toString(): string {
    return this.value;
  }
}
