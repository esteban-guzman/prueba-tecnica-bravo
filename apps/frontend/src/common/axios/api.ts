import apiClient from '.';
import { AxiosError } from 'axios';
import { IApiResponse } from '../interface/response';

export type IRequestMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

export interface IRequestOptions {
  params?: Record<string, unknown>;
  body?: Record<string, unknown>;
  signal?: AbortSignal;
}

export const request = async <T>(
  method: IRequestMethod,
  path: string,
  opts?: IRequestOptions
): Promise<T> => {
  try {
    const { data } = await apiClient.request<IApiResponse<T>>({
      url: path,
      method,
      params: opts?.params,
      data: opts?.body,
      signal: opts?.signal,
    });
    return data?.data;
  } catch (error: unknown) {
    if (error instanceof AxiosError) {
      throw {
        status: error.response?.status || 0,
        message: error.response?.data?.message || error.message,
        response: {
          status: error.response?.status || 0,
          data: error.response?.data || { message: error.message },
        },
      };
    }

    const message = (error as Error)?.message ?? String(error);
    throw { response: { status: 0, data: { message } } };
  }
};
