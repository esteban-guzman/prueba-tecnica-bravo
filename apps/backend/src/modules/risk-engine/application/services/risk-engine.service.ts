import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreditTypeOrmEntity } from '@modules/credits/infrastructure/persistence/typeorm/entities/credit.typeorm-entity';
import { DebtCalculator } from '../calculators/debt-calculator';
import { CreditHistoryCalculator } from '../calculators/credit-history-calculator';
import { EmploymentCalculator } from '../calculators/employment-calculator';
import { RiskEvaluatedEvent } from '../../domain/events/risk-evaluated.event';
import { RiskScore } from '../../domain/value-objects/risk-score.vo';
import { RiskLevel } from '../../domain/value-objects/risk-level.vo';
import { RiskConfig } from '../config/risk-config.interface';
import { RiskCacheStrategy, RiskResultCache } from '@modules/cache/strategies/risk-cache.strategy';
import { BankIntegrationService } from './bank-integration.service';
import { ConfigProvider } from '../provider/config.provider';
import { AmountCalculator } from '../calculators/amount-calculator';
import { DocumentVerificationService } from './document-verification.service';
import { SetRiskEvaluationUseCase } from '@modules/credits/application/use-cases/set-risk-evaluation.usecase';

export interface RiskEvaluationResult {
  creditId: string;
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

@Injectable()
export class RiskEngineService {
  private readonly logger = new Logger(RiskEngineService.name);

  constructor(
    @InjectRepository(CreditTypeOrmEntity)
    private readonly applicationRepo: Repository<CreditTypeOrmEntity>,
    private readonly debtCalculator: DebtCalculator,
    private readonly creditCalculator: CreditHistoryCalculator,
    private readonly employmentCalculator: EmploymentCalculator,
    private readonly configProvider: ConfigProvider,
    private readonly amountCalculator: AmountCalculator,
    private readonly documentVerification: DocumentVerificationService,
    private readonly bankIntegration: BankIntegrationService,
    private readonly riskCache: RiskCacheStrategy,
    private readonly eventEmitter: EventEmitter2,
    private readonly setRiskEvaluationUseCase: SetRiskEvaluationUseCase,
  ) {}

  async evaluateApplication(creditId: string): Promise<RiskEvaluationResult> {
    this.logger.log(`Starting risk evaluation for application: ${creditId}`);

    const cached = await this.riskCache.getResult(creditId);
    if (cached) {
      this.logger.debug(`Using cached risk result for ${creditId}`);
      return {
        ...cached,
        recommendation: (cached as RiskResultCache).recommendation ?? '',
        evaluatedAt: new Date((cached as RiskResultCache).evaluatedAt),
      } as RiskEvaluationResult;
    }

    const application = await this.applicationRepo.findOne({
      where: { id: creditId },
    });

    if (!application) {
      throw new NotFoundException(`Application ${creditId} not found`);
    }

    const config = this.configProvider.getConfigForCountry(application.country);

    const [debtScore, creditScore, employmentScore, amountScore, docScore] = await Promise.all([
      this.calculateDebtScore(application, config),
      this.calculateCreditScore(application, config),
      this.calculateEmploymentScore(application, config),
      Promise.resolve(this.amountCalculator.calculateFromApplication(application, config)),
      this.documentVerification.calculateDocumentScore(application),
    ]);

    const factors = {
      debtToIncome: debtScore,
      creditHistory: creditScore,
      employment: employmentScore,
      requestedAmount: amountScore,
      documentVerification: docScore,
    };

    const weightedScore =
      debtScore * config.weights.debtToIncome +
      creditScore * config.weights.creditHistory +
      employmentScore * config.weights.employment +
      amountScore * config.weights.requestedAmount +
      docScore * config.weights.documentVerification;

    const riskScore = RiskScore.create(weightedScore);
    const riskLevel = RiskLevel.fromScore(
      riskScore.getValue(),
      config.thresholds.lowRisk,
      config.thresholds.mediumRisk,
    );

    const result: RiskEvaluationResult = {
      creditId,
      score: riskScore.getValue(),
      level: riskLevel.getValue(),
      factors,
      recommendation: riskLevel.getRecommendation(),
      evaluatedAt: new Date(),
    };

    await this.setRiskEvaluationUseCase.execute(creditId, result.score, result.level, factors);

    await this.riskCache.cacheResult(creditId, {
      ...result,
      evaluatedAt: result.evaluatedAt.toISOString(),
    });

    this.eventEmitter.emit(
      'RiskEvaluated',
      new RiskEvaluatedEvent(creditId, result.score, result.level, factors, result.recommendation),
    );

    this.logger.log(`Risk evaluation completed for ${creditId}: Score ${result.score}, Level ${result.level}`);

    return result;
  }

  async reevaluateApplication(creditId: string): Promise<RiskEvaluationResult> {
    await this.riskCache.invalidateResult(creditId);
    return this.evaluateApplication(creditId);
  }

  async simulateRisk(params: {
    country: string;
    requestedAmount: number;
    monthlyIncome: number;
    employmentType: string;
    employmentMonths: number;
  }): Promise<Omit<RiskEvaluationResult, 'creditId'>> {
    const config = this.configProvider.getConfigForCountry(params.country);

    const debtScore = this.debtCalculator.calculate(
      {
        requestedAmount: params.requestedAmount,
        monthlyIncome: params.monthlyIncome,
      },
      config,
    );

    const employmentScore = this.employmentCalculator.calculate(
      {
        employmentType: params.employmentType,
        employmentMonths: params.employmentMonths,
        monthlyIncome: params.monthlyIncome,
      },
      config,
    );

    const creditScore = 70;
    const amountScore = this.amountCalculator.calculateFromParams(params.requestedAmount, params.monthlyIncome, config);
    const docScore = 80;

    const factors = {
      debtToIncome: debtScore,
      creditHistory: creditScore,
      employment: employmentScore,
      requestedAmount: amountScore,
      documentVerification: docScore,
    };

    const weightedScore =
      debtScore * config.weights.debtToIncome +
      creditScore * config.weights.creditHistory +
      employmentScore * config.weights.employment +
      amountScore * config.weights.requestedAmount +
      docScore * config.weights.documentVerification;

    const riskScore = RiskScore.create(weightedScore);
    const riskLevel = RiskLevel.fromScore(
      riskScore.getValue(),
      config.thresholds.lowRisk,
      config.thresholds.mediumRisk,
    );

    return {
      score: riskScore.getValue(),
      level: riskLevel.getValue(),
      factors,
      recommendation: riskLevel.getRecommendation(),
      evaluatedAt: new Date(),
    };
  }

  private async calculateDebtScore(application: CreditTypeOrmEntity, config: RiskConfig): Promise<number> {
    const bankData = await this.bankIntegration.fetchCustomerData(application.country, application.documentNumber);
    const recent = (bankData.recentTransactions || []) as { type?: string; amount?: number }[];
    const existingDebt = recent
      .filter((t) => t.type === 'debit')
      .reduce((acc: number, t) => acc + Math.abs(t.amount ?? 0), 0);

    return this.debtCalculator.calculate(
      {
        requestedAmount: parseFloat(application.requestedAmount),
        monthlyIncome: parseFloat(application.monthlyIncome),
        existingDebt,
      },
      config,
    );
  }

  private async calculateCreditScore(application: CreditTypeOrmEntity, config: RiskConfig): Promise<number> {
    const creditData = await this.creditCalculator.simulateCreditBureauLookup(application.documentNumber);
    return this.creditCalculator.calculateFromParams(
      creditData.creditScore ?? 0,
      parseFloat(application.monthlyIncome),
      config,
    );
  }

  private calculateEmploymentScore(application: CreditTypeOrmEntity, config: RiskConfig): number {
    return this.employmentCalculator.calculate(
      {
        employmentType: application.employmentType,
        employmentMonths: application.employmentMonths,
        monthlyIncome: parseFloat(application.monthlyIncome),
      },
      config,
    );
  }
}
