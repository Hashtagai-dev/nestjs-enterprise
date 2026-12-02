import { ValidationPipe, VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { Logger } from 'nestjs-pino';

import { AppModule } from './app.module.js';
import { AppConfig } from './config/config.schema.js';
import { ProblemDetailsFilter } from './shared/errors/problem-details.filter.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  const config = app.get(AppConfig);

  app.useLogger(app.get(Logger));
  app.use(helmet());
  app.enableCors({ origin: config.corsOrigins, credentials: true });
  app.enableVersioning({ type: VersioningType.URI, defaultVersion: '1' });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
  app.useGlobalFilters(new ProblemDetailsFilter());
  app.enableShutdownHooks(); // close DB pools and queues on SIGTERM

  if (config.env !== 'production') {
    const document = SwaggerModule.createDocument(app, new DocumentBuilder().setTitle('API').addBearerAuth().build());
    SwaggerModule.setup('docs', app, document);
  }

  await app.listen(config.port, '0.0.0.0');
}

void bootstrap();
