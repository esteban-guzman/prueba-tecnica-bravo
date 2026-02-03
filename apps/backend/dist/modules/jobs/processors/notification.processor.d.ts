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
export declare class NotificationProcessor {
    private readonly notificationService;
    private readonly logger;
    constructor(notificationService: NotificationService);
    handleSendNotification(job: Job<NotificationJob>): Promise<void>;
    handleBatchNotifications(job: Job<{
        notifications: NotificationJob[];
    }>): Promise<void>;
}
