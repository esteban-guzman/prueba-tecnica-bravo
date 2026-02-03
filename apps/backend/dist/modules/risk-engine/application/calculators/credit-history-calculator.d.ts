import { RiskConfig } from '../config/risk-config.interface';
export interface CreditHistoryInput {
    creditScore?: number;
    hasDefaultHistory?: boolean;
    activeCredits?: number;
    onTimePayments?: number;
    creditAge?: number;
}
export declare class CreditHistoryCalculator {
    calculate(input: CreditHistoryInput, config: RiskConfig): number;
    private calculateAgeScore;
    private calculateDiversityScore;
    simulateCreditBureauLookup(documentNumber: string, country: string): Promise<CreditHistoryInput>;
    private hashCode;
}
