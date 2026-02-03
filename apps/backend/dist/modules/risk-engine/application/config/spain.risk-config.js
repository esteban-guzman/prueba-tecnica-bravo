"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SPAIN_RISK_CONFIG = void 0;
exports.SPAIN_RISK_CONFIG = {
    country: 'ES',
    weights: {
        debtToIncome: 0.35,
        creditHistory: 0.25,
        employment: 0.20,
        requestedAmount: 0.10,
        documentVerification: 0.10,
    },
    thresholds: {
        lowRisk: 700,
        mediumRisk: 550,
        maxDebtToIncome: 0.40,
        optimalDebtToIncome: 0.25,
        minEmploymentMonths: 6,
        optimalEmploymentMonths: 24,
        maxAmountMultiplier: 8,
    },
    employmentScores: {
        EMPLOYED: 100,
        SELF_EMPLOYED: 75,
        CONTRACTOR: 70,
        RETIRED: 80,
        UNEMPLOYED: 20,
    },
};
//# sourceMappingURL=spain.risk-config.js.map