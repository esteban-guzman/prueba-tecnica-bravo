import { ApplicationApprovedEvent } from '../../../applications/domain/events/application-approved.event';
import { NotificationService } from '../../application/services/notification.service';
import { Repository } from 'typeorm';
import { ApplicationTypeOrmEntity } from '../../../applications/infrastructure/persistence/typeorm/entities/application.typeorm-entity';
export declare class ApplicationApprovedListener {
    private readonly notificationService;
    private readonly applicationRepo;
    private readonly logger;
    constructor(notificationService: NotificationService, applicationRepo: Repository<ApplicationTypeOrmEntity>);
    handleApplicationApproved(event: ApplicationApprovedEvent): Promise<void>;
}
