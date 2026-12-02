import { type ArgumentsHost, Catch, type ExceptionFilter, HttpException, Logger } from '@nestjs/common';
import type { Request, Response } from 'express';

import { AppError } from './app-error.js';

/** Every error leaves the API in the same RFC 9457 shape. */
@Catch()
export class ProblemDetailsFilter implements ExceptionFilter {
  private readonly logger = new Logger('Errors');

  catch(error: unknown, host: ArgumentsHost) {
    const http = host.switchToHttp();
    const request = http.getRequest<Request & { id?: string }>();
    const response = http.getResponse<Response>();
    const correlationId = request.id ?? request.headers['x-request-id'];

    let status = 500;
    let body: Record<string, unknown> = { title: 'Internal Server Error', code: 'INTERNAL' };

    if (error instanceof AppError) {
      status = error.status;
      body = { title: error.message, code: error.code, ...(error.details ? { details: error.details } : {}) };
    } else if (error instanceof HttpException) {
      status = error.getStatus();
      const res = error.getResponse();
      body = {
        title: typeof res === 'string' ? res : ((res as { message?: unknown }).message ?? error.message),
        code: status === 400 ? 'VALIDATION_FAILED' : `HTTP_${status}`,
      };
    }

    if (status >= 500) this.logger.error({ err: error, correlationId }, 'Unhandled error');

    response
      .status(status)
      .type('application/problem+json')
      .json({ type: 'about:blank', status, ...body, correlationId });
  }
}
