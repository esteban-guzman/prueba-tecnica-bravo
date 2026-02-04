import { request } from '@/common/axios/api';
import {
  ICountriesGetAllResponse,
  ICountriesValidateParams,
  ICountriesValidateResponse,
  IDocumentValidationResponse,
  ICountriesServiceOptions,
} from '../interface/countries.interfaces';

export const countriesApi = {
  getAll: async (opts?: ICountriesServiceOptions): Promise<ICountriesGetAllResponse[]> => {
    return await request<ICountriesGetAllResponse[]>('GET', '/countries', {
      signal: opts?.signal,
    });
  },

  getDocumentTypes: async (
    countryCode: string,
    opts?: ICountriesServiceOptions
  ): Promise<string[]> => {
    return await request<string[]>('GET', `/countries/${countryCode}/document-types`, {
      signal: opts?.signal,
    });
  },

  validateDocument: async (
    countryCode: string,
    documentNumber: string,
    opts?: ICountriesServiceOptions
  ): Promise<IDocumentValidationResponse> => {
    return await request<IDocumentValidationResponse>('GET', '/countries/validate/document', {
      params: { country: countryCode, document: documentNumber },
      signal: opts?.signal,
    });
  },

  validate: async (
    params: ICountriesValidateParams,
    opts?: ICountriesServiceOptions
  ): Promise<ICountriesValidateResponse> => {
    return await request<ICountriesValidateResponse>('GET', '/countries/validate', {
      params: { ...params },
      signal: opts?.signal,
    });
  },
};
