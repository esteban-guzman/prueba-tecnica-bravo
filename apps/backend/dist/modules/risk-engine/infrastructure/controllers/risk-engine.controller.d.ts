import { RiskEngineService, RiskEvaluationResult } from '../../application/services/risk-engine.service';
declare class SimulateRiskDto {
    country: string;
    requestedAmount: number;
    monthlyIncome: number;
    employmentType: string;
    employmentMonths: number;
}
export declare class RiskEngineController {
    private readonly riskEngineService;
    constructor(riskEngineService: RiskEngineService);
    evaluate(applicationId: string): Promise<RiskEvaluationResult>;
    reevaluate(applicationId: string): Promise<RiskEvaluationResult>;
    simulate(dto: SimulateRiskDto): Promise<Omit<RiskEvaluationResult, 'applicationId'>>;
}
export {};
