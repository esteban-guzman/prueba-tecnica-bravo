import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { ApplicationApprovedEvent } from '@modules/credits/domain/events/application-approved.event';
import { NotificationService } from '@modules/notifications/application/services/notification.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreditTypeOrmEntity } from '@modules/credits/infrastructure/persistence/typeorm/entities/credit.typeorm-entity';

@Injectable()
export class ApplicationApprovedListener {
  private readonly logger = new Logger(ApplicationApprovedListener.name);

  constructor(
    private readonly notificationService: NotificationService,
    @InjectRepository(CreditTypeOrmEntity)
    private readonly applicationRepo: Repository<CreditTypeOrmEntity>,
  ) {}

  @OnEvent('ApplicationApproved')
  async handleApplicationApproved(event: ApplicationApprovedEvent): Promise<void> {
    this.logger.log(`Handling ApplicationApproved for: ${event.creditId}`);

    try {
      const application = await this.applicationRepo.findOne({
        where: { id: event.creditId },
      });

      if (!application) {
        this.logger.error(`Application not found: ${event.creditId}`);
        return;
      }

      await this.notificationService.notifyApplicationApproved(application.email, event.creditId, event.approvedAmount);

      this.logger.log(`Notification sent for approved application: ${event.creditId}`);
    } catch (error) {
      this.logger.error(`Error sending notification: ${error.message}`, error.stack);
    }
  }
}
