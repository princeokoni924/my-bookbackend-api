import {NestFactory} from '@nestjs/core';
import {AppModule} from './module/app.module';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
async function bootstrap() {
const app = await NestFactory.create(AppModule);
;

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      // forbidNonWhitelisted: true,
      transformOptions:{
enableImplicitConversion:true
      },
      transform: true,
    }),
  );
 app.enableCors({
    origin: process.env.FRONTEND_URL || 'https://book-dashboard-okonize.netlify.app',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  });

app.getHttpAdapter().getInstance().set('trust proxy', 1);
 const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT');
  const host = configService.get<string>('HOST');
await app.listen(port!, host!);
const url = await app.getUrl();
 console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();