import { Credit } from '@/types/credito.types';
import {
  ICreditsGetAllParams,
  ICreditsGetAllResponse,
  ICreditCreateData,
  ICreditCreateResponse,
  ICreditUpdateStatusData,
  ICreditUpdateStatusResponse,
  ICreditsGetStatusResponse,
  ICreditServiceOptions,
} from '../interface/credit.interfaces';
import { request } from '@/common/axios/api';

export const creditApi = {
  getAll: async (
    params?: ICreditsGetAllParams,
    opts?: ICreditServiceOptions
  ): Promise<ICreditsGetAllResponse> => {
    return await request<ICreditsGetAllResponse>('GET', '/credits', {
      params: { ...params },
      signal: opts?.signal,
    });
  },

  getById: async (id: string, opts?: ICreditServiceOptions): Promise<Credit> => {
    return await request<Credit>('GET', `/credits/${id}`, { signal: opts?.signal });
  },

  create: async (
    data: ICreditCreateData,
    opts?: ICreditServiceOptions
  ): Promise<ICreditCreateResponse> => {
    return await request<ICreditCreateResponse>('POST', '/credits', {
      body: { ...data },
      signal: opts?.signal,
    });
  },

  updateStatus: async (
    id: string,
    data: ICreditUpdateStatusData,
    opts?: ICreditServiceOptions
  ): Promise<ICreditUpdateStatusResponse> => {
    return await request<ICreditUpdateStatusResponse>('PATCH', `/credits/${id}/status`, {
      body: { ...data },
      signal: opts?.signal,
    });
  },

  getStatus: async (
    country?: string,
    opts?: ICreditServiceOptions
  ): Promise<ICreditsGetStatusResponse> => {
    return await request<ICreditsGetStatusResponse>('GET', '/credits/status', {
      params: country ? { country } : {},
      signal: opts?.signal,
    });
  },

  checkEmailExists: async (
    email: string,
    opts?: ICreditServiceOptions
  ): Promise<{ exists: boolean }> => {
    return await request<{ exists: boolean }>('GET', '/credits/check/email', {
      params: { email },
      signal: opts?.signal,
    });
  },

  checkPhoneExists: async (
    phone: string,
    opts?: ICreditServiceOptions
  ): Promise<{ exists: boolean }> => {
    return await request<{ exists: boolean }>('GET', '/credits/check/phone', {
      params: { phone },
      signal: opts?.signal,
    });
  },

  checkDocumentExists: async (
    documentNumber: string,
    country: string,
    opts?: ICreditServiceOptions
  ): Promise<{ exists: boolean }> => {
    return await request<{ exists: boolean }>('GET', '/credits/check/document', {
      params: { documentNumber, country },
      signal: opts?.signal,
    });
  },
};
