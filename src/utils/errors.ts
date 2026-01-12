/**
 * Custom error classes for the application
 */

export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number = 500,
    public isOperational: boolean = true
  ) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(message, 400);
    this.name = 'ValidationError';
  }
}

export class AIProcessingError extends AppError {
  constructor(message: string) {
    super(message, 500);
    this.name = 'AIProcessingError';
  }
}

export class CompilationError extends AppError {
  constructor(message: string) {
    super(message, 500);
    this.name = 'CompilationError';
  }
}
