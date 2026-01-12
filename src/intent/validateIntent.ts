import { WorkflowIntent, ValidationResult, Question } from '../types';
import { logger } from '../utils/logger';

/**
 * Validate workflow intent for MVP structure
 * Returns validation errors if structure is invalid
 */
export const validateIntent = (intent: WorkflowIntent): ValidationResult => {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Validate name
  if (!intent.name || intent.name.trim().length === 0) {
    errors.push('Workflow name is required');
  }

  // Validate description
  if (!intent.description || intent.description.trim().length === 0) {
    errors.push('Workflow description is required');
  }

  // Validate trigger
  if (!intent.trigger) {
    errors.push('Trigger configuration is required');
  } else {
    if (!['manual', 'webhook'].includes(intent.trigger.type)) {
      errors.push(`Invalid trigger type: ${intent.trigger.type}. Must be "manual" or "webhook"`);
    }
  }

  // Validate HTTP request
  if (!intent.httpRequest) {
    errors.push('HTTP request configuration is required');
  } else {
    const validMethods = ['GET', 'POST', 'PUT', 'DELETE'];
    if (!validMethods.includes(intent.httpRequest.method)) {
      errors.push(`Invalid HTTP method: ${intent.httpRequest.method}`);
    }

    if (intent.httpRequest.url !== undefined && typeof intent.httpRequest.url !== 'string') {
      errors.push('HTTP request URL must be a string');
    }
  }

  const result: ValidationResult = {
    valid: errors.length === 0,
    errors,
    warnings,
  };

  if (!result.valid) {
    logger.warn('Intent validation failed', { errors, warnings });
  } else if (warnings.length > 0) {
    logger.info('Intent validation passed with warnings', { warnings });
  } else {
    logger.info('Intent validation passed');
  }

  return result;
};

/**
 * Check if intent has all required data for compilation
 * Returns questions for NEEDS_INPUT flow if data is missing
 */
export const validateForCompilation = (intent: WorkflowIntent): Question[] => {
  const questions: Question[] = [];

  // Check if URL is missing or empty
  if (!intent.httpRequest?.url || intent.httpRequest.url.trim() === '') {
    questions.push({
      field: 'httpRequest.url',
      question: 'What URL should the HTTP request call?',
      context: 'Please provide a complete URL (e.g., https://api.example.com/endpoint)',
    });
  }

  // Validate URL format if provided
  if (intent.httpRequest?.url && intent.httpRequest.url.trim() !== '') {
    try {
      new URL(intent.httpRequest.url);
    } catch (e) {
      questions.push({
        field: 'httpRequest.url',
        question: 'The provided URL appears to be invalid. Please provide a valid complete URL.',
        context: `Current value: "${intent.httpRequest.url}"`,
      });
    }
  }

  return questions;
};
