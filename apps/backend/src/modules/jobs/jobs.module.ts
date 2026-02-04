import { Module, forwardRef } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { bullRedisConfig } from '../../config/redis.config';
import { AuditLogProcessor } from './processors/audit-log.processor';
import { NotificationProcessor } from './processors/notification.processor';
import { RiskEvaluationProcessor } from './processors/risk-evaluation.processor';
import { JobProducer } from './producers/job.producer';
import { NotificationsModule } from '../notifications/notifications.module';
import { RiskEngineModule } from '../risk-engine/risk-engine.module';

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
      {
        name: 'risk-evaluation',
      },
    ),
    NotificationsModule,
    forwardRef(() => RiskEngineModule),
  ],
  providers: [AuditLogProcessor, NotificationProcessor, RiskEvaluationProcessor, JobProducer],
  exports: [JobProducer],
})
export class JobsModule {}
