import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CreditTypeOrmEntity } from './infrastructure/persistence/typeorm/entities/credit.typeorm-entity';
import { StatusHistoryTypeOrmEntity } from './infrastructure/persistence/typeorm/entities/status-history.typeorm-entity';
import { CreditTypeOrmRepository } from './infrastructure/persistence/typeorm/repositories/credit.typeorm-repository';
import { CreditEventsListener } from './infrastructure/listeners/credit-events.listener';
import { CREDIT_REPOSITORY } from './domain/repositories/credit.repository.interface';
import { CacheModule } from '../cache/cache.module';
import { EventsModule } from '../events/events.module';
import { AuthModule } from '../auth/auth.module';
import { CountriesModule } from '../countries/countries.module';

// Use Cases
import { CreateCreditUseCase } from './application/use-cases/create-credit.usecase';
import { FindCreditByIdUseCase } from './application/use-cases/find-credit-by-id.usecase';
import { FindAllCreditsUseCase } from './application/use-cases/find-all-credits.usecase';
import { UpdateCreditStatusUseCase } from './application/use-cases/update-credit-status.usecase';
import { GetCreditStatsUseCase } from './application/use-cases/get-credit-stats.usecase';
import { StartRiskEvaluationUseCase } from './application/use-cases/start-risk-evaluation.usecase';
import { SetRiskEvaluationUseCase } from './application/use-cases/set-risk-evaluation.usecase';
import { CheckEmailExistsUseCase } from './application/use-cases/check-email-exists.usecase';
import { CheckPhoneExistsUseCase } from './application/use-cases/check-phone-exists.usecase';
import { CheckDocumentExistsUseCase } from './application/use-cases/check-document-exists.usecase';

// Factories
import { DocumentNumberFactory } from './application/factories/document-number.factory';
import { MoneyFactory } from './application/factories/money.factory';

// Controllers
import { CreateCreditController } from './infrastructure/controllers/create-credit.controller';
import { FindCreditByIdController } from './infrastructure/controllers/find-credit-by-id.controller';
import { FindAllCreditsController } from './infrastructure/controllers/find-all-credits.controller';
import { UpdateCreditStatusController } from './infrastructure/controllers/update-credit-status.controller';
import { GetCreditStatsController } from './infrastructure/controllers/get-credit-stats.controller';
import { StartRiskEvaluationController } from './infrastructure/controllers/start-risk-evaluation.controller';
import { SetRiskEvaluationController } from './infrastructure/controllers/set-risk-evaluation.controller';
import { CheckEmailExistsController } from './infrastructure/controllers/check-email-exists.controller';
import { CheckPhoneExistsController } from './infrastructure/controllers/check-phone-exists.controller';
import { CheckDocumentExistsController } from './infrastructure/controllers/check-document-exists.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([CreditTypeOrmEntity, StatusHistoryTypeOrmEntity]),
    CacheModule,
    CountriesModule,
    forwardRef(() => EventsModule),
    forwardRef(() => AuthModule),
  ],
  controllers: [
    CreateCreditController,
    GetCreditStatsController,
    FindAllCreditsController,
    FindCreditByIdController,
    UpdateCreditStatusController,
    StartRiskEvaluationController,
    SetRiskEvaluationController,
    CheckEmailExistsController,
    CheckPhoneExistsController,
    CheckDocumentExistsController,
  ],
  providers: [
    // Factories
    DocumentNumberFactory,
    MoneyFactory,
    // Use Cases
    CreateCreditUseCase,
    FindCreditByIdUseCase,
    FindAllCreditsUseCase,
    UpdateCreditStatusUseCase,
    GetCreditStatsUseCase,
    StartRiskEvaluationUseCase,
    SetRiskEvaluationUseCase,
    CheckEmailExistsUseCase,
    CheckPhoneExistsUseCase,
    CheckDocumentExistsUseCase,
    // Listeners
    CreditEventsListener,
    // Repository
    {
      provide: CREDIT_REPOSITORY,
      useClass: CreditTypeOrmRepository,
    },
  ],
  exports: [CREDIT_REPOSITORY, StartRiskEvaluationUseCase, SetRiskEvaluationUseCase],
})
export class CreditsModule {}
