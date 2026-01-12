import { WorkflowIntent } from '../types';
import { aiClient } from '../ai/client';
import { WORKFLOW_INTENT_SYSTEM_PROMPT, buildWorkflowIntentPrompt } from '../ai/prompts';
import { parseWorkflowIntent } from '../ai/parser';
import { logger } from '../utils/logger';

/**
 * Parse natural language into simplified workflow intent
 * MVP: trigger + single HTTP request only
 */
export const parseIntent = async (
  description: string,
  workflowName?: string
): Promise<WorkflowIntent> => {
  logger.info('Parsing workflow intent from description');

  const userPrompt = buildWorkflowIntentPrompt(description, workflowName);

  const response = await aiClient.parseJSONResponse<unknown>(
    WORKFLOW_INTENT_SYSTEM_PROMPT,
    userPrompt,
    {
      temperature: 0.3,
      maxTokens: 1000, // Reduced since schema is simpler
    }
  );

  const intent = parseWorkflowIntent(response);

  return intent;
};
