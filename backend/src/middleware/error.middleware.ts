import { NextFunction, Request, Response } from 'express';
import { AppError } from '../utils/AppError';

export const notFound = (req: Request, _res: Response, next: NextFunction): void => {
  next(new AppError(`Route not found: ${req.originalUrl}`, 404));
};

export const errorHandler = (err: Error | AppError, _req: Request, res: Response, _next: NextFunction): void => {
  const statusCode = err instanceof AppError ? err.statusCode : 400;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Something went wrong'
  });
};
