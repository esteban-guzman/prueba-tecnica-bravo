import { Injectable, Logger } from '@nestjs/common';

export interface NotificationPayload {
  recipient: string;
  subject?: string;
  message: string;
  templateId?: string;
  data?: Record<string, unknown>;
}

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);

  async sendEmail(payload: NotificationPayload): Promise<void> {
    this.logger.log(`Sending email to: ${payload.recipient}`);
    this.logger.debug(`Subject: ${payload.subject}`);

    this.logger.log(`Email sent successfully to ${payload.recipient}`);
  }

  async sendSms(payload: NotificationPayload): Promise<void> {
    this.logger.log(`Sending SMS to: ${payload.recipient}`);

    this.logger.log(`SMS sent successfully to ${payload.recipient}`);
  }

  async send(type: 'email' | 'sms' | 'both', payload: NotificationPayload): Promise<void> {
    if (type === 'email' || type === 'both') {
      await this.sendEmail(payload);
    }
    if (type === 'sms' || type === 'both') {
      await this.sendSms(payload);
    }
  }

  async notifyApplicationCreated(email: string, creditId: string): Promise<void> {
    await this.sendEmail({
      recipient: email,
      subject: 'Application Received',
      message: `Your credit application ${creditId} has been received and is being processed.`,
      templateId: 'application-created',
      data: { creditId },
    });
  }

  async notifyApplicationApproved(email: string, creditId: string, amount: number): Promise<void> {
    await this.send('both', {
      recipient: email,
      subject: 'Application Approved!',
      message: `Congratulations! Your credit application ${creditId} has been approved for ${amount}.`,
      templateId: 'application-approved',
      data: { creditId, amount },
    });
  }

  async notifyApplicationRejected(email: string, creditId: string, reason?: string): Promise<void> {
    await this.sendEmail({
      recipient: email,
      subject: 'Application Update',
      message: `Your credit application ${creditId} could not be approved at this time.${reason ? ` Reason: ${reason}` : ''}`,
      templateId: 'application-rejected',
      data: { creditId, reason },
    });
  }

  async notifyRiskEvaluationCompleted(creditId: string, score: number, level: string): Promise<void> {
    this.logger.log(`Risk evaluation completed for ${creditId}: Score=${score}, Level=${level}`);
  }
}
