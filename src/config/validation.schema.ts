import * as Joi from 'joi';

export const validationSchema = Joi.object({
  // Application
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),
  PORT: Joi.number().default(3001),
  LOG_LEVEL: Joi.string()
    .valid('error', 'warn', 'info', 'debug')
    .default('info'),

  // Database
  MONGODB_URI: Joi.string().uri().default('mongodb://localhost:27017/chatbot'),

  // AI Configuration
  AI_PROVIDER: Joi.string().valid('ollama', 'gemini').default('ollama'),

  // Ollama
  OLLAMA_MODEL: Joi.string().default('llama3.2'),
  OLLAMA_BASE_URL: Joi.string().uri().default('http://localhost:11434'),
  OLLAMA_API_KEY: Joi.string().when('AI_PROVIDER', {
    is: 'ollama',
    then: Joi.optional(),
    otherwise: Joi.optional(),
  }),

  // Gemini
  GEMINI_API_KEY: Joi.string().when('AI_PROVIDER', {
    is: 'gemini',
    then: Joi.required(),
    otherwise: Joi.optional(),
  }),
});
