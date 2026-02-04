import { HttpException, HttpStatus, Logger } from '@nestjs/common';
import { Request } from 'express';
import { ErrorDetails, ErrorResponse, ExceptionHttpResponse } from '../interface/error.interface';

export abstract class BaseException extends Error {
  protected readonly logger = new Logger(this.constructor.name);

  protected extractErrorDetails(exception: unknown): ErrorDetails {
    const defaultDetails = {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      message: 'Internal server error',
      error: 'Internal Server Error',
    };

    if (exception instanceof HttpException) {
      return this.handleHttpException(exception);
    }

    if (exception instanceof Error) {
      return {
        ...defaultDetails,
        message: exception.message,
        error: exception.name,
        stack: exception.stack,
      };
    }

    return defaultDetails;
  }

  protected handleHttpException(exception: HttpException): ErrorDetails {
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse();

    if (typeof exceptionResponse === 'string') {
      return {
        status,
        message: exceptionResponse,
        error: exception.name || 'Error',
        stack: exception.stack,
      };
    }

    const responseObj = exceptionResponse as ExceptionHttpResponse;

    return {
      status,
      message: responseObj.message ?? exception.message ?? 'Error',
      error: responseObj.error ?? exception.name ?? 'Error',
      stack: exception.stack,
    };
  }

  protected buildErrorResponse(errorDetails: ErrorDetails, request: Request): ErrorResponse {
    const baseResponse: ErrorResponse = {
      statusCode: errorDetails.status,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      error: errorDetails.error,
      message: errorDetails.message,
    };

    if (process.env.NODE_ENV === 'development' && errorDetails.stack) {
      baseResponse.stack = errorDetails.stack;
    }

    return baseResponse;
  }

  protected logError(errorDetails: ErrorDetails, request: Request, errorResponse: ErrorResponse): void {
    const { status, message, error, stack } = errorDetails;
    const { method, url, ip, headers } = request;

    const requestContext = {
      method,
      url,
      ip,
      userAgent: headers['user-agent'],
    };

    if (status >= HttpStatus.INTERNAL_SERVER_ERROR) {
      this.logger.error(`[500] Internal Server Error - ${error}: ${message}`, {
        ...requestContext,
        statusCode: status,
        errorResponse,
      });

      if (stack) {
        this.logger.error(`Stack trace: ${stack}`);
      }

      return;
    }

    if (status >= HttpStatus.BAD_REQUEST) {
      this.logger.warn(`[${status}] Client Error - ${error}: ${message}`, {
        ...requestContext,
        statusCode: status,
      });

      return;
    }

    this.logger.log(`[${status}] ${error}: ${message}`, {
      ...requestContext,
      statusCode: status,
    });
  }
}
