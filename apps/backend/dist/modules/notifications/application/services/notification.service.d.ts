export interface NotificationPayload {
    recipient: string;
    subject?: string;
    message: string;
    templateId?: string;
    data?: Record<string, any>;
}
export declare class NotificationService {
    private readonly logger;
    sendEmail(payload: NotificationPayload): Promise<void>;
    sendSms(payload: NotificationPayload): Promise<void>;
    send(type: 'email' | 'sms' | 'both', payload: NotificationPayload): Promise<void>;
    notifyApplicationCreated(email: string, applicationId: string): Promise<void>;
    notifyApplicationApproved(email: string, applicationId: string, amount: number): Promise<void>;
    notifyApplicationRejected(email: string, applicationId: string, reason?: string): Promise<void>;
    notifyRiskEvaluationCompleted(applicationId: string, score: number, level: string): Promise<void>;
}
