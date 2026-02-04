import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CreditTypeOrmEntity } from '../credits/infrastructure/persistence/typeorm/entities/credit.typeorm-entity';
import { RiskEngineService } from './application/services/risk-engine.service';
import { DebtCalculator } from './application/calculators/debt-calculator';
import { CreditHistoryCalculator } from './application/calculators/credit-history-calculator';
import { EmploymentCalculator } from './application/calculators/employment-calculator';
import { ConfigProvider } from './application/provider/config.provider';
import { BankIntegrationService } from './application/services/bank-integration.service';
import { AmountCalculator } from './application/calculators/amount-calculator';
import { DocumentVerificationService } from './application/services/document-verification.service';
import { RiskEngineController } from './infrastructure/controllers/risk-engine.controller';
import { RiskEngineApplicationCreatedListener } from './infrastructure/listeners/application-created.listener';
import { CacheModule } from '../cache/cache.module';
import { AuthModule } from '../auth/auth.module';
import { JobsModule } from '../jobs/jobs.module';
import { CreditsModule } from '../credits/credits.module';
import { BankProvidersModule } from '../bank-providers/bank-providers.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([CreditTypeOrmEntity]),
    CacheModule,
    forwardRef(() => AuthModule),
    JobsModule,
    forwardRef(() => CreditsModule),
    forwardRef(() => BankProvidersModule),
  ],
  controllers: [RiskEngineController],
  providers: [
    RiskEngineService,
    DebtCalculator,
    CreditHistoryCalculator,
    EmploymentCalculator,
    ConfigProvider,
    AmountCalculator,
    DocumentVerificationService,
    BankIntegrationService,
    RiskEngineApplicationCreatedListener,
  ],
  exports: [RiskEngineService],
})
export class RiskEngineModule {}
