import { Processor, Process } from '@nestjs/bull';
import { Logger } from '@nestjs/common';
import { Job } from 'bull';

export interface AuditLogJob {
  action: string;
  entityType: string;
  entityId: string;
  userId?: string;
  changes?: Record<string, { old: any; new: any }>;
  metadata?: Record<string, any>;
  timestamp: Date;
}

@Processor('audit-log')
export class AuditLogProcessor {
  private readonly logger = new Logger(AuditLogProcessor.name);

  @Process('log')
  async handleAuditLog(job: Job<AuditLogJob>): Promise<void> {
    const { action, entityType, entityId, userId, changes, metadata, timestamp } = job.data;

    this.logger.log(
      `Processing audit log: ${action} on ${entityType}:${entityId}`,
    );

    try {
      const auditEntry = {
        action,
        entityType,
        entityId,
        userId: userId || 'system',
        changes,
        metadata,
        timestamp,
        processedAt: new Date(),
      };

      this.logger.debug(`Audit entry: ${JSON.stringify(auditEntry)}`);
      
      await new Promise((resolve) => setTimeout(resolve, 50));

      this.logger.log(`Audit log processed for ${entityType}:${entityId}`);
    } catch (error) {
      this.logger.error(`Error processing audit log: ${error.message}`);
      throw error; // Trigger retry
    }
  }
}
