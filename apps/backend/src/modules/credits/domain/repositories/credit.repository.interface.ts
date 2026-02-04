import { Credit } from '../entities/credit.entity';

export interface FilterCreditsParams {
  country?: string;
  status?: string;
  fromDate?: Date;
  toDate?: Date;
  page?: number;
  limit?: number;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ICreditRepository {
  save(credit: Credit): Promise<void>;
  findById(id: string): Promise<Credit | null>;
  findByDocumentNumber(documentNumber: string, country: string): Promise<Credit | null>;
  findByEmail(email: string): Promise<Credit | null>;
  findByPhone(phone: string): Promise<Credit | null>;
  findAll(filters: FilterCreditsParams): Promise<PaginatedResult<Credit>>;
  delete(id: string): Promise<void>;
  countByStatus(country?: string): Promise<Record<string, number>>;
}

export const CREDIT_REPOSITORY = Symbol('ICreditRepository');
