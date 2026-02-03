import { Injectable } from '@nestjs/common';
import { RiskConfig } from '../config/risk-config.interface';

export interface DebtCalculatorInput {
  requestedAmount: number;
  monthlyIncome: number;
  existingDebt?: number;
}

@Injectable()
export class DebtCalculator {
  calculate(input: DebtCalculatorInput, config: RiskConfig): number {
    const { requestedAmount, monthlyIncome, existingDebt = 0 } = input;
    const { thresholds } = config;

    const monthlyPayment = requestedAmount / 12;
    
    const totalMonthlyDebt = monthlyPayment + existingDebt;
    
    const debtToIncome = totalMonthlyDebt / monthlyIncome;

    if (debtToIncome <= thresholds.optimalDebtToIncome) {
      const ratio = debtToIncome / thresholds.optimalDebtToIncome;
      return 100 - (ratio * 15);
    }
    
    if (debtToIncome <= thresholds.maxDebtToIncome) {
      const range = thresholds.maxDebtToIncome - thresholds.optimalDebtToIncome;
      const position = debtToIncome - thresholds.optimalDebtToIncome;
      const ratio = position / range;
      return 85 - (ratio * 35);
    }
    
    const overLimit = debtToIncome - thresholds.maxDebtToIncome;
    const score = Math.max(0, 50 - (overLimit * 100));
    
    return Math.round(score);
  }

  getBreakdown(input: DebtCalculatorInput, config: RiskConfig): {
    monthlyPayment: number;
    totalMonthlyDebt: number;
    debtToIncomeRatio: number;
    score: number;
    status: 'excellent' | 'acceptable' | 'high' | 'critical';
  } {
    const { requestedAmount, monthlyIncome, existingDebt = 0 } = input;
    const { thresholds } = config;

    const monthlyPayment = requestedAmount / 12;
    const totalMonthlyDebt = monthlyPayment + existingDebt;
    const debtToIncomeRatio = totalMonthlyDebt / monthlyIncome;
    const score = this.calculate(input, config);

    let status: 'excellent' | 'acceptable' | 'high' | 'critical';
    if (debtToIncomeRatio <= thresholds.optimalDebtToIncome) {
      status = 'excellent';
    } else if (debtToIncomeRatio <= thresholds.maxDebtToIncome) {
      status = 'acceptable';
    } else if (debtToIncomeRatio <= thresholds.maxDebtToIncome * 1.2) {
      status = 'high';
    } else {
      status = 'critical';
    }

    return {
      monthlyPayment: Math.round(monthlyPayment * 100) / 100,
      totalMonthlyDebt: Math.round(totalMonthlyDebt * 100) / 100,
      debtToIncomeRatio: Math.round(debtToIncomeRatio * 1000) / 1000,
      score,
      status,
    };
  }
}
