export interface IRiskSimulateParams {
  country: string;
  requestedAmount: number;
  monthlyIncome: number;
  employmentType: string;
  employmentMonths: number;
}

export interface IRiskSimulateResponse {
  riskScore: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  riskFactors: {
    debtToIncome: number;
    creditHistory: number;
    employment: number;
    requestedAmount: number;
    documentVerification: number;
  };
  recommendation: string;
}

export interface IRiskServiceOptions {
  signal?: AbortSignal;
}
