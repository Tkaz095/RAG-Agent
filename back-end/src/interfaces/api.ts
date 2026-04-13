import type { KnowledgeChunkMetadata, UploadKnowledgeFileResult } from './knowledge.js';

export interface ChatRequestBody {
  message: string;
}

export interface ChatResponseBody {
  answer: string;
  sources: KnowledgeChunkMetadata[];
}

export interface UploadKnowledgeResponseBody {
  success: true;
  message: string;
  processedFiles: number;
  totalChunks: number;
  files: UploadKnowledgeFileResult[];
}

export interface ApiErrorBody {
  success: false;
  message: string;
  details?: unknown;
}
