import { ExceptionFilter, Catch, ArgumentsHost } from '@nestjs/common';
import { Request, Response } from 'express';
import { BaseException } from '../base/base-exceptions';

@Catch()
export class GlobalExceptionFilter extends BaseException implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const errorDetails = this.extractErrorDetails(exception);
    const errorResponse = this.buildErrorResponse(errorDetails, request);

    this.logError(errorDetails, request, errorResponse);

    response.status(errorDetails.status).json(errorResponse);
  }
}
