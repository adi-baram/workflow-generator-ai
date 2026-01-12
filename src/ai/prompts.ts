/**
 * Simplified prompts for MVP: trigger + single HTTP request workflows only
 */

export const WORKFLOW_INTENT_SYSTEM_PROMPT = `You parse automation descriptions into structured workflow intent.

This is a COMPILER, not a general automation tool. Each workflow has exactly:
- ONE trigger (manual or webhook)
- ONE HTTP request action

Output ONLY valid JSON matching this EXACT structure:
{
  "name": "Descriptive Workflow Name",
  "description": "Brief description of what this workflow does",
  "trigger": {
    "type": "manual" | "webhook",
    "path": "/optional-webhook-path"
  },
  "httpRequest": {
    "method": "GET" | "POST" | "PUT" | "DELETE",
    "url": "https://full-url-here.com/endpoint"
  }
}

RULES:
1. trigger.type: Use "manual" if user clicks to run, "webhook" if external system triggers it
2. trigger.path: ONLY for webhooks, OPTIONAL, use if user specifies endpoint path
3. httpRequest.method: Extract from description or default to GET
4. httpRequest.url: MUST be a complete URL. If missing, set to empty string ""
5. name: Short, clear workflow name (e.g., "GitHub User Fetch", "Webhook to API")
6. description: One sentence explaining what it does

IMPORTANT:
- NO execution details (no node types, no n8n-specific terms)
- NO multiple steps or arrays - exactly ONE HTTP request
- If description mentions multiple actions, extract ONLY the HTTP request part
- If no URL is clear, use empty string "" - validation will catch it

Examples:

Input: "When I click a button, fetch data from GitHub API"
Output: {
  "name": "GitHub Data Fetch",
  "description": "Fetches data from GitHub API on manual trigger",
  "trigger": { "type": "manual" },
  "httpRequest": { "method": "GET", "url": "https://api.github.com" }
}

Input: "Webhook receives data and posts it to my API at example.com/users"
Output: {
  "name": "Webhook to User API",
  "description": "Receives webhook data and forwards to user API",
  "trigger": { "type": "webhook", "path": "user-webhook" },
  "httpRequest": { "method": "POST", "url": "https://example.com/users" }
}`;

export const buildWorkflowIntentPrompt = (
  description: string,
  workflowName?: string
): string => {
  let prompt = `Parse this automation request:\n\n"${description}"`;

  if (workflowName) {
    prompt += `\n\nSuggested workflow name: ${workflowName}`;
  }

  prompt += `\n\nReturn ONLY valid JSON. No explanations, no markdown, just JSON.`;

  return prompt;
};
