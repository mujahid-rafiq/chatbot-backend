import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ChatModule } from './chat/chat.module';
import appConfig from './config/app.config';
import databaseConfig from './config/database.config';
import aiConfig from './config/ai.config';

@Module({
  imports: [
    // Load environment variables from .env file globally
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, databaseConfig, aiConfig],
      envFilePath: '.env',
    }),

    // Connect to MongoDB using the URI from configuration
    MongooseModule.forRootAsync({
      useFactory: (config: ConfigService) => ({
        uri: config.get('database.mongodb.uri'),
      }),
      inject: [ConfigService],
    }),

    // Our chat feature module
    ChatModule,
  ],
})
export class AppModule {}
