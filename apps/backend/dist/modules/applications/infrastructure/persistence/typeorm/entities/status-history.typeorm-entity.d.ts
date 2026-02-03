import { ApplicationTypeOrmEntity } from './application.typeorm-entity';
export declare class StatusHistoryTypeOrmEntity {
    id: string;
    applicationId: string;
    previousStatus: string;
    newStatus: string;
    reason: string | null;
    changedBy: string | null;
    changedAt: Date;
    application: ApplicationTypeOrmEntity;
}
