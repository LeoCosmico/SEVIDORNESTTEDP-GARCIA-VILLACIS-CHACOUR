import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';

/**
 * Aspecto (Filtro de Excepciones) que captura y estandariza errores HTTP en la API REST.
 */
@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger('AOP-ExceptionFilter');

  /**
   * Captura la excepción y formatea una respuesta JSON limpia.
   * @param exception Excepción HTTP lanzada.
   * @param host Host de argumentos de NestJS.
   * @returns En contextos no HTTP (GraphQL) devuelve la excepción para que
   * el propio motor de GraphQL la incluya en el arreglo `errors`.
   */
  catch(exception: HttpException, host: ArgumentsHost): HttpException | void {
    if (host.getType() !== 'http') return exception;

    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();
    const status = exception.getStatus
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;

    const errorResponse = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      message: exception.getResponse(),
    };

    this.logger.warn(
      `Excepción controlada en ${request.method} ${request.url}`,
    );
    response.status(status).json(errorResponse);
  }
}
