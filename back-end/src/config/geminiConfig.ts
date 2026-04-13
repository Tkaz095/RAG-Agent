import { GoogleGenerativeAI } from '@google/generative-ai';
import { appConfig } from './env.js';

export const geminiClient = new GoogleGenerativeAI(appConfig.gemini.apiKey);
