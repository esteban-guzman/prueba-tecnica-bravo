import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { ApplicationApprovedEvent } from '../../../applications/domain/events/application-approved.event';
import { NotificationService } from '../../application/services/notification.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ApplicationTypeOrmEntity } from '../../../applications/infrastructure/persistence/typeorm/entities/application.typeorm-entity';

@Injectable()
export class ApplicationApprovedListener {
  private readonly logger = new Logger(ApplicationApprovedListener.name);

  constructor(
    private readonly notificationService: NotificationService,
    @InjectRepository(ApplicationTypeOrmEntity)
    private readonly applicationRepo: Repository<ApplicationTypeOrmEntity>,
  ) {}

  @OnEvent('ApplicationApproved')
  async handleApplicationApproved(event: ApplicationApprovedEvent): Promise<void> {
    this.logger.log(`Handling ApplicationApproved for: ${event.applicationId}`);

    try {
      const application = await this.applicationRepo.findOne({
        where: { id: event.applicationId },
      });

      if (!application) {
        this.logger.error(`Application not found: ${event.applicationId}`);
        return;
      }

      await this.notificationService.notifyApplicationApproved(
        application.email,
        event.applicationId,
        event.approvedAmount,
      );

      this.logger.log(`Notification sent for approved application: ${event.applicationId}`);
    } catch (error) {
      this.logger.error(`Error sending notification: ${error.message}`, error.stack);
    }
  }
}
