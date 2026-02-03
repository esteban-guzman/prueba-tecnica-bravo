import { Module, forwardRef } from '@nestjs/common';
import { SpainBankAdapter } from './infrastructure/adapters/spain-bank.adapter';
import { MexicoBankAdapter } from './infrastructure/adapters/mexico-bank.adapter';
import { PortugalBankAdapter } from './infrastructure/adapters/portugal-bank.adapter';
import { BankAdapterFactory } from './application/factories/bank-adapter.factory';
import { BankProviderService } from './application/services/bank-provider.service';
import { BankProvidersController } from './infrastructure/controllers/bank-providers.controller';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [forwardRef(() => AuthModule)],
  controllers: [BankProvidersController],
  providers: [
    SpainBankAdapter,
    MexicoBankAdapter,
    PortugalBankAdapter,
    BankAdapterFactory,
    BankProviderService,
  ],
  exports: [BankProviderService, BankAdapterFactory],
})
export class BankProvidersModule {}
