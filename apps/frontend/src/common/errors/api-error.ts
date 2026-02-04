import { AxiosError } from 'axios';

export interface ApiErrorResponse {
  message?: string;
  error?: string;
  errors?: string[];
  statusCode?: number;
}

export interface ApiErrorData {
  status: number;
  message: string;
  response?: {
    status: number;
    data: ApiErrorResponse;
  };
}

export class ApiError extends Error {
  public readonly status: number;
  public readonly response?: ApiErrorResponse;
  public readonly originalError?: unknown;

  constructor(
    message: string,
    status: number = 500,
    response?: ApiErrorResponse,
    originalError?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.response = response;
    this.originalError = originalError;

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ApiError);
    }
  }

  static fromAxiosError(error: AxiosError<ApiErrorResponse>): ApiError {
    const status = error.response?.status || 0;
    const responseData = error.response?.data;
    const message =
      responseData?.message ||
      responseData?.error ||
      error.message ||
      'Error desconocido en la petición';

    return new ApiError(message, status, responseData, error);
  }

  static fromUnknownError(error: unknown): ApiError {
    if (error instanceof ApiError) {
      return error;
    }

    if (error instanceof AxiosError) {
      return ApiError.fromAxiosError(error);
    }

    const message = error instanceof Error ? error.message : String(error);
    return new ApiError(message, 500, undefined, error);
  }

  isStatus(status: number): boolean {
    return this.status === status;
  }

  isStatusRange(min: number, max: number): boolean {
    return this.status >= min && this.status <= max;
  }
}
