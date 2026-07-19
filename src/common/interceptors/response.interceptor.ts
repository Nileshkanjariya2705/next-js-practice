import { CallHandler, ExecutionContext, NestInterceptor } from "@nestjs/common";
import { map, Observable, timestamp } from "rxjs";


export class ResponseInterceptor<T> implements NestInterceptor<T,any>{
    intercept(context: ExecutionContext, next: CallHandler<T>): Observable<any> | Promise<Observable<any>> {
       const response=context.switchToHttp().getResponse();

      return next.handle().pipe(
      map((data: any) => ({
        success: true,
        statusCode: response.statusCode,
        message: data?.message || 'Success',
        data: data?.data ?? data,
        timestamp: new Date().toISOString(),
      })),
    );
    }

}