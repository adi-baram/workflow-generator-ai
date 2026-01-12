import { WorkflowIntent } from '../types';
import { ValidationError } from '../utils/errors';
import { logger } from '../utils/logger';

/**
 * Parse and validate AI response into simplified WorkflowIntent
 * MVP schema: trigger + single HTTP request
 */
export const parseWorkflowIntent = (response: unknown): WorkflowIntent => {
  if (!response || typeof response !== 'object') {
    throw new ValidationError('Invalid AI response: not an object');
  }

  const intent = response as Partial<WorkflowIntent>;

  // Validate name
  if (!intent.name || typeof intent.name !== 'string') {
    throw new ValidationError('Missing or invalid workflow name');
  }

  // Validate description
  if (!intent.description || typeof intent.description !== 'string') {
    throw new ValidationError('Missing or invalid workflow description');
  }

  // Validate trigger
  if (!intent.trigger || typeof intent.trigger !== 'object') {
    throw new ValidationError('Missing or invalid trigger configuration');
  }

  if (!intent.trigger.type || !['manual', 'webhook'].includes(intent.trigger.type)) {
    throw new ValidationError('Trigger type must be "manual" or "webhook"');
  }

  // Validate httpRequest
  if (!intent.httpRequest || typeof intent.httpRequest !== 'object') {
    throw new ValidationError('Missing or invalid httpRequest configuration');
  }

  const validMethods = ['GET', 'POST', 'PUT', 'DELETE'];
  if (!intent.httpRequest.method || !validMethods.includes(intent.httpRequest.method)) {
    throw new ValidationError(`HTTP method must be one of: ${validMethods.join(', ')}`);
  }

  if (intent.httpRequest.url === undefined) {
    throw new ValidationError('HTTP request URL is required');
  }

  logger.info('Workflow intent parsed successfully', {
    name: intent.name,
    trigger: intent.trigger.type,
    method: intent.httpRequest.method,
  });

  return intent as WorkflowIntent;
};
