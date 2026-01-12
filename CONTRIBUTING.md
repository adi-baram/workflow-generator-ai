# Contributing Guide

Thank you for your interest in contributing to AI Workflow Compiler!

## Development Setup

1. Fork and clone the repository
2. Install dependencies: `npm install`
3. Copy environment variables: `cp .env.example .env`
4. Add your OpenAI API key to `.env`
5. Run tests: `npm test`
6. Start development server: `npm run dev`

## Project Architecture

### Core Modules

1. **AI Layer** (`src/ai/`)
   - `client.ts`: OpenAI API wrapper
   - `prompts.ts`: Prompt templates
   - `parser.ts`: Response parsing and validation

2. **Intent Processing** (`src/intent/`)
   - `parseIntent.ts`: Convert text to structured intent
   - `validateIntent.ts`: Validate intent structure
   - `normalizeIntent.ts`: Clean and standardize intent

3. **Compiler** (`src/compiler/`)
   - `index.ts`: Main compilation orchestrator
   - `nodes/`: Node generation logic
   - `connections.ts`: Wire nodes together
   - `validator.ts`: Validate final workflow

4. **API Layer** (`src/api/`)
   - `server.ts`: Express server setup
   - `routes/`: API endpoints
   - `middleware/`: Validation and error handling

## Adding a New Node Type

1. Update type definitions in `src/types/n8n.types.ts`:
```typescript
export type NodeType =
  | 'n8n-nodes-base.yourNewNode'
  | ...
```

2. Add node generation logic in `src/compiler/nodes/actionNode.ts`:
```typescript
case 'n8n-nodes-base.yourNewNode':
  return {
    ...baseNode,
    parameters: {
      // Your node-specific parameters
    },
  };
```

3. Update AI prompts in `src/ai/prompts.ts` to include the new node type

4. Create a template in `src/templates/nodes/yourNewNode.json`

5. Add tests in `tests/unit/`

## Code Style

- Use TypeScript strict mode
- Follow the existing code structure
- Add JSDoc comments for public APIs
- Keep functions small and focused
- Use meaningful variable names

## Testing

- Write unit tests for new functionality
- Ensure all tests pass: `npm test`
- Aim for high code coverage
- Test edge cases and error conditions

## Pull Request Process

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make your changes
3. Run tests and linting: `npm test && npm run lint`
4. Commit with clear messages
5. Push and create a pull request
6. Describe your changes and motivation

## Interview Preparation

If you're using this project for interview preparation:

1. **Understand the Architecture**: Be able to explain each layer
2. **Know the Trade-offs**: Why GPT-4? Why Express? Why this structure?
3. **Extend It**: Add a new feature to demonstrate your skills
4. **Explain Decisions**: Be ready to discuss technical choices
5. **Demo It**: Have examples ready to show how it works

## Common Tasks

### Add logging
```typescript
import { logger } from '../utils/logger';
logger.info('Message', { context: 'data' });
```

### Add error handling
```typescript
import { ValidationError } from '../utils/errors';
throw new ValidationError('Descriptive message');
```

### Add validation
```typescript
import { z } from 'zod';
const schema = z.object({ ... });
schema.parse(data);
```

## Questions?

Open an issue for questions or suggestions!
