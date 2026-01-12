import OpenAI from 'openai';
import { logger } from '../utils/logger';
import { AIProcessingError } from '../utils/errors';

export class AIClient {
  private client: OpenAI;
  private model: string;

  constructor() {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error('OPENAI_API_KEY is not set in environment variables');
    }

    this.client = new OpenAI({ apiKey });
    this.model = process.env.OPENAI_MODEL || 'gpt-4-turbo-preview';

    logger.info('AI client initialized', { model: this.model });
  }

  async generateCompletion(
    systemPrompt: string,
    userPrompt: string,
    options?: {
      temperature?: number;
      maxTokens?: number;
      responseFormat?: 'json_object' | 'text';
    }
  ): Promise<string> {
    try {
      const completion = await this.client.chat.completions.create({
        model: this.model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: options?.temperature ?? 0.7,
        max_tokens: options?.maxTokens ?? 2000,
        ...(options?.responseFormat === 'json_object' && {
          response_format: { type: 'json_object' },
        }),
      });

      const content = completion.choices[0]?.message?.content;
      if (!content) {
        throw new AIProcessingError('No content received from AI');
      }

      logger.info('AI completion generated', {
        model: this.model,
        tokens: completion.usage?.total_tokens,
      });

      return content;
    } catch (error) {
      logger.error('AI completion failed', { error });
      throw new AIProcessingError(
        `Failed to generate AI completion: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  }

  async parseJSONResponse<T>(
    systemPrompt: string,
    userPrompt: string,
    options?: { temperature?: number; maxTokens?: number }
  ): Promise<T> {
    const response = await this.generateCompletion(systemPrompt, userPrompt, {
      ...options,
      responseFormat: 'json_object',
    });

    try {
      return JSON.parse(response) as T;
    } catch (error) {
      logger.error('Failed to parse JSON response', { response, error });
      throw new AIProcessingError('Failed to parse AI response as JSON');
    }
  }
}

export const aiClient = new AIClient();
