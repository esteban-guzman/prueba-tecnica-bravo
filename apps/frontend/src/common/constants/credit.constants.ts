import { CreditStatus } from '@/types/credito.types';

export interface Country {
  value: string;
  label: string;
  flag: string;
  currency: string;
}

export interface EmploymentType {
  value: string;
  label: string;
}

export interface CreditStatusOption {
  value: CreditStatus | '';
  label: string;
}

export const COUNTRIES: Country[] = [
  { value: 'ES', label: 'Spain', flag: '🇪🇸', currency: 'EUR' },
  { value: 'MX', label: 'Mexico', flag: '🇲🇽', currency: 'MXN' },
  { value: 'PT', label: 'Portugal', flag: '🇵🇹', currency: 'EUR' },
];

export const EMPLOYMENT_TYPES: EmploymentType[] = [
  { value: 'EMPLOYED', label: 'Employed' },
  { value: 'SELF_EMPLOYED', label: 'Self-Employed' },
  { value: 'CONTRACTOR', label: 'Contractor' },
  { value: 'RETIRED', label: 'Retired' },
  { value: 'UNEMPLOYED', label: 'Unemployed' },
];

export const CREDIT_STATUSES: CreditStatusOption[] = [
  { value: '', label: 'All Statuses' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'RISK_EVALUATION', label: 'Risk Evaluation' },
  { value: 'ADDITIONAL_REVIEW', label: 'Additional Review' },
  { value: 'APPROVED', label: 'Approved' },
  { value: 'REJECTED', label: 'Rejected' },
  { value: 'CANCELLED', label: 'Cancelled' },
  { value: 'DISBURSED', label: 'Disbursed' },
];

export const getCountryName = (code: string): string => {
  const country = COUNTRIES.find((c) => c.value === code);
  return country?.label || code;
};

export const getCountryCurrency = (code: string): string => {
  const country = COUNTRIES.find((c) => c.value === code);
  return country?.currency || 'EUR';
};

export const getCountryFlag = (code: string): string => {
  const country = COUNTRIES.find((c) => c.value === code);
  return country?.flag || '';
};

export const getEmploymentTypeLabel = (value: string): string => {
  const type = EMPLOYMENT_TYPES.find((t) => t.value === value);
  return type?.label || value;
};

export const getCreditStatusLabel = (value: CreditStatus | ''): string => {
  const status = CREDIT_STATUSES.find((s) => s.value === value);
  return status?.label || value;
};
