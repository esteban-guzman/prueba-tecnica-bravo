import { RiskConfig } from './risk-config.interface';

export const MEXICO_RISK_CONFIG: RiskConfig = {
  country: 'MX',

  weights: {
    debtToIncome: 0.3,
    creditHistory: 0.3,
    employment: 0.2,
    requestedAmount: 0.1,
    documentVerification: 0.1,
  },

  thresholds: {
    lowRisk: 680,
    mediumRisk: 520,

    maxDebtToIncome: 0.45,
    optimalDebtToIncome: 0.3,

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
