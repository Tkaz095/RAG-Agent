import dotenv from 'dotenv';
import type { AppConfig } from '../interfaces/config.js';

dotenv.config();

const required = (value: string | undefined, key: string): string => {
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
};

export const appConfig: AppConfig = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 5000),
  frontendOrigin: process.env.FRONTEND_ORIGIN ?? 'http://localhost:5173',
  supabase: {
    url: required(process.env.SUPABASE_URL, 'SUPABASE_URL'),
    serviceRoleKey: required(process.env.SUPABASE_SERVICE_ROLE_KEY, 'SUPABASE_SERVICE_ROLE_KEY'),
  },
  gemini: {
    apiKey: required(process.env.GEMINI_API_KEY, 'GEMINI_API_KEY'),
    embeddingModel: 'text-embedding-004',
    chatModel: 'gemini-1.5-flash',
  },
};
