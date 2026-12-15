import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { AppModule } from './app.module';
import { LoggingInterceptor } from './common/aspects/logging.interceptor';
import { HttpExceptionFilter } from './common/aspects/http-exception.filter';

/**
 * Punto de entrada de la aplicación. Configura pipes de validación
 * y aspectos globales (LoggingInterceptor y HttpExceptionFilter).
 */
async function bootstrap(): Promise<void> {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Registro global de Programación Orientada a Aspectos (AOP)
  app.useGlobalInterceptors(new LoggingInterceptor());
  app.useGlobalFilters(new HttpExceptionFilter());

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  logger.log(`Servidor científico activo en: http://localhost:${port}`);
  logger.log(
    `GraphQL Playground disponible en: http://localhost:${port}/graphql`,
  );
}
void bootstrap();
