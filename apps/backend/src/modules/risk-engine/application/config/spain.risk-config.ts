import { RiskConfig } from './risk-config.interface';

export const SPAIN_RISK_CONFIG: RiskConfig = {
  country: 'ES',

  weights: {
    debtToIncome: 0.35,
    creditHistory: 0.25,
    employment: 0.2,
    requestedAmount: 0.1,
    documentVerification: 0.1,
  },

  thresholds: {
    lowRisk: 700,
    mediumRisk: 550,

    maxDebtToIncome: 0.4,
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
