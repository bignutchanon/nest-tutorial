import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // ตัด field แปลกปลอมทิ้ง
      forbidNonWhitelisted: true, // ถ้ามี field แปลกปลอม ให้ 400
      transform: true, // แปลงชนิดตาม DTO
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
