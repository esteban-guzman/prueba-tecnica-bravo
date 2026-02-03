import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApplicationTypeOrmEntity } from './infrastructure/persistence/typeorm/entities/application.typeorm-entity';
import { StatusHistoryTypeOrmEntity } from './infrastructure/persistence/typeorm/entities/status-history.typeorm-entity';
import { ApplicationTypeOrmRepository } from './infrastructure/persistence/typeorm/repositories/application.typeorm-repository';
import { ApplicationsService } from './application/services/applications.service';
import { ApplicationsController } from './infrastructure/controllers/applications.controller';
import { ApplicationEventsListener } from './infrastructure/listeners/application-events.listener';
import { APPLICATION_REPOSITORY } from './domain/repositories/application.repository.interface';
import { CacheModule } from '../cache/cache.module';
import { EventsModule } from '../events/events.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ApplicationTypeOrmEntity,
      StatusHistoryTypeOrmEntity,
    ]),
    CacheModule,
    forwardRef(() => EventsModule),
    forwardRef(() => AuthModule),
  ],
  controllers: [ApplicationsController],
  providers: [
    ApplicationsService,
    ApplicationEventsListener,
    {
      provide: APPLICATION_REPOSITORY,
      useClass: ApplicationTypeOrmRepository,
    },
  ],
  exports: [ApplicationsService, APPLICATION_REPOSITORY],
})
export class ApplicationsModule {}
