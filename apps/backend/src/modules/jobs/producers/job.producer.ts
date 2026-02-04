import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import { AuditLogJob } from '../processors/audit-log.processor';
import { NotificationJob } from '../processors/notification.processor';
import { RiskEvaluationJob } from '../processors/risk-evaluation.processor';

@Injectable()
export class JobProducer {
  private readonly logger = new Logger(JobProducer.name);

  constructor(
    @InjectQueue('audit-log') private readonly auditLogQueue: Queue,
    @InjectQueue('notifications') private readonly notificationsQueue: Queue,
    @InjectQueue('risk-evaluation') private readonly riskEvaluationQueue: Queue,
  ) {}

  async addAuditLog(data: Omit<AuditLogJob, 'timestamp'>): Promise<void> {
    const job: AuditLogJob = {
      ...data,
      timestamp: new Date(),
    };

    await this.auditLogQueue.add('log', job, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 1000,
      },
      removeOnComplete: 100,
      removeOnFail: 50,
    });

    this.logger.debug(`Audit log job added: ${data.action} on ${data.entityType}`);
  }

  async addNotification(data: NotificationJob): Promise<void> {
    await this.notificationsQueue.add('send', data, {
      attempts: 5,
      backoff: {
        type: 'exponential',
        delay: 2000,
      },
      removeOnComplete: 50,
      removeOnFail: 20,
    });

    this.logger.debug(`Notification job added: ${data.type} to ${data.recipient}`);
  }

  async addBatchNotifications(notifications: NotificationJob[]): Promise<void> {
    await this.notificationsQueue.add(
      'batch',
      { notifications },
      {
        attempts: 3,
        backoff: {
          type: 'exponential',
          delay: 5000,
        },
      },
    );

    this.logger.debug(`Batch notification job added: ${notifications.length} items`);
  }

  async addDelayedNotification(data: NotificationJob, delayMs: number): Promise<void> {
    await this.notificationsQueue.add('send', data, {
      delay: delayMs,
      attempts: 3,
    });

    this.logger.debug(`Delayed notification job added: ${data.type} to ${data.recipient} (delay: ${delayMs}ms)`);
  }

  async addRiskEvaluation(creditId: string): Promise<void> {
    const job: RiskEvaluationJob = {
      creditId,
    };

    await this.riskEvaluationQueue.add('evaluate', job, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 2000,
      },
      removeOnComplete: 100,
      removeOnFail: 50,
      timeout: 30000,
    });

    this.logger.debug(`Risk evaluation job added for application: ${creditId}`);
  }

  async getQueueStats(): Promise<{
    auditLog: { waiting: number; active: number; completed: number; failed: number };
    notifications: { waiting: number; active: number; completed: number; failed: number };
    riskEvaluation: { waiting: number; active: number; completed: number; failed: number };
  }> {
    const [auditLogCounts, notificationsCounts, riskEvaluationCounts] = await Promise.all([
      this.auditLogQueue.getJobCounts(),
      this.notificationsQueue.getJobCounts(),
      this.riskEvaluationQueue.getJobCounts(),
    ]);

    return {
      auditLog: auditLogCounts,
      notifications: notificationsCounts,
      riskEvaluation: riskEvaluationCounts,
    };
  }
}
