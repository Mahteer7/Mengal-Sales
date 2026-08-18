import { Response } from 'express';

interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export function sendSuccess<T>(
  res: Response,
  data: T,
  message = 'Success',
  statusCode = 200,
  meta?: PaginationMeta
) {
  return res.status(statusCode).json({ success: true, message, data, ...(meta && { meta }) });
}

export function sendCreated<T>(res: Response, data: T, message = 'Created successfully') {
  return sendSuccess(res, data, message, 201);
}

export function sendError(
  res: Response,
  message = 'Something went wrong',
  statusCode = 500,
  errors?: Record<string, string[]>
) {
  return res.status(statusCode).json({ success: false, message, ...(errors && { errors }) });
}

export function sendNotFound(res: Response, message = 'Resource not found') {
  return sendError(res, message, 404);
}

export function sendUnauthorized(res: Response, message = 'Unauthorized') {
  return sendError(res, message, 401);
}

export function sendForbidden(res: Response, message = 'Forbidden') {
  return sendError(res, message, 403);
}

export function sendValidationError(res: Response, errors: Record<string, string[]>) {
  return sendError(res, 'Validation failed', 422, errors);
}
