import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';

let app: any;

async function bootstrap() {
  if (!app) {
    app = await NestFactory.create(AppModule);
    app.enableCors({
      origin: true,
      credentials: true,
    });
  }
  return app;
}

export default async function handler(req: any, res: any) {
  const app = await bootstrap();

  // Handle the request through NestJS
  const instance = app.getHttpAdapter().getInstance();

  // Forward the request to NestJS
  return new Promise((resolve, reject) => {
    instance(req, res, (err: any) => {
      if (err) {
        reject(err);
      } else {
        resolve(res);
      }
    });
  });
}
