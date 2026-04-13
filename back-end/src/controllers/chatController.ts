import type { Request, Response } from 'express';
import type { ChatRequestBody } from '../interfaces/api.js';
import { AppError } from '../middlewares/errorHandler.js';
import { createEmbedding, generateAnswer } from '../services/aiService.js';
import { matchKnowledge } from '../services/vectorService.js';

export const chat = async (req: Request, res: Response): Promise<void> => {
  const body = req.body as ChatRequestBody | undefined;
  const message = body?.message?.trim();

  if (!message) {
    throw new AppError('message is required', 400);
  }

  const embedding = await createEmbedding(message);
  const documents = await matchKnowledge(embedding, 0.3, 5);
  const context = documents.map((doc) => doc.content).join('\n---\n');
  const answer = await generateAnswer(context, message);

  res.json({
    answer,
    sources: documents.map((doc) => doc.metadata),
  });
};
