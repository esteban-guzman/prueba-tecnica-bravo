export interface ErrorResponse {
  statusCode: number;
  timestamp: string;
  path: string;
  method: string;
  error: string;
  message: string;
  stack?: string;
}

export interface ExceptionHttpResponse {
  message?: string;
  error?: string;
  statusCode?: number;
}

export interface ErrorDetails {
  status: number;
  message: string;
  error: string;
  stack?: string;
}
