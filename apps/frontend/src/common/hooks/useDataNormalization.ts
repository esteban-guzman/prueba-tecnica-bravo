import { ICreditsGetAllResponse } from '@/services/credit/interface/credit.interfaces';
import { Credit } from '@/types/credito.types';

export function extractCreditsArray(resp?: ICreditsGetAllResponse | null): Credit[] {
  return resp?.data ?? [];
}

export function normalizeCreditResponse(credit?: Credit | null): Credit | null {
  if (!credit) return null;

  return {
    ...credit,
    requestedAmount: Number(credit.requestedAmount ?? 0),
    monthlyIncome: Number(credit.monthlyIncome ?? 0),
    riskScore: credit.riskScore !== undefined ? Number(credit.riskScore) : undefined,
  };
}

export function normalizeResponse<T>(payload?: T | null): T | null {
  return payload ?? null;
}

export default function useDataNormalization() {
  return {
    extractCreditsArray,
    normalizeCreditResponse,
    normalizeResponse,
  };
}
