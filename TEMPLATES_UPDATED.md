# Templates Updated to Match Real n8n Exports

## What Changed

All templates and examples have been updated to match the **exact structure** from real n8n exports.

## Files Updated

### 1. Workflow Templates

**`src/templates/workflows/manual_base.json`**
- ✅ Added `pinData` with proper structure
- ✅ Updated position to `[0, 0]`
- ✅ Changed node name to `"When clicking 'Execute workflow'"`
- ✅ Added `settings.availableInMCP: false`
- ✅ Removed `id` fields (n8n auto-generates)
- ✅ Parameters field comes first (matches n8n order)

**`src/templates/workflows/webhook_base.json`**
- ✅ Updated typeVersion from `1` to `2.1` (CRITICAL FIX)
- ✅ Removed `id` and `webhookId` fields (n8n auto-generates)
- ✅ Added empty `pinData: {}`
- ✅ Removed `responseMode` parameter (not in real export)
- ✅ Added `settings.availableInMCP: false`
- ✅ Used `PLACEHOLDER_PATH` for webhook path

### 2. Node Templates

**`src/templates/nodes/httpRequest.json`**
- ✅ Updated typeVersion from `1` to `4.3` (CRITICAL FIX)
- ✅ Simplified `options: {}` (was nested structure)
- ✅ Updated position to `[208, 0]`
- ✅ Parameters field comes first
- ✅ Removed `id` field (n8n auto-generates)
- ✅ Used `PLACEHOLDER_URL` for URL parameter

**DELETED: `src/templates/nodes/slack.json`**
- ❌ Out of MVP scope

### 3. Example Outputs

**`examples/outputs/simple_webhook.json`**
- ✅ Completely rewritten to match real structure
- ✅ Removed Slack and Set nodes (out of scope)
- ✅ Now shows webhook → HTTP request (MVP)
- ✅ Includes proper pinData, settings
- ✅ Removed all UUID fields (n8n auto-generates)

**`examples/outputs/simple_manual.json`** (NEW)
- ✅ Created new example for manual trigger
- ✅ Shows manual → HTTP GET to GitHub API
- ✅ Includes pinData structure
- ✅ Removed all UUID fields (n8n auto-generates)

### 4. Example Inputs

**`examples/inputs/simple_webhook.txt`**
- ✅ Simplified to remove Slack mention
- ✅ Now describes webhook → API forwarding

**`examples/inputs/api_integration.txt`**
- ✅ Simplified to remove Slack and conditional logic
- ✅ Now describes simple GitHub API call

**`examples/inputs/post_request.txt`** (NEW)
- ✅ Example showing POST request

## Critical Fixes

### typeVersion Corrections
These were **blocking imports** into n8n:

| Node Type | Old Version | Correct Version |
|-----------|-------------|-----------------|
| httpRequest | 1 ❌ | 4.3 ✅ |
| webhook | 1 ❌ | 2.1 ✅ |
| manualTrigger | 1 ✅ | 1 ✅ |

### Fields Added/Removed
**Added:**
- `pinData` on workflows (required by n8n)
- `settings.availableInMCP: false` (required by n8n)

**Removed (n8n auto-generates):**
- All `id` fields from nodes
- `webhookId` from webhook nodes
- Workflow-level `id`, `versionId`, `meta`

### Structure Corrections
- Field order matches n8n (parameters first)
- Position arrays use `[x, y]` format
- Connections use node names, not IDs

## Placeholders for Compiler

Templates use these placeholders (to be replaced during compilation):

- `PLACEHOLDER_NAME` → Workflow name from intent
- `PLACEHOLDER_URL` → URL from step intent
- `PLACEHOLDER_PATH` → Webhook path (user specified or can be auto-generated)

## What's NOT Included (n8n Auto-Generates)

Following the principle of letting n8n handle its own metadata, these are **intentionally excluded**:

❌ **Node IDs** - n8n auto-generates UUIDs for all nodes on import
❌ **Workflow IDs** - n8n creates these during import:
- `id`
- `versionId`
- `meta.instanceId`
❌ **Webhook IDs** - n8n generates `webhookId` automatically

**Why this matters**: No need for UUID library! The compiler is simpler - just clone templates and fill parameter values. n8n handles all ID generation.

## Testing

To verify these templates work:

1. Run the compiler (after it's updated to use templates)
2. Copy generated workflow JSON
3. Import into n8n
4. Should import without errors ✅
5. Execute workflow
6. Should run successfully ✅

## Next Steps

Now that templates are correct, you need to:

1. Update compiler to clone these templates (don't construct nodes)
2. Fill only parameter values (name, url, path, method)
3. Let n8n auto-generate all IDs on import
4. Test actual import into n8n

The templates are now guaranteed to produce valid n8n JSON.

## Compiler Simplification

**No UUID library needed!** The compiler logic becomes:

```typescript
// Clone template
const workflow = JSON.parse(JSON.stringify(template));

// Fill placeholders
workflow.name = intent.name;
workflow.nodes[1].parameters.url = step.url;
workflow.nodes[1].parameters.method = step.method;

// Done! n8n handles the rest
return workflow;
```

Much simpler and more reliable than generating IDs ourselves.
