/**
 * Simplified intent types for MVP workflow compiler
 * Each workflow = trigger + single HTTP request
 */

/**
 * Workflow intent - semantic description of what to do
 * Maps directly to complete workflow templates
 */
export interface WorkflowIntent {
  name: string;
  description: string;
  trigger: TriggerIntent;
  httpRequest: HttpRequestIntent;
}

/**
 * Trigger configuration - manual or webhook only
 */
export interface TriggerIntent {
  type: 'manual' | 'webhook';
  path?: string; // For webhook only - if not provided, will use UUID
}

/**
 * HTTP request configuration
 */
export interface HttpRequestIntent {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  url: string;
}

/**
 * Validation result
 */
export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings?: string[];
}

/**
 * Question for NEEDS_INPUT flow
 */
export interface Question {
  field: string;
  question: string;
  context?: string;
}

/**
 * Compile result - either success or needs more input
 */
export type CompileResult =
  | { status: 'SUCCESS'; workflow: any; intent: WorkflowIntent }
  | { status: 'NEEDS_INPUT'; questions: Question[]; partialIntent?: WorkflowIntent };
