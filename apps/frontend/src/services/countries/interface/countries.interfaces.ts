export interface ICountriesGetAllResponse {
  code: string;
  name: string;
  currency: string;
  documentTypes: string[];
  minAmount?: number;
  maxAmount?: number;
}

export interface ICountriesValidateParams {
  country: string;
  document: string;
  phone: string;
  amount: number;
}

export interface ICountriesValidateResponse {
  valid: boolean;
  errors?: string[];
}

export interface IDocumentValidationResponse {
  isValid: boolean;
  documentType: string;
  normalizedValue: string;
  errors: string[];
}

export interface ICountriesServiceOptions {
  signal?: AbortSignal;
}
