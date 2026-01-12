import { Router, Request, Response, NextFunction } from 'express';
import { validateCompileRequest } from '../middleware/validation';
import { parseIntent } from '../../intent/parseIntent';
import { validateIntent, validateForCompilation } from '../../intent/validateIntent';
import { compileWorkflow } from '../../compiler';
import { logger } from '../../utils/logger';

const router = Router();

router.post(
  '/compile',
  validateCompileRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { description, workflowName } = req.body;

      logger.info('Received workflow compilation request', {
        descriptionLength: description.length,
        workflowName,
      });

      // Step 1: Parse natural language into intent
      const intent = await parseIntent(description, workflowName);
      logger.info('Intent parsed successfully', { intentName: intent.name });

      // Step 2: Validate intent structure
      const validation = validateIntent(intent);
      if (!validation.valid) {
        logger.warn('Intent validation failed', { errors: validation.errors });
        return res.status(400).json({
          status: 'error',
          message: 'Invalid workflow intent',
          errors: validation.errors,
        });
      }

      // Step 3: Check for missing required data (NEEDS_INPUT flow)
      const questions = validateForCompilation(intent);
      if (questions.length > 0) {
        logger.info('Missing required data, returning NEEDS_INPUT', { questionCount: questions.length });
        return res.status(200).json({
          status: 'NEEDS_INPUT',
          questions,
          partialIntent: intent,
        });
      }

      // Step 4: Compile to n8n workflow
      const workflow = compileWorkflow(intent);
      logger.info('Workflow compiled successfully', { workflowName: workflow.name });

      return res.status(200).json({
        status: 'SUCCESS',
        data: {
          workflow,
          intent,
        },
      });
    } catch (error) {
      next(error);
    }
  }
);

router.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'ai-workflow-compiler',
  });
});

export default router;
