import { Credit, CreditStatus } from '@/types/credito.types';

export interface IUseCreditsFilters {
  country?: string;
  status?: string;
  page?: number;
  limit?: number;
}

export interface IUseCreditParams {
  id?: string;
}

export interface ICreateCreditData {
  country: string;
  fullName: string;
  email: string;
  phone: string;
  documentNumber: string;
  requestedAmount: number;
  monthlyIncome: number;
  employmentType: string;
  employmentMonths: number;
}

export interface IUpdateCreditStatusParams {
  id: string;
  status: string;
  reason?: string;
}

export interface IUpdateStatusContext {
  previousList: any;
  previousItem: any;
}

export interface ICreditsGetAllParams {
  country?: string;
  status?: string;
  page?: number;
  limit?: number;
}

export interface ICreditsGetAllResponse {
  data: Credit[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ICreditCreateData {
  country: string;
  fullName: string;
  email: string;
  phone: string;
  documentNumber: string;
  requestedAmount: number;
  monthlyIncome: number;
  employmentType: string;
  employmentMonths: number;
  timezone?: string;
}

export interface ICreditCreateResponse {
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
  createdAt: string;
  updatedAt: string;
}

export interface ICreditUpdateStatusData {
  status: string;
  reason?: string;
}

export interface ICreditUpdateStatusResponse {
  id: string;
  status: CreditStatus;
  rejectionReason?: string;
  updatedAt: string;
}

export interface ICreditsGetStatusParams {
  country?: string;
}

export interface ICreditsGetStatusResponse {
  [key: string]: number;
}

export interface ICreditServiceOptions {
  signal?: AbortSignal;
}
