import type { Request, Response } from 'express';
import type { UploadKnowledgeFileResult } from '../interfaces/knowledge.js';
import { AppError } from '../middlewares/errorHandler.js';
import { createEmbedding } from '../services/aiService.js';
import { extractTextFromFile } from '../services/fileService.js';
import { matchKnowledge, processAndStoreDocument } from '../services/vectorService.js';

export const searchKnowledge = async (req: Request, res: Response): Promise<void> => {
  const query = String(req.body?.query ?? '').trim();
  const limit = Number(req.body?.limit ?? 5);

  if (!query) {
    throw new AppError('query is required', 400);
  }

  const embedding = await createEmbedding(query);
  const documents = await matchKnowledge(embedding, 0.3, Number.isNaN(limit) ? 5 : limit);

  res.json({
    success: true,
    count: documents.length,
    data: documents,
  });
};

export const uploadKnowledge = async (req: Request, res: Response): Promise<void> => {
  const files = (req.files as Express.Multer.File[] | undefined) ?? [];

  if (files.length === 0) {
    throw new AppError('At least one file is required in the files field', 400);
  }

  const sourceType = req.body?.sourceType ?? 'upload';
  const description = req.body?.description;
  const uploadedAt = new Date().toISOString();

  const processedFiles: UploadKnowledgeFileResult[] = [];
  let totalChunks = 0;

  for (const file of files) {
    const text = await extractTextFromFile(file);
    const chunksStored = await processAndStoreDocument(text, {
      filename: file.originalname,
      sourceType,
      description,
      uploadedAt,
    });

    processedFiles.push({
      filename: file.originalname,
      chunksStored,
    });

    totalChunks += chunksStored;
  }

  res.status(201).json({
    success: true,
    message: 'Knowledge files uploaded and vectorized successfully',
    processedFiles: processedFiles.length,
    totalChunks,
    files: processedFiles,
  });
};
