export interface SupabaseConfig {
  url: string;
  serviceRoleKey: string;
}

export interface GeminiConfig {
  apiKey: string;
  embeddingModel: 'text-embedding-004';
  chatModel: 'gemini-1.5-flash';
}

export interface AppConfig {
  nodeEnv: string;
  port: number;
  frontendOrigin: string;
  supabase: SupabaseConfig;
  gemini: GeminiConfig;
}
