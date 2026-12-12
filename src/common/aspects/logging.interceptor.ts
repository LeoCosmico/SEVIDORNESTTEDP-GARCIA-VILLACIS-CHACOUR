import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { Observable, tap } from 'rxjs';

/**
 * Aspecto (Interceptor) encargado de auditar cada petición entrante,
 * medir su tiempo de ejecución y registrar el resultado en los logs del servidor.
 */
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('AOP-AuditLogger');

  /**
   * Intercepta la ejecución de controladores REST y resolvers GraphQL.
   * @param context Contexto de ejecución actual.
   * @param next Manejador del flujo siguiente.
   * @returns Observable con la respuesta procesada.
   */
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const startTime = Date.now();
    const contextType = context.getType<string>();

    let operationInfo = '';
    if (contextType === 'http') {
      const req = context.switchToHttp().getRequest();
      operationInfo = `[REST] ${req.method} ${req.url}`;
    } else if (contextType === 'graphql') {
      const gqlCtx = GqlExecutionContext.create(context);
      const info = gqlCtx.getInfo();
      operationInfo = `[GraphQL] ${info.parentType.name}.${info.fieldName}`;
    }

    this.logger.log(`Iniciando ejecución -> ${operationInfo}`);

    return next.handle().pipe(
      tap({
        next: () => {
          const duration = Date.now() - startTime;
          this.logger.log(`Completado -> ${operationInfo} (${duration}ms)`);
        },
        error: (err) => {
          const duration = Date.now() - startTime;
          this.logger.error(
            `Fallo en -> ${operationInfo} (${duration}ms) | Motivo: ${err.message}`,
          );
        },
      }),
    );
  }
}
