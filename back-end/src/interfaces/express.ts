import type { Request } from 'express';
import type { ChatRequestBody } from './api.js';
import type { UploadKnowledgeRequestBody } from './knowledge.js';

export type ChatRequest = Request<Record<string, never>, unknown, ChatRequestBody>;

export type UploadKnowledgeRequest = Request<Record<string, never>, unknown, UploadKnowledgeRequestBody> & {
  files?: Express.Multer.File[];
};
