import { Injectable } from '@nestjs/common';
import { RiskConfig } from '../config/risk-config.interface';

export interface EmploymentInput {
  employmentType: string;
  employmentMonths: number;
  monthlyIncome: number;
  hasVariableIncome?: boolean;
}

@Injectable()
export class EmploymentCalculator {
  calculate(input: EmploymentInput, config: RiskConfig): number {
    const { employmentType, employmentMonths, hasVariableIncome = false } = input;
    const { thresholds, employmentScores } = config;

    const typeScore = employmentScores[employmentType] || 50;

    const tenureScore = this.calculateTenureScore(
      employmentMonths,
      thresholds.minEmploymentMonths,
      thresholds.optimalEmploymentMonths,
    );

    let combinedScore = (typeScore * 0.6) + (tenureScore * 0.4);

    if (hasVariableIncome) {
      combinedScore *= 0.9; // 10% penalty
    }

    return Math.round(Math.max(0, Math.min(100, combinedScore)));
  }

  private calculateTenureScore(
    months: number,
    minMonths: number,
    optimalMonths: number,
  ): number {
    if (months < minMonths) {
      return (months / minMonths) * 40; // 0-40
    }

    if (months < optimalMonths) {
      const range = optimalMonths - minMonths;
      const position = months - minMonths;
      return 40 + (position / range) * 40; // 40-80
    }

    if (months >= optimalMonths * 2) {
      return 100; // Long tenure bonus
    }

    const range = optimalMonths;
    const position = months - optimalMonths;
    return 80 + (position / range) * 20; // 80-100
  }

  getRiskCategory(input: EmploymentInput, config: RiskConfig): {
    score: number;
    category: 'stable' | 'moderate' | 'unstable';
    description: string;
  } {
    const score = this.calculate(input, config);

    let category: 'stable' | 'moderate' | 'unstable';
    let description: string;

    if (score >= 75) {
      category = 'stable';
      description = 'Stable employment with good tenure';
    } else if (score >= 50) {
      category = 'moderate';
      description = 'Moderate employment stability';
    } else {
      category = 'unstable';
      description = 'Employment stability concerns';
    }

    return { score, category, description };
  }

  calculateIncomeStability(
    declaredIncome: number,
    verifiedIncome?: number,
    historicalVariance?: number,
  ): number {
    let score = 100;

    if (verifiedIncome !== undefined) {
      const variance = Math.abs(declaredIncome - verifiedIncome) / declaredIncome;
      if (variance > 0.2) {
        score -= 30; // Significant discrepancy
      } else if (variance > 0.1) {
        score -= 15; // Minor discrepancy
      }
    }

    if (historicalVariance !== undefined) {
      if (historicalVariance > 0.3) {
        score -= 20; // High variance in income
      } else if (historicalVariance > 0.15) {
        score -= 10;
      }
    }

    return Math.max(0, score);
  }
}
