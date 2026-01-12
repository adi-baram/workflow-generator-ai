import { validateIntent } from '../../src/intent/validateIntent';
import { WorkflowIntent } from '../../src/types';

describe('validateIntent', () => {
  const validIntent: WorkflowIntent = {
    name: 'Test Workflow',
    description: 'A test workflow',
    trigger: {
      type: 'manual',
      description: 'Manual trigger',
    },
    steps: [
      {
        id: 'step_1',
        action: 'Test Action',
        description: 'A test action',
        nodeType: 'n8n-nodes-base.httpRequest',
        parameters: {},
      },
    ],
    tags: ['test'],
  };

  it('should validate a correct workflow intent', () => {
    const result = validateIntent(validIntent);
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('should fail validation when name is missing', () => {
    const invalidIntent = { ...validIntent, name: '' };
    const result = validateIntent(invalidIntent);
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Workflow name is required');
  });

  it('should fail validation when steps are empty', () => {
    const invalidIntent = { ...validIntent, steps: [] };
    const result = validateIntent(invalidIntent);
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('At least one step is required');
  });

  it('should fail validation with invalid trigger type', () => {
    const invalidIntent = {
      ...validIntent,
      trigger: { ...validIntent.trigger, type: 'invalid' as any },
    };
    const result = validateIntent(invalidIntent);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('Invalid trigger type'))).toBe(true);
  });

  it('should detect duplicate step IDs', () => {
    const invalidIntent = {
      ...validIntent,
      steps: [
        validIntent.steps[0],
        { ...validIntent.steps[0], action: 'Different Action' },
      ],
    };
    const result = validateIntent(invalidIntent);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('Duplicate step ID'))).toBe(true);
  });
});
