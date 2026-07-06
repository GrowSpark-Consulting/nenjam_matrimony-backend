import { Module } from '@nestjs/common';
import { AppConfigModule } from '@app/config';
import { PrismaModule } from '@app/database';

@Module({
  imports: [AppConfigModule, PrismaModule],
})
export class SchedulerModule {}
