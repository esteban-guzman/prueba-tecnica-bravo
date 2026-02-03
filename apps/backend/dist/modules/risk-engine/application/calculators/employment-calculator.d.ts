import { RiskConfig } from '../config/risk-config.interface';
export interface EmploymentInput {
    employmentType: string;
    employmentMonths: number;
    monthlyIncome: number;
    hasVariableIncome?: boolean;
}
export declare class EmploymentCalculator {
    calculate(input: EmploymentInput, config: RiskConfig): number;
    private calculateTenureScore;
    getRiskCategory(input: EmploymentInput, config: RiskConfig): {
        score: number;
        category: 'stable' | 'moderate' | 'unstable';
        description: string;
    };
    calculateIncomeStability(declaredIncome: number, verifiedIncome?: number, historicalVariance?: number): number;
}
