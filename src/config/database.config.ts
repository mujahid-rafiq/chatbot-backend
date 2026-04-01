import { registerAs } from '@nestjs/config';

export default registerAs('database', () => ({
  mongodb: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/chatbot',
  },
}));

export const databaseConfigSchema = {
  MONGODB_URI: {
    type: 'string',
    default: 'mongodb://localhost:27017/chatbot',
  },
};
