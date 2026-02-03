import { RiskConfig } from './risk-config.interface';

export const SPAIN_RISK_CONFIG: RiskConfig = {
  country: 'ES',
  
  weights: {
    debtToIncome: 0.35,       // 35% - Most important factor
    creditHistory: 0.25,      // 25%
    employment: 0.20,         // 20%
    requestedAmount: 0.10,    // 10%
    documentVerification: 0.10, // 10%
  },
  
  thresholds: {
    lowRisk: 700,             // Score >= 700 is LOW risk
    mediumRisk: 550,          // Score >= 550 is MEDIUM risk
    
    maxDebtToIncome: 0.40,    // Max 40% of income for debt
    optimalDebtToIncome: 0.25, // Optimal: 25% or less
    
    minEmploymentMonths: 6,    // Minimum 6 months employed
    optimalEmploymentMonths: 24, // Optimal: 2+ years
    
    maxAmountMultiplier: 8,   // Max loan: 8x monthly income
  },
  
  employmentScores: {
    EMPLOYED: 100,            // Full-time employee - best score
    SELF_EMPLOYED: 75,        // Self-employed - good but variable income
    CONTRACTOR: 70,           // Contractor - less stable
    RETIRED: 80,              // Retired - stable pension
    UNEMPLOYED: 20,           // Unemployed - very risky
  },
};
