import { Injectable } from '@nestjs/common';
import { RiskConfig } from '../config/risk-config.interface';

export interface CreditHistoryInput {
  creditScore?: number;           // External credit score (300-850)
  hasDefaultHistory?: boolean;    // Has previous defaults
  activeCredits?: number;         // Number of active credit lines
  onTimePayments?: number;        // Percentage of on-time payments (0-100)
  creditAge?: number;             // Credit history age in months
}

@Injectable()
export class CreditHistoryCalculator {
  calculate(input: CreditHistoryInput, config: RiskConfig): number {
    const {
      creditScore,
      hasDefaultHistory = false,
      activeCredits = 0,
      onTimePayments = 100,
      creditAge = 0,
    } = input;

    let score = 0;
    let factors = 0;

    if (creditScore !== undefined) {
      const normalizedCreditScore = ((creditScore - 300) / 550) * 100;
      score += normalizedCreditScore * 0.4;
      factors += 0.4;
    }

    const defaultScore = hasDefaultHistory ? 20 : 100;
    score += defaultScore * 0.25;
    factors += 0.25;

    score += onTimePayments * 0.2;
    factors += 0.2;

    const ageScore = this.calculateAgeScore(creditAge);
    score += ageScore * 0.1;
    factors += 0.1;

    const diversityScore = this.calculateDiversityScore(activeCredits);
    score += diversityScore * 0.05;
    factors += 0.05;

    if (factors < 1) {
      score = score / factors;
    }

    return Math.round(Math.max(0, Math.min(100, score)));
  }

  private calculateAgeScore(creditAgeMonths: number): number {
    if (creditAgeMonths === 0) return 30;
    if (creditAgeMonths < 12) return 40;
    if (creditAgeMonths < 24) return 60;
    if (creditAgeMonths < 60) return 80;
    return 100;
  }

  private calculateDiversityScore(activeCredits: number): number {
    if (activeCredits === 0) return 30;
    if (activeCredits <= 2) return 70;
    if (activeCredits <= 5) return 100;
    if (activeCredits <= 8) return 80;
    return 50;
  }

  async simulateCreditBureauLookup(documentNumber: string, country: string): Promise<CreditHistoryInput> {
    await new Promise(resolve => setTimeout(resolve, 100));

    const hash = this.hashCode(documentNumber);
    
    return {
      creditScore: 500 + (hash % 300), // 500-800
      hasDefaultHistory: (hash % 10) < 2, // 20% chance
      activeCredits: hash % 6, // 0-5
      onTimePayments: 70 + (hash % 30), // 70-100%
      creditAge: (hash % 120), // 0-120 months
    };
  }

  private hashCode(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash);
  }
}
