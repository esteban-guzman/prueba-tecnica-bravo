"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var RiskEngineService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RiskEngineService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const application_typeorm_entity_1 = require("../../../applications/infrastructure/persistence/typeorm/entities/application.typeorm-entity");
const debt_calculator_1 = require("../calculators/debt-calculator");
const credit_history_calculator_1 = require("../calculators/credit-history-calculator");
const employment_calculator_1 = require("../calculators/employment-calculator");
const risk_evaluated_event_1 = require("../../domain/events/risk-evaluated.event");
const risk_score_vo_1 = require("../../domain/value-objects/risk-score.vo");
const risk_level_vo_1 = require("../../domain/value-objects/risk-level.vo");
const spain_risk_config_1 = require("../config/spain.risk-config");
const mexico_risk_config_1 = require("../config/mexico.risk-config");
const risk_cache_strategy_1 = require("../../../cache/strategies/risk-cache.strategy");
let RiskEngineService = RiskEngineService_1 = class RiskEngineService {
    constructor(applicationRepo, debtCalculator, creditCalculator, employmentCalculator, riskCache, eventEmitter) {
        this.applicationRepo = applicationRepo;
        this.debtCalculator = debtCalculator;
        this.creditCalculator = creditCalculator;
        this.employmentCalculator = employmentCalculator;
        this.riskCache = riskCache;
        this.eventEmitter = eventEmitter;
        this.logger = new common_1.Logger(RiskEngineService_1.name);
    }
    async evaluateApplication(applicationId) {
        this.logger.log(`Starting risk evaluation for application: ${applicationId}`);
        const cached = await this.riskCache.getResult(applicationId);
        if (cached) {
            this.logger.debug(`Using cached risk result for ${applicationId}`);
            return {
                ...cached,
                recommendation: cached.recommendation ?? '',
                evaluatedAt: new Date(cached.evaluatedAt),
            };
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
        const weightedScore = debtScore * config.weights.debtToIncome +
            creditScore * config.weights.creditHistory +
            employmentScore * config.weights.employment +
            amountScore * config.weights.requestedAmount +
            docScore * config.weights.documentVerification;
        const riskScore = risk_score_vo_1.RiskScore.create(weightedScore);
        const riskLevel = risk_level_vo_1.RiskLevel.fromScore(riskScore.getValue(), config.thresholds.lowRisk, config.thresholds.mediumRisk);
        const result = {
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
        this.eventEmitter.emit('RiskEvaluated', new risk_evaluated_event_1.RiskEvaluatedEvent(applicationId, result.score, result.level, factors, result.recommendation));
        this.logger.log(`Risk evaluation completed for ${applicationId}: Score ${result.score}, Level ${result.level}`);
        return result;
    }
    async reevaluateApplication(applicationId) {
        await this.riskCache.invalidateResult(applicationId);
        return this.evaluateApplication(applicationId);
    }
    async simulateRisk(params) {
        const config = this.getConfigForCountry(params.country);
        const debtScore = this.debtCalculator.calculate({
            requestedAmount: params.requestedAmount,
            monthlyIncome: params.monthlyIncome,
        }, config);
        const employmentScore = this.employmentCalculator.calculate({
            employmentType: params.employmentType,
            employmentMonths: params.employmentMonths,
            monthlyIncome: params.monthlyIncome,
        }, config);
        const creditScore = 70;
        const amountScore = this.calculateAmountScoreFromParams(params.requestedAmount, params.monthlyIncome, config);
        const docScore = 80;
        const factors = {
            debtToIncome: debtScore,
            creditHistory: creditScore,
            employment: employmentScore,
            requestedAmount: amountScore,
            documentVerification: docScore,
        };
        const weightedScore = debtScore * config.weights.debtToIncome +
            creditScore * config.weights.creditHistory +
            employmentScore * config.weights.employment +
            amountScore * config.weights.requestedAmount +
            docScore * config.weights.documentVerification;
        const riskScore = risk_score_vo_1.RiskScore.create(weightedScore);
        const riskLevel = risk_level_vo_1.RiskLevel.fromScore(riskScore.getValue(), config.thresholds.lowRisk, config.thresholds.mediumRisk);
        return {
            score: riskScore.getValue(),
            level: riskLevel.getValue(),
            factors,
            recommendation: riskLevel.getRecommendation(),
            evaluatedAt: new Date(),
        };
    }
    getConfigForCountry(country) {
        const configs = {
            ES: spain_risk_config_1.SPAIN_RISK_CONFIG,
            MX: mexico_risk_config_1.MEXICO_RISK_CONFIG,
            PT: spain_risk_config_1.SPAIN_RISK_CONFIG,
        };
        return configs[country] || spain_risk_config_1.SPAIN_RISK_CONFIG;
    }
    async calculateDebtScore(application, config) {
        return this.debtCalculator.calculate({
            requestedAmount: parseFloat(application.requestedAmount),
            monthlyIncome: parseFloat(application.monthlyIncome),
            existingDebt: 0,
        }, config);
    }
    async calculateCreditScore(application, config) {
        const creditData = await this.creditCalculator.simulateCreditBureauLookup(application.documentNumber, application.country);
        return this.creditCalculator.calculate(creditData, config);
    }
    calculateEmploymentScore(application, config) {
        return this.employmentCalculator.calculate({
            employmentType: application.employmentType,
            employmentMonths: application.employmentMonths,
            monthlyIncome: parseFloat(application.monthlyIncome),
        }, config);
    }
    calculateAmountScore(application, config) {
        return this.calculateAmountScoreFromParams(parseFloat(application.requestedAmount), parseFloat(application.monthlyIncome), config);
    }
    calculateAmountScoreFromParams(requestedAmount, monthlyIncome, config) {
        const multiplier = requestedAmount / monthlyIncome;
        const maxMultiplier = config.thresholds.maxAmountMultiplier;
        if (multiplier <= maxMultiplier * 0.5) {
            return 100;
        }
        if (multiplier <= maxMultiplier * 0.75) {
            return 80;
        }
        if (multiplier <= maxMultiplier) {
            return 60;
        }
        return Math.max(0, 40 - ((multiplier - maxMultiplier) * 10));
    }
    async calculateDocumentScore(application) {
        return 85;
    }
};
exports.RiskEngineService = RiskEngineService;
exports.RiskEngineService = RiskEngineService = RiskEngineService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(application_typeorm_entity_1.ApplicationTypeOrmEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        debt_calculator_1.DebtCalculator,
        credit_history_calculator_1.CreditHistoryCalculator,
        employment_calculator_1.EmploymentCalculator,
        risk_cache_strategy_1.RiskCacheStrategy,
        event_emitter_1.EventEmitter2])
], RiskEngineService);
//# sourceMappingURL=risk-engine.service.js.map