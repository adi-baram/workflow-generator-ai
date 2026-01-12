/**
 * Main entry point for programmatic usage
 * For API server, use src/api/server.ts
 */

export { parseIntent } from './intent/parseIntent';
export { validateIntent, validateForCompilation } from './intent/validateIntent';
export { compileWorkflow } from './compiler';
export * from './types';

import { parseIntent } from './intent/parseIntent';
import { validateIntent, validateForCompilation } from './intent/validateIntent';
import { compileWorkflow } from './compiler';
import { WorkflowIntent, N8nWorkflow, CompileResult } from './types';

/**
 * High-level function to convert description to n8n workflow
 * Returns either SUCCESS or NEEDS_INPUT
 */
export async function generateWorkflow(
  description: string,
  workflowName?: string
): Promise<CompileResult> {
  const intent = await parseIntent(description, workflowName);

  const validation = validateIntent(intent);
  if (!validation.valid) {
    throw new Error(`Invalid workflow intent: ${validation.errors.join(', ')}`);
  }

  const questions = validateForCompilation(intent);
  if (questions.length > 0) {
    return {
      status: 'NEEDS_INPUT',
      questions,
      partialIntent: intent,
    };
  }

  const workflow = compileWorkflow(intent);

  return {
    status: 'SUCCESS',
    workflow,
    intent,
  };
}
