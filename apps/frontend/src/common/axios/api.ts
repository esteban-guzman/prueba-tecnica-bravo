import apiClient from '.';
import { AxiosError } from 'axios';
import { IApiResponse } from '../interface/response';
import { ApiError } from '../errors/api-error';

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
      throw ApiError.fromAxiosError(error);
    }

    throw ApiError.fromUnknownError(error);
  }
};
