import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ChatModule } from './chat/chat.module';


@Module({
  imports: [
    // Load environment variables from .env file globally
    ConfigModule.forRoot({ isGlobal: true }),

    // Connect to MongoDB using the URI from .env
    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://localhost:27017/chatbot'),

    // Our chat feature module
    ChatModule,
  ],
})
export class AppModule { }
