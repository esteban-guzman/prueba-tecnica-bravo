import { Job } from 'bull';
export interface AuditLogJob {
    action: string;
    entityType: string;
    entityId: string;
    userId?: string;
    changes?: Record<string, {
        old: any;
        new: any;
    }>;
    metadata?: Record<string, any>;
    timestamp: Date;
}
export declare class AuditLogProcessor {
    private readonly logger;
    handleAuditLog(job: Job<AuditLogJob>): Promise<void>;
}
