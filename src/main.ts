import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);

  // Allow requests from the Next.js frontend
  app.enableCors({
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST', 'DELETE'],
  });

  app.useGlobalPipes(new ValidationPipe());

  // ─── Swagger Setup ───────────────────────────────────────────────────────────
  const config = new DocumentBuilder()
    .setTitle('Ollama AI Chatbot API')
    .setDescription(
      'REST API for the full-stack Ollama AI chatbot. ' +
        'Use POST /chat/send to send messages and GET /chat/history/:sessionId to retrieve history.',
    )
    .setVersion('1.0')
    .addTag('chat')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api-docs', app, document, {
    customSiteTitle: 'Ollama Chatbot API Docs',
    swaggerOptions: {
      persistAuthorization: true,
      displayRequestDuration: true,
    },
  });
  // ─────────────────────────────────────────────────────────────────────────────

  const port = configService.get('app.port');
  await app.listen(port);
  console.log(`🚀 Backend running on http://localhost:${port}`);
  console.log(`📖 Swagger API docs at http://localhost:${port}/api-docs`);
}

bootstrap();
