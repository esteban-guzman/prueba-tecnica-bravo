export interface RiskWeights {
    debtToIncome: number;
    creditHistory: number;
    employment: number;
    requestedAmount: number;
    documentVerification: number;
}
export interface RiskThresholds {
    lowRisk: number;
    mediumRisk: number;
    maxDebtToIncome: number;
    optimalDebtToIncome: number;
    minEmploymentMonths: number;
    optimalEmploymentMonths: number;
    maxAmountMultiplier: number;
}
export interface RiskConfig {
    country: string;
    weights: RiskWeights;
    thresholds: RiskThresholds;
    employmentScores: Record<string, number>;
}
