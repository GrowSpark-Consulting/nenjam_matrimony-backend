import { Module } from '@nestjs/common';
import { AppConfigModule } from '@app/config';
import { PrismaModule } from '@app/database';
import { RedisModule } from '@app/cache';

@Module({
  imports: [AppConfigModule, PrismaModule, RedisModule],
})
export class SchedulerModule {}
