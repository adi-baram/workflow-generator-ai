/**
 * Type definitions for n8n workflow structure
 */

export interface N8nWorkflow {
  name: string;
  nodes: N8nNode[];
  connections: N8nConnections;
  active: boolean;
  settings: N8nWorkflowSettings;
  tags?: string[];
}

export interface N8nNode {
  id: string;
  name: string;
  type: string;
  typeVersion: number;
  position: [number, number];
  parameters: Record<string, any>;
  credentials?: Record<string, { id: string; name: string }>;
  webhookId?: string;
  disabled?: boolean;
}

export interface N8nConnections {
  [nodeName: string]: {
    [outputType: string]: Array<Array<{ node: string; type: string; index: number }>>;
  };
}

export interface N8nWorkflowSettings {
  executionOrder?: 'v0' | 'v1';
  saveManualExecutions?: boolean;
  callerPolicy?: string;
  errorWorkflow?: string;
  timezone?: string;
}

export type TriggerType = 'manual' | 'webhook' | 'schedule' | 'email';

export type NodeType =
  | 'n8n-nodes-base.httpRequest'
  | 'n8n-nodes-base.webhook'
  | 'n8n-nodes-base.manualTrigger'
  | 'n8n-nodes-base.slack'
  | 'n8n-nodes-base.gmail'
  | 'n8n-nodes-base.set'
  | 'n8n-nodes-base.if'
  | 'n8n-nodes-base.code'
  | 'n8n-nodes-base.function'
  | string;
