import { RiskConfig } from './risk-config.interface';

export const MEXICO_RISK_CONFIG: RiskConfig = {
  country: 'MX',
  
  weights: {
    debtToIncome: 0.30,       // 30%
    creditHistory: 0.30,      // 30% - Credit bureaus are important in MX
    employment: 0.20,         // 20%
    requestedAmount: 0.10,    // 10%
    documentVerification: 0.10, // 10%
  },
  
  thresholds: {
    lowRisk: 680,             // Slightly lower threshold for MX market
    mediumRisk: 520,
    
    maxDebtToIncome: 0.45,    // Allow up to 45% (common in MX)
    optimalDebtToIncome: 0.30,
    
    minEmploymentMonths: 3,    // More flexible (3 months)
    optimalEmploymentMonths: 18,
    
    maxAmountMultiplier: 10,  // Higher loan amounts allowed
  },
  
  employmentScores: {
    EMPLOYED: 100,
    SELF_EMPLOYED: 80,        // Higher than ES (common in MX)
    CONTRACTOR: 75,
    RETIRED: 75,
    UNEMPLOYED: 15,
  },
};
