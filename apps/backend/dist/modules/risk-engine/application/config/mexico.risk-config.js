"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MEXICO_RISK_CONFIG = void 0;
exports.MEXICO_RISK_CONFIG = {
    country: 'MX',
    weights: {
        debtToIncome: 0.30,
        creditHistory: 0.30,
        employment: 0.20,
        requestedAmount: 0.10,
        documentVerification: 0.10,
    },
    thresholds: {
        lowRisk: 680,
        mediumRisk: 520,
        maxDebtToIncome: 0.45,
        optimalDebtToIncome: 0.30,
        minEmploymentMonths: 3,
        optimalEmploymentMonths: 18,
        maxAmountMultiplier: 10,
    },
    employmentScores: {
        EMPLOYED: 100,
        SELF_EMPLOYED: 80,
        CONTRACTOR: 75,
        RETIRED: 75,
        UNEMPLOYED: 15,
    },
};
//# sourceMappingURL=mexico.risk-config.js.map