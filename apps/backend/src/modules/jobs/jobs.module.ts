import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { bullRedisConfig } from '../../config/redis.config';
import { AuditLogProcessor } from './processors/audit-log.processor';
import { NotificationProcessor } from './processors/notification.processor';
import { JobProducer } from './producers/job.producer';
import { NotificationsModule } from '../notifications/notifications.module';

@Module({
  imports: [
    BullModule.forRoot({
      redis: bullRedisConfig(),
      defaultJobOptions: {
        removeOnComplete: true,
        removeOnFail: false,
      },
    }),
    BullModule.registerQueue(
      {
        name: 'audit-log',
      },
      {
        name: 'notifications',
      },
    ),
    NotificationsModule,
  ],
  providers: [AuditLogProcessor, NotificationProcessor, JobProducer],
  exports: [JobProducer],
})
export class JobsModule {}
