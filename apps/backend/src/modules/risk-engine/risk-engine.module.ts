import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApplicationTypeOrmEntity } from '../applications/infrastructure/persistence/typeorm/entities/application.typeorm-entity';
import { RiskEngineService } from './application/services/risk-engine.service';
import { DebtCalculator } from './application/calculators/debt-calculator';
import { CreditHistoryCalculator } from './application/calculators/credit-history-calculator';
import { EmploymentCalculator } from './application/calculators/employment-calculator';
import { RiskEngineController } from './infrastructure/controllers/risk-engine.controller';
import { RiskEngineApplicationCreatedListener } from './infrastructure/listeners/application-created.listener';
import { CacheModule } from '../cache/cache.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ApplicationTypeOrmEntity]),
    CacheModule,
    forwardRef(() => AuthModule),
  ],
  controllers: [RiskEngineController],
  providers: [
    RiskEngineService,
    DebtCalculator,
    CreditHistoryCalculator,
    EmploymentCalculator,
    RiskEngineApplicationCreatedListener,
  ],
  exports: [RiskEngineService],
})
export class RiskEngineModule {}
