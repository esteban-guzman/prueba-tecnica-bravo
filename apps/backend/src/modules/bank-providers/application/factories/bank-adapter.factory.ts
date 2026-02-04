import { Injectable, BadRequestException } from '@nestjs/common';
import { IBankProvider } from '@modules/bank-providers/domain/interfaces/bank-provider.interface';
import { SpainBankAdapter } from '@modules/bank-providers/infrastructure/adapters/spain-bank.adapter';
import { MexicoBankAdapter } from '@modules/bank-providers/infrastructure/adapters/mexico-bank.adapter';
import { PortugalBankAdapter } from '@modules/bank-providers/infrastructure/adapters/portugal-bank.adapter';

@Injectable()
export class BankAdapterFactory {
  private adapters: Map<string, IBankProvider>;

  constructor(
    private readonly spainAdapter: SpainBankAdapter,
    private readonly mexicoAdapter: MexicoBankAdapter,
    private readonly portugalAdapter: PortugalBankAdapter,
  ) {
    this.adapters = new Map<string, IBankProvider>([
      ['ES', this.spainAdapter],
      ['MX', this.mexicoAdapter],
      ['PT', this.portugalAdapter],
    ] as [string, IBankProvider][]);
  }

  getAdapter(countryCode: string): IBankProvider {
    const adapter = this.adapters.get(countryCode.toUpperCase());

    if (!adapter) {
      throw new BadRequestException(`No bank provider available for country: ${countryCode}`);
    }

    return adapter;
  }

  getSupportedCountries(): string[] {
    return Array.from(this.adapters.keys());
  }

  async getAvailableProviders(): Promise<
    Array<{
      country: string;
      providerCode: string;
      providerName: string;
      available: boolean;
    }>
  > {
    const providers = [];

    for (const [country, adapter] of this.adapters) {
      const available = await adapter.isAvailable();
      providers.push({
        country,
        providerCode: adapter.providerCode,
        providerName: adapter.providerName,
        available,
      });
    }

    return providers;
  }
}
