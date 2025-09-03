import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS for Vercel
  app.enableCors({
    origin: true,
    credentials: true,
  });

  // Use port from environment or default to 3000
  const port = process.env.PORT || 3000;
  await app.listen(port, '0.0.0.0');
}

// For Vercel serverless
if (process.env.NODE_ENV !== 'production') {
  bootstrap();
}

// Export for Vercel
export default bootstrap;
