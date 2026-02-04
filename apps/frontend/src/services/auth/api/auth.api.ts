import { request } from '@/common/axios/api';
import { ISignInResponse, IProfile, IAuthServiceOptions } from '../interface/auth.interfaces';

export const authApi = {
  login: async (email: string, password: string): Promise<ISignInResponse> => {
    return request<ISignInResponse>('POST', '/auth/signin', { body: { email, password } });
  },

  getProfile: async (opts?: IAuthServiceOptions): Promise<IProfile> => {
    return request<IProfile>('GET', '/auth/profile', { signal: opts?.signal });
  },
};
