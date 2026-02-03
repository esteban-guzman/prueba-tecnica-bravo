import { RiskConfig } from '../config/risk-config.interface';
export interface DebtCalculatorInput {
    requestedAmount: number;
    monthlyIncome: number;
    existingDebt?: number;
}
export declare class DebtCalculator {
    calculate(input: DebtCalculatorInput, config: RiskConfig): number;
    getBreakdown(input: DebtCalculatorInput, config: RiskConfig): {
        monthlyPayment: number;
        totalMonthlyDebt: number;
        debtToIncomeRatio: number;
        score: number;
        status: 'excellent' | 'acceptable' | 'high' | 'critical';
    };
}
