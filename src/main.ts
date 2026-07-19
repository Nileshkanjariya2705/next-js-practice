import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { BadRequestException, ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);


  // globle pip for handle filter incoming request
  app.useGlobalPipes(new ValidationPipe({
    transform:true,
    whitelist:true,
    forbidNonWhitelisted:true,

    exceptionFactory:(error)=>{
      const formattedErrors={}

      error.forEach(e=>{
        formattedErrors[e.property]=Object.values(
          e.constraints||{}
        )
      });
      return new BadRequestException({
        success:false,
        statusCode:400,
        message:"Validation failed",
        errors:formattedErrors,
        timestamps:new Date().toISOString(),
      })
    }
  }))


  // helmet
  app.use(helmet());

   /**
   * Compression
   */
  app.use(compression());

  app.enableCors({
     origin: [
      'http://localhost:3000',
      'http://localhost:5173',
    ],
    Credential:true
  })

   /**
   * Global Interceptor
   */
  app.useGlobalInterceptors(
    new ResponseInterceptor(),
  );


   /**
   * Global Exception Filter
   */
  app.useGlobalFilters(
    new HttpExceptionFilter(),
  );

  /**
   * Cookie Parser
   */
  app.use(cookieParser());


  
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
