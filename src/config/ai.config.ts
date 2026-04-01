import { registerAs } from '@nestjs/config';

export default registerAs('ai', () => ({
  provider: process.env.AI_PROVIDER || 'ollama',
  ollama: {
    model: process.env.OLLAMA_MODEL || 'llama3.2',
    baseUrl: process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
    apiKey: process.env.OLLAMA_API_KEY,
  },
  gemini: {
    apiKey: process.env.GEMINI_API_KEY,
  },
}));

export const aiConfigSchema = {
  AI_PROVIDER: {
    type: 'string',
    enum: ['ollama', 'gemini'],
    default: 'ollama',
  },
  OLLAMA_MODEL: {
    type: 'string',
    default: 'llama3.2',
  },
  OLLAMA_BASE_URL: {
    type: 'string',
    default: 'http://localhost:11434',
  },
  OLLAMA_API_KEY: {
    type: 'string',
    optional: true,
  },
  GEMINI_API_KEY: {
    type: 'string',
    optional: true,
  },
};
