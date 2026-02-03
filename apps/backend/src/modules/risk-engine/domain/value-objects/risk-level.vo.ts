export enum RiskLevelValue {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
}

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
    switch (value.toUpperCase()) {
      case 'LOW':
        return RiskLevel.low();
      case 'MEDIUM':
        return RiskLevel.medium();
      case 'HIGH':
        return RiskLevel.high();
      default:
        throw new Error(`Invalid risk level: ${value}`);
    }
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
