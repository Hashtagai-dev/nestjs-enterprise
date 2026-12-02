export abstract class AppError extends Error {
  abstract readonly status: number;
  constructor(
    readonly code: string,
    message: string,
    readonly details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = new.target.name;
  }
}

export class NotFoundError extends AppError {
  readonly status = 404;
}
export class ConflictError extends AppError {
  readonly status = 409;
}
export class ForbiddenError extends AppError {
  readonly status = 403;
}
/** A business rule was broken (e.g. "order already shipped"). */
export class BusinessRuleError extends AppError {
  readonly status = 422;
}
