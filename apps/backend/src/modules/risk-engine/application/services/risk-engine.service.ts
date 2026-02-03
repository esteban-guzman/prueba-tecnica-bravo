import { Injectable, Logger } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ApplicationTypeOrmEntity } from '../../../applications/infrastructure/persistence/typeorm/entities/application.typeorm-entity';
import { DebtCalculator } from '../calculators/debt-calculator';
import { CreditHistoryCalculator } from '../calculators/credit-history-calculator';
import { EmploymentCalculator } from '../calculators/employment-calculator';
import { RiskEvaluatedEvent } from '../../domain/events/risk-evaluated.event';
import { RiskScore } from '../../domain/value-objects/risk-score.vo';
import { RiskLevel } from '../../domain/value-objects/risk-level.vo';
import { RiskConfig } from '../config/risk-config.interface';
import { SPAIN_RISK_CONFIG } from '../config/spain.risk-config';
import { MEXICO_RISK_CONFIG } from '../config/mexico.risk-config';
import { RiskCacheStrategy } from '../../../cache/strategies/risk-cache.strategy';
import { ApplicationsService } from '../../../applications/application/services/applications.service';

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

@Injectable()
export class RiskEngineService {
  private readonly logger = new Logger(RiskEngineService.name);

  constructor(
    @InjectRepository(ApplicationTypeOrmEntity)
    private readonly applicationRepo: Repository<ApplicationTypeOrmEntity>,
    private readonly debtCalculator: DebtCalculator,
    private readonly creditCalculator: CreditHistoryCalculator,
    private readonly employmentCalculator: EmploymentCalculator,
    private readonly riskCache: RiskCacheStrategy,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async evaluateApplication(applicationId: string): Promise<RiskEvaluationResult> {
    this.logger.log(`Starting risk evaluation for application: ${applicationId}`);

    const cached = await this.riskCache.getResult(applicationId);
    if (cached) {
      this.logger.debug(`Using cached risk result for ${applicationId}`);
      return {
        ...cached,
        recommendation: (cached as any).recommendation ?? '',
        evaluatedAt: new Date((cached as any).evaluatedAt),
      } as RiskEvaluationResult;
    }

    const application = await this.applicationRepo.findOne({
      where: { id: applicationId },
    });

    if (!application) {
      throw new Error(`Application ${applicationId} not found`);
    }

    const config = this.getConfigForCountry(application.country);

    const [debtScore, creditScore, employmentScore] = await Promise.all([
      this.calculateDebtScore(application, config),
      this.calculateCreditScore(application, config),
      this.calculateEmploymentScore(application, config),
    ]);

    const amountScore = this.calculateAmountScore(application, config);

    const docScore = await this.calculateDocumentScore(application);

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
      applicationId,
      score: riskScore.getValue(),
      level: riskLevel.getValue(),
      factors,
      recommendation: riskLevel.getRecommendation(),
      evaluatedAt: new Date(),
    };

    await this.applicationRepo.update(applicationId, {
      riskScore: result.score,
      riskLevel: result.level,
      riskFactors: factors,
      status: riskLevel.isHigh() ? 'ADDITIONAL_REVIEW' : 'RISK_EVALUATION',
    });

    await this.riskCache.cacheResult(applicationId, {
      ...result,
      evaluatedAt: result.evaluatedAt.toISOString(),
    });

    this.eventEmitter.emit(
      'RiskEvaluated',
      new RiskEvaluatedEvent(
        applicationId,
        result.score,
        result.level,
        factors,
        result.recommendation,
      ),
    );

    this.logger.log(
      `Risk evaluation completed for ${applicationId}: Score ${result.score}, Level ${result.level}`,
    );

    return result;
  }

  async reevaluateApplication(applicationId: string): Promise<RiskEvaluationResult> {
    await this.riskCache.invalidateResult(applicationId);
    return this.evaluateApplication(applicationId);
  }

  async simulateRisk(params: {
    country: string;
    requestedAmount: number;
    monthlyIncome: number;
    employmentType: string;
    employmentMonths: number;
  }): Promise<Omit<RiskEvaluationResult, 'applicationId'>> {
    const config = this.getConfigForCountry(params.country);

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
    const amountScore = this.calculateAmountScoreFromParams(
      params.requestedAmount,
      params.monthlyIncome,
      config,
    );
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


  private getConfigForCountry(country: string): RiskConfig {
    const configs: Record<string, RiskConfig> = {
      ES: SPAIN_RISK_CONFIG,
      MX: MEXICO_RISK_CONFIG,
      PT: SPAIN_RISK_CONFIG, // Portugal uses Spain config
    };

    return configs[country] || SPAIN_RISK_CONFIG;
  }

  private async calculateDebtScore(
    application: ApplicationTypeOrmEntity,
    config: RiskConfig,
  ): Promise<number> {
    return this.debtCalculator.calculate(
      {
        requestedAmount: parseFloat(application.requestedAmount),
        monthlyIncome: parseFloat(application.monthlyIncome),
        existingDebt: 0, // Would come from bank data
      },
      config,
    );
  }

  private async calculateCreditScore(
    application: ApplicationTypeOrmEntity,
    config: RiskConfig,
  ): Promise<number> {
    const creditData = await this.creditCalculator.simulateCreditBureauLookup(
      application.documentNumber,
      application.country,
    );
    return this.creditCalculator.calculate(creditData, config);
  }

  private calculateEmploymentScore(
    application: ApplicationTypeOrmEntity,
    config: RiskConfig,
  ): number {
    return this.employmentCalculator.calculate(
      {
        employmentType: application.employmentType,
        employmentMonths: application.employmentMonths,
        monthlyIncome: parseFloat(application.monthlyIncome),
      },
      config,
    );
  }

  private calculateAmountScore(
    application: ApplicationTypeOrmEntity,
    config: RiskConfig,
  ): number {
    return this.calculateAmountScoreFromParams(
      parseFloat(application.requestedAmount),
      parseFloat(application.monthlyIncome),
      config,
    );
  }

  private calculateAmountScoreFromParams(
    requestedAmount: number,
    monthlyIncome: number,
    config: RiskConfig,
  ): number {
    const multiplier = requestedAmount / monthlyIncome;
    const maxMultiplier = config.thresholds.maxAmountMultiplier;

    if (multiplier <= maxMultiplier * 0.5) {
      return 100; // Conservative amount
    }
    if (multiplier <= maxMultiplier * 0.75) {
      return 80;
    }
    if (multiplier <= maxMultiplier) {
      return 60;
    }
    return Math.max(0, 40 - ((multiplier - maxMultiplier) * 10));
  }

  private async calculateDocumentScore(
    application: ApplicationTypeOrmEntity,
  ): Promise<number> {
    return 85;
  }
}
