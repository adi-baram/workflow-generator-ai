# AI Workflow Compiler

An AI-powered agent that converts natural language descriptions into n8n workflow JSON, ready for immediate deployment.

## Overview

This project demonstrates advanced software engineering practices including:
- AI/LLM integration (OpenAI GPT-4)
- RESTful API design with Express
- TypeScript type safety and architecture
- Workflow compilation and validation
- Comprehensive error handling
- Structured logging

Perfect for learning modern development patterns and showcasing in technical interviews.

## Features

- **Natural Language Processing**: Describe your workflow in plain English
- **Intelligent Parsing**: AI extracts intent, identifies triggers, and maps actions to n8n nodes
- **Automatic Compilation**: Generates valid n8n workflow JSON with proper connections
- **Validation**: Multi-layer validation ensures workflow integrity
- **REST API**: Production-ready API with proper error handling
- **Type Safety**: Full TypeScript implementation with comprehensive type definitions
- **Extensible**: Easy to add new node types and workflow patterns

## Architecture

```
┌─────────────┐
│   Client    │
└──────┬──────┘
       │ POST /api/workflow/compile
       │ { description: "..." }
       ▼
┌─────────────────────────────────────┐
│         Express API Server          │
│  ┌──────────────────────────────┐  │
│  │   Request Validation (Zod)   │  │
│  └────────────┬─────────────────┘  │
│               ▼                     │
│  ┌──────────────────────────────┐  │
│  │    Intent Parser (AI/LLM)    │  │
│  │  - OpenAI GPT-4              │  │
│  │  - Structured prompts        │  │
│  │  - JSON response parsing     │  │
│  └────────────┬─────────────────┘  │
│               ▼                     │
│  ┌──────────────────────────────┐  │
│  │   Intent Validation          │  │
│  └────────────┬─────────────────┘  │
│               ▼                     │
│  ┌──────────────────────────────┐  │
│  │   Workflow Compiler          │  │
│  │  - Generate trigger node     │  │
│  │  - Generate action nodes     │  │
│  │  - Wire connections          │  │
│  │  - Validate output           │  │
│  └────────────┬─────────────────┘  │
│               ▼                     │
│  ┌──────────────────────────────┐  │
│  │    n8n Workflow JSON         │  │
│  └──────────────────────────────┘  │
└─────────────────────────────────────┘
```

## Project Structure

```
ai-workflow-compiler/
├── src/
│   ├── api/                  # REST API layer
│   │   ├── server.ts         # Express server
│   │   ├── routes/           # Route handlers
│   │   └── middleware/       # Validation, error handling
│   ├── ai/                   # AI/LLM integration
│   │   ├── client.ts         # OpenAI client wrapper
│   │   ├── prompts.ts        # Prompt engineering
│   │   └── parser.ts         # Response parsing
│   ├── intent/               # Intent processing
│   │   ├── parseIntent.ts    # Natural language → structured intent
│   │   ├── validateIntent.ts # Intent validation
│   │   └── normalizeIntent.ts
│   ├── compiler/             # Workflow compilation
│   │   ├── index.ts          # Main compiler
│   │   ├── nodes/            # Node generators
│   │   ├── connections.ts    # Connection wiring
│   │   └── validator.ts      # Workflow validation
│   ├── types/                # TypeScript definitions
│   ├── templates/            # n8n templates
│   └── utils/                # Logging, errors
├── tests/                    # Test suites
├── examples/                 # Example inputs/outputs
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- OpenAI API key
- Basic understanding of n8n (optional but helpful)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ai-workflow-compiler
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your OpenAI API key:
```
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4-turbo-preview
PORT=3000
NODE_ENV=development
LOG_LEVEL=info
```

### Running the Server

Development mode with auto-reload:
```bash
npm run dev
```

Production build and start:
```bash
npm run build
npm start
```

## API Usage

### Compile Workflow Endpoint

**POST** `/api/workflow/compile`

**Request Body:**
```json
{
  "description": "Create a webhook that receives user data and sends a Slack message",
  "workflowName": "User Onboarding",
  "tags": ["webhook", "slack"]
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "workflow": {
      "name": "User Onboarding",
      "nodes": [...],
      "connections": {...},
      "active": false,
      "settings": {...},
      "tags": ["webhook", "slack"]
    },
    "intent": {
      "name": "User Onboarding",
      "trigger": {...},
      "steps": [...]
    }
  }
}
```

### Health Check

**GET** `/api/workflow/health`

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-11T12:00:00.000Z",
  "service": "ai-workflow-compiler"
}
```

## Example Usage

### Using curl

```bash
curl -X POST http://localhost:3000/api/workflow/compile \
  -H "Content-Type: application/json" \
  -d '{
    "description": "When a webhook receives a POST request, extract the email field and send it to Slack"
  }'
```

### Using JavaScript/TypeScript

```typescript
const response = await fetch('http://localhost:3000/api/workflow/compile', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    description: 'Create a scheduled workflow that runs every hour, fetches data from an API, and logs the results',
    workflowName: 'Hourly Data Sync',
    tags: ['automation', 'api']
  })
});

const { data } = await response.json();
console.log(data.workflow);
```

## Supported Workflow Types

### Trigger Types
- **Manual**: User-initiated workflows
- **Webhook**: HTTP endpoint triggers
- **Schedule**: Cron-based scheduling
- **Email**: Email-based triggers

### Node Types
- **HTTP Request**: Make API calls
- **Slack**: Send messages, manage channels
- **Set**: Transform and set data
- **If**: Conditional logic
- **Code**: Custom JavaScript execution
- **Gmail**: Email operations

## Development

### Running Tests
```bash
npm test
npm run test:watch
```

### Linting
```bash
npm run lint
```

### Code Formatting
```bash
npm run format
```

## Key Learning Points

This project demonstrates:

1. **AI Integration**: Prompt engineering, structured outputs, error handling
2. **API Design**: RESTful principles, middleware, validation
3. **Type Safety**: TypeScript types, interfaces, type guards
4. **Error Handling**: Custom error classes, centralized error handler
5. **Validation**: Multi-layer validation (request, intent, workflow)
6. **Logging**: Structured logging with Winston
7. **Architecture**: Separation of concerns, modular design
8. **Code Quality**: Consistent style, documentation, examples

## Interview Talking Points

When presenting this project:

1. **Problem-Solving**: Explain how you break down natural language into structured workflows
2. **AI Integration**: Discuss prompt engineering strategies and handling AI uncertainty
3. **Type Safety**: Show how TypeScript catches errors at compile time
4. **Scalability**: Discuss how the modular architecture supports adding new node types
5. **Error Handling**: Demonstrate comprehensive error handling at each layer
6. **Testing Strategy**: Explain your approach to testing AI-powered applications
7. **Trade-offs**: Discuss decisions like using GPT-4 vs. fine-tuned models

## Future Enhancements

- Add support for more n8n nodes (Database, Google Sheets, etc.)
- Implement workflow testing and validation
- Add authentication and user management
- Create a web UI for easier interaction
- Support for workflow templates and presets
- Workflow versioning and history
- Export to other automation platforms (Zapier, Make, etc.)

## License

MIT

## Contributing

Contributions welcome! Please open an issue or submit a pull request.

## Acknowledgments

- [n8n](https://n8n.io/) - Workflow automation platform
- [OpenAI](https://openai.com/) - GPT-4 API
- Built with TypeScript, Express, and modern development tools
