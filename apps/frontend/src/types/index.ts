export interface Application {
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
  status: ApplicationStatus;
  riskScore?: number;
  riskLevel?: RiskLevel;
  riskFactors?: RiskFactors;
  rejectionReason?: string;
  createdAt: string;
  updatedAt: string;
  processedAt?: string;
}

export type ApplicationStatus =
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

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApplicationStats {
  PENDING: number;
  RISK_EVALUATION: number;
  ADDITIONAL_REVIEW: number;
  APPROVED: number;
  REJECTED: number;
  CANCELLED: number;
  DISBURSED: number;
}

export interface User {
  id: string;
  email: string;
  country: string;
  roles: string[];
}

export interface Country {
  code: string;
  name: string;
  currency: string;
  documentTypes: string[];
}
