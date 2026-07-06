import { NestFactory } from '@nestjs/core';
import { WebsocketModule } from './websocket.module';

async function bootstrap() {
  const app = await NestFactory.create(WebsocketModule);
  await app.listen(process.env.WEBSOCKET_PORT ?? 3001);
  console.log(`Websocket service listening on port ${process.env.WEBSOCKET_PORT ?? 3001}`);
}
bootstrap();
