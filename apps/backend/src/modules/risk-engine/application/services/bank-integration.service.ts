import { Injectable, Logger } from '@nestjs/common';
import { BankProviderService } from '@modules/bank-providers/application/services/bank-provider.service';

@Injectable()
export class BankIntegrationService {
  private readonly logger = new Logger(BankIntegrationService.name);

  constructor(private readonly bankProvider: BankProviderService) {}

  async fetchCustomerData(country: string, documentNumber: string) {
    try {
      return await this.bankProvider.fetchCustomerData(country, documentNumber);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      this.logger.debug(`BankProvider failed for ${documentNumber}: ${message}`);

      return {
        recentTransactions: [],
      };
    }
  }
}
