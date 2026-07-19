import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { databaseConfig } from './config/database.config';
import { AdminModule } from './modules/admin/admin.module';
import { ClientModule } from './modules/client/client.module';
import { AuthModule } from './modules/auth/auth.module';
import { LoggerMiddleware } from './common/middleware/logger.middleware';
import { ThrottlerModule } from '@nestjs/throttler';

@Module({
  imports: [SequelizeModule.forRoot(databaseConfig), AdminModule, ClientModule, AuthModule,ThrottlerModule.forRoot([
    {ttl:60000,limit:10},
  ])],
  controllers: [],
  providers: [],
})
export class AppModule implements NestModule{
  configure(consumer: MiddlewareConsumer) {
    
    consumer
    .apply(LoggerMiddleware)
    .forRoutes(
      { path: '*', method: RequestMethod.ALL }
    )
    }

}
