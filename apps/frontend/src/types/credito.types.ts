export interface Credit {
  id: string;
  country: string;
  fullName: string;
  email: string;
  phone: string;
  documentType: string;
  documentNumber: string;
  requestedAmount: number;
  currency: string;
  monthlyIncome: number;
  employmentType: string;
  employmentMonths: number;
  status: CreditStatus;
  riskScore?: number;
  riskLevel?: RiskLevel;
  riskFactors?: RiskFactors;
  rejectionReason?: string;
  createdAt: string;
  updatedAt: string;
  processedAt?: string;
}

export type CreditStatus =
  | 'PENDING'
  | 'RISK_EVALUATION'
  | 'ADDITIONAL_REVIEW'
  | 'APPROVED'
  | 'REJECTED'
  | 'CANCELLED'
  | 'DISBURSED';

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export interface RiskFactors {
  debtToIncome: number;
  creditHistory: number;
  employment: number;
  requestedAmount: number;
  documentVerification: number;
}
