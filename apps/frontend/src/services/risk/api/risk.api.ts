import { request } from '@/common/axios/api';
import {
  IRiskSimulateParams,
  IRiskSimulateResponse,
  IRiskServiceOptions,
} from '../interface/risk.interfaces';

export const riskApi = {
  simulate: async (
    params: IRiskSimulateParams,
    opts?: IRiskServiceOptions
  ): Promise<IRiskSimulateResponse> => {
    return await request<IRiskSimulateResponse>('POST', '/risk-engine/simulate', {
      body: { ...params },
      signal: opts?.signal,
    });
  },
};
