import { supabaseClient } from '../config/supabaseClient.js';
import type { KnowledgeChunkMetadata, SearchKnowledgeResult } from '../interfaces/knowledge.js';
import { createEmbedding } from './aiService.js';

const CHUNK_SIZE = 1500;

const splitIntoChunks = (text: string, size = CHUNK_SIZE): string[] => {
  const chunks: string[] = [];

  for (let index = 0; index < text.length; index += size) {
    chunks.push(text.slice(index, index + size));
  }

  return chunks;
};

export const processAndStoreDocument = async (
  text: string,
  metadata: Omit<KnowledgeChunkMetadata, 'chunkIndex' | 'totalChunks'>,
): Promise<number> => {
  const chunks = splitIntoChunks(text).filter((chunk) => chunk.trim().length > 0);
  let storedCount = 0;

  for (let index = 0; index < chunks.length; index += 1) {
    const content = chunks[index];
    const embedding = await createEmbedding(content);

    const { error } = await supabaseClient.from('knowledge_base').insert({
      content,
      embedding,
      metadata: {
        ...metadata,
        chunkIndex: index,
        totalChunks: chunks.length,
      },
    });

    if (error) {
      throw new Error(`Failed to insert chunk ${index}: ${error.message}`);
    }

    storedCount += 1;
  }

  return storedCount;
};

export const matchKnowledge = async (
  embedding: number[],
  threshold = 0.3,
  limit = 5,
): Promise<SearchKnowledgeResult[]> => {
  const { data, error } = await supabaseClient.rpc('match_knowledge', {
    query_embedding: embedding,
    match_threshold: threshold,
    match_count: limit,
  });

  if (error) {
    throw new Error(`Failed to match knowledge: ${error.message}`);
  }

  return (data ?? []) as SearchKnowledgeResult[];
};
