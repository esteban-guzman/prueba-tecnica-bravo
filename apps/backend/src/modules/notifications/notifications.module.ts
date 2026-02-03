import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificationService } from './application/services/notification.service';
import { ApplicationApprovedListener } from './infrastructure/listeners/application-approved.listener';
import { RiskEvaluatedListener } from './infrastructure/listeners/risk-evaluated.listener';
import { ApplicationTypeOrmEntity } from '../applications/infrastructure/persistence/typeorm/entities/application.typeorm-entity';

@Module({
  imports: [TypeOrmModule.forFeature([ApplicationTypeOrmEntity])],
  providers: [
    NotificationService,
    ApplicationApprovedListener,
    RiskEvaluatedListener,
  ],
  exports: [NotificationService],
})
export class NotificationsModule {}
