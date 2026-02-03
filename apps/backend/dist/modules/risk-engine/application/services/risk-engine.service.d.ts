import { EventEmitter2 } from '@nestjs/event-emitter';
import { Repository } from 'typeorm';
import { ApplicationTypeOrmEntity } from '../../../applications/infrastructure/persistence/typeorm/entities/application.typeorm-entity';
import { DebtCalculator } from '../calculators/debt-calculator';
import { CreditHistoryCalculator } from '../calculators/credit-history-calculator';
import { EmploymentCalculator } from '../calculators/employment-calculator';
import { RiskCacheStrategy } from '../../../cache/strategies/risk-cache.strategy';
export interface RiskEvaluationResult {
    applicationId: string;
    score: number;
    level: string;
    factors: {
        debtToIncome: number;
        creditHistory: number;
        employment: number;
        requestedAmount: number;
        documentVerification: number;
    };
    recommendation: string;
    evaluatedAt: Date;
}
export declare class RiskEngineService {
    private readonly applicationRepo;
    private readonly debtCalculator;
    private readonly creditCalculator;
    private readonly employmentCalculator;
    private readonly riskCache;
    private readonly eventEmitter;
    private readonly logger;
    constructor(applicationRepo: Repository<ApplicationTypeOrmEntity>, debtCalculator: DebtCalculator, creditCalculator: CreditHistoryCalculator, employmentCalculator: EmploymentCalculator, riskCache: RiskCacheStrategy, eventEmitter: EventEmitter2);
    evaluateApplication(applicationId: string): Promise<RiskEvaluationResult>;
    reevaluateApplication(applicationId: string): Promise<RiskEvaluationResult>;
    simulateRisk(params: {
        country: string;
        requestedAmount: number;
        monthlyIncome: number;
        employmentType: string;
        employmentMonths: number;
    }): Promise<Omit<RiskEvaluationResult, 'applicationId'>>;
    private getConfigForCountry;
    private calculateDebtScore;
    private calculateCreditScore;
    private calculateEmploymentScore;
    private calculateAmountScore;
    private calculateAmountScoreFromParams;
    private calculateDocumentScore;
}
