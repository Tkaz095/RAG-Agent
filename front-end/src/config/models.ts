export const MODEL_OPTIONS = [
  {
    id: 'llama-3.3-70b-versatile',
    name: 'Llama 3.3 70B',
    description: 'Versatile large open model',
    apiName: 'llama-3.3-70b-versatile'
  },
  {
    id: 'gpt-4o-mini',
    name: 'GPT-4o Mini',
    description: 'Fast lightweight GPT model',
    apiName: 'gpt-4o-mini'
  },
  {
    id: 'llama-3',
    name: 'Llama 3',
    description: 'General purpose model',
    apiName: 'llama-3'
  },
  {
    id: 'gemini-2.5-flash',
    name: 'Gemini 2.5 Flash',
    description: 'Fast multimodal model',
    apiName: 'gemini-2.5-flash'
  },
  {
    id: 'gemini-2.5-flash-lite',
    name: 'Gemini 2.5 Flash Lite',
    description: 'Cost-optimized flash model',
    apiName: 'gemini-2.5-flash-lite'
  },
  {
    id: 'gemini-2.5-pro',
    name: 'Gemini 2.5 Pro',
    description: 'High-accuracy reasoning model',
    apiName: 'gemini-2.5-pro'
  },
  {
    id: 'gemini-2-flash',
    name: 'Gemini 2 Flash',
    description: 'Stable flash model',
    apiName: 'gemini-2-flash'
  },
  {
    id: 'gemini-2-flash-lite',
    name: 'Gemini 2 Flash Lite',
    description: 'Lightweight flash model',
    apiName: 'gemini-2-flash-lite'
  },
  {
    id: 'gemini-3-flash',
    name: 'Gemini 3 Flash',
    description: 'Newer generation flash model',
    apiName: 'gemini-3-flash'
  },
  {
    id: 'gemini-3.1-flash-lite',
    name: 'Gemini 3.1 Flash Lite',
    description: 'Low latency flash model',
    apiName: 'gemini-3.1-flash-lite'
  },
  {
    id: 'gemini-3.1-pro',
    name: 'Gemini 3.1 Pro',
    description: 'Premium reasoning model',
    apiName: 'gemini-3.1-pro'
  },
  {
    id: 'gemma-3-12b',
    name: 'Gemma 3 12B',
    description: 'Open model for cost control',
    apiName: 'gemma3'
  },
  {
    id: 'gemma-3-27b',
    name: 'Gemma 3 27B',
    description: 'Larger open model',
    apiName: 'gemma-3-27b'
  }
] as const;

export type AIModel = typeof MODEL_OPTIONS[number]['id'];

export const MODEL_LABELS: Record<AIModel, string> = MODEL_OPTIONS.reduce((acc, model) => {
  acc[model.id] = model.name;
  return acc;
}, {} as Record<AIModel, string>);

export const MODEL_API_NAMES: Record<AIModel, string> = MODEL_OPTIONS.reduce((acc, model) => {
  acc[model.id] = model.apiName;
  return acc;
}, {} as Record<AIModel, string>);

export const MODEL_LIMITS: Record<AIModel, number> = {
  'llama-3.3-70b-versatile': 200000,
  'gpt-4o-mini': 128000,
  'llama-3': 100000,
  'gemini-2.5-flash': 200000,
  'gemini-2.5-flash-lite': 200000,
  'gemini-2.5-pro': 200000,
  'gemini-2-flash': 200000,
  'gemini-2-flash-lite': 200000,
  'gemini-3-flash': 200000,
  'gemini-3.1-flash-lite': 200000,
  'gemini-3.1-pro': 200000,
  'gemma-3-12b': 200000,
  'gemma-3-27b': 200000
};

export const MODEL_COLORS: Record<AIModel, string> = {
  'llama-3.3-70b-versatile': 'bg-sonnet',
  'gpt-4o-mini': 'bg-opus',
  'llama-3': 'bg-haiku',
  'gemini-2.5-flash': 'bg-opus',
  'gemini-2.5-flash-lite': 'bg-opus',
  'gemini-2.5-pro': 'bg-opus',
  'gemini-2-flash': 'bg-sonnet',
  'gemini-2-flash-lite': 'bg-sonnet',
  'gemini-3-flash': 'bg-sonnet',
  'gemini-3.1-flash-lite': 'bg-sonnet',
  'gemini-3.1-pro': 'bg-sonnet',
  'gemma-3-12b': 'bg-haiku',
  'gemma-3-27b': 'bg-haiku'
};

export const MODEL_PRICING: Record<AIModel, { input: number; output: number }> = {
  'llama-3.3-70b-versatile': { input: 0.50, output: 1.50 },
  'gpt-4o-mini': { input: 0.15, output: 0.60 },
  'llama-3': { input: 0.20, output: 0.60 },
  'gemini-2.5-flash': { input: 0.35, output: 1.05 },
  'gemini-2.5-flash-lite': { input: 0.30, output: 0.90 },
  'gemini-2.5-pro': { input: 0.60, output: 2.10 },
  'gemini-2-flash': { input: 0.30, output: 0.90 },
  'gemini-2-flash-lite': { input: 0.25, output: 0.75 },
  'gemini-3-flash': { input: 0.40, output: 1.20 },
  'gemini-3.1-flash-lite': { input: 0.28, output: 0.80 },
  'gemini-3.1-pro': { input: 0.70, output: 2.50 },
  'gemma-3-12b': { input: 0.20, output: 0.60 },
  'gemma-3-27b': { input: 0.24, output: 0.70 }
};
