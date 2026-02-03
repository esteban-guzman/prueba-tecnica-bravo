import { Processor, Process } from '@nestjs/bull';
import { Logger } from '@nestjs/common';
import { Job } from 'bull';
import { NotificationService } from '../../notifications/application/services/notification.service';

export interface NotificationJob {
  type: 'email' | 'sms' | 'both';
  recipient: string;
  subject?: string;
  message: string;
  templateId?: string;
  data?: Record<string, any>;
  retryCount?: number;
}

@Processor('notifications')
export class NotificationProcessor {
  private readonly logger = new Logger(NotificationProcessor.name);

  constructor(private readonly notificationService: NotificationService) {}

  @Process('send')
  async handleSendNotification(job: Job<NotificationJob>): Promise<void> {
    const { type, recipient, subject, message, templateId, data } = job.data;

    this.logger.log(`Processing notification job: ${type} to ${recipient}`);

    try {
      await this.notificationService.send(type, {
        recipient,
        subject,
        message,
        templateId,
        data,
      });

      this.logger.log(`Notification sent successfully to ${recipient}`);
    } catch (error) {
      this.logger.error(`Error sending notification: ${error.message}`);
      throw error; // Trigger retry
    }
  }

  @Process('batch')
  async handleBatchNotifications(
    job: Job<{ notifications: NotificationJob[] }>,
  ): Promise<void> {
    const { notifications } = job.data;

    this.logger.log(`Processing batch of ${notifications.length} notifications`);

    const results = await Promise.allSettled(
      notifications.map((notification) =>
        this.notificationService.send(notification.type, notification),
      ),
    );

    const succeeded = results.filter((r) => r.status === 'fulfilled').length;
    const failed = results.filter((r) => r.status === 'rejected').length;

    this.logger.log(`Batch complete: ${succeeded} succeeded, ${failed} failed`);
  }
}
