import { appConfig } from '../config/env.js';
import { geminiClient } from '../config/geminiConfig.js';

export const createEmbedding = async (text: string): Promise<number[]> => {
  const embeddingModel = geminiClient.getGenerativeModel({
    model: appConfig.gemini.embeddingModel,
  });

  const result = await embeddingModel.embedContent(text);
  return result.embedding.values;
};

export const generateAnswer = async (context: string, question: string): Promise<string> => {
  const chatModel = geminiClient.getGenerativeModel({
    model: appConfig.gemini.chatModel,
  });

  const prompt = [
    'Ban la tro ly ao ban hang. Tra loi ngan gon, chuyen nghiep va dung voi ngu canh.',
    'Neu context khong du, hay noi ro rang ban chua tim thay thong tin phu hop.',
    `Context:\n${context || 'Khong co du lieu context.'}`,
    `Cau hoi: ${question}`,
  ].join('\n\n');

  const result = await chatModel.generateContent(prompt);
  return result.response.text();
};
