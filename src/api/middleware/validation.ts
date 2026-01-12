import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { ValidationError } from '../../utils/errors';

export const CompileRequestSchema = z.object({
  description: z.string().min(10, 'Description must be at least 10 characters'),
  workflowName: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

export type CompileRequest = z.infer<typeof CompileRequestSchema>;

export const validateCompileRequest = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    CompileRequestSchema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      const message = error.errors.map((e) => `${e.path.join('.')}: ${e.message}`).join(', ');
      next(new ValidationError(message));
    } else {
      next(error);
    }
  }
};
