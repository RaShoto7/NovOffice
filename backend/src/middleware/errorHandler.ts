import { Request, Response, NextFunction } from 'express'
import { logger } from '../config/logger.js'

/**
 * Custom Error Class
 */
export class AppError extends Error {
  statusCode: number
  isOperational: boolean

  constructor(message: string, statusCode: number) {
    super(message)
    this.statusCode = statusCode
    this.isOperational = true

    Error.captureStackTrace(this, this.constructor)
  }
}

/**
 * Global Error Handler Middleware
 */
export const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Default to 500 server error
  let statusCode = 500
  let message = 'Internal Server Error'

  // Check if it's our custom AppError
  if (err instanceof AppError) {
    statusCode = err.statusCode
    message = err.message
  }

  // Log error
  logger.error({
    statusCode,
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
  })

  // Send error response
  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  })
}
