import { Queue } from 'bull';
import { AuditLogJob } from '../processors/audit-log.processor';
import { NotificationJob } from '../processors/notification.processor';
export declare class JobProducer {
    private readonly auditLogQueue;
    private readonly notificationsQueue;
    private readonly logger;
    constructor(auditLogQueue: Queue, notificationsQueue: Queue);
    addAuditLog(data: Omit<AuditLogJob, 'timestamp'>): Promise<void>;
    addNotification(data: NotificationJob): Promise<void>;
    addBatchNotifications(notifications: NotificationJob[]): Promise<void>;
    addDelayedNotification(data: NotificationJob, delayMs: number): Promise<void>;
    getQueueStats(): Promise<{
        auditLog: {
            waiting: number;
            active: number;
            completed: number;
            failed: number;
        };
        notifications: {
            waiting: number;
            active: number;
            completed: number;
            failed: number;
        };
    }>;
}
