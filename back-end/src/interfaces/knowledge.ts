export interface KnowledgeChunkMetadata {
  filename: string;
  sourceType: string;
  description?: string;
  uploadedAt: string;
  chunkIndex: number;
  totalChunks: number;
}

export interface KnowledgeBaseRow {
  id?: number;
  content: string;
  metadata: KnowledgeChunkMetadata;
  embedding?: number[];
  similarity?: number;
}

export interface UploadKnowledgeFileResult {
  filename: string;
  chunksStored: number;
}

export interface SearchKnowledgeResult {
  content: string;
  metadata: KnowledgeChunkMetadata;
  similarity: number;
}

export interface UploadKnowledgeRequestBody {
  sourceType?: string;
  description?: string;
}
