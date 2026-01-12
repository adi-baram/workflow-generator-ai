import { v4 as uuidv4 } from 'uuid';
import { WorkflowIntent, N8nWorkflow } from '../types';
import manualTemplate from '../templates/workflows/manual_base.json';
import webhookTemplate from '../templates/workflows/webhook_base.json';
import { logger } from '../utils/logger';

/**
 * Ultra-simple compiler: Clone template + replace placeholders
 * Templates already contain complete workflow structure
 */
export const compileWorkflow = (intent: WorkflowIntent): N8nWorkflow => {
  logger.info('Compiling workflow', { name: intent.name, trigger: intent.trigger.type });

  // 1. Select and clone the appropriate complete template
  const template = intent.trigger.type === 'manual' ? manualTemplate : webhookTemplate;
  const workflow = JSON.parse(JSON.stringify(template));

  // 2. Replace workflow-level placeholders
  workflow.name = intent.name;

  // 3. Generate IDs for all PLACEHOLDER_NODE_ID occurrences
  const nodeId1 = uuidv4();
  const nodeId2 = uuidv4();
  const instanceId = uuidv4();

  // Replace node IDs (both nodes)
  workflow.nodes[0].id = nodeId1;
  workflow.nodes[1].id = nodeId2;

  // Replace instance ID
  workflow.meta.instanceId = instanceId;

  // 4. Replace HTTP request parameters
  workflow.nodes[1].parameters.method = intent.httpRequest.method;
  workflow.nodes[1].parameters.url = intent.httpRequest.url;

  // 5. Webhook-specific: replace path and webhookId
  if (intent.trigger.type === 'webhook') {
    const webhookId = uuidv4();
    workflow.nodes[0].webhookId = webhookId;
    workflow.nodes[0].parameters.path = intent.trigger.path || webhookId;
  }

  logger.info('Workflow compiled successfully', {
    name: workflow.name,
    trigger: intent.trigger.type,
    method: intent.httpRequest.method,
    url: intent.httpRequest.url,
  });

  return workflow as N8nWorkflow;
};
