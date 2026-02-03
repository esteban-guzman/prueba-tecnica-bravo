import { IBankProvider } from '../../domain/interfaces/bank-provider.interface';
import { SpainBankAdapter } from '../../infrastructure/adapters/spain-bank.adapter';
import { MexicoBankAdapter } from '../../infrastructure/adapters/mexico-bank.adapter';
import { PortugalBankAdapter } from '../../infrastructure/adapters/portugal-bank.adapter';
export declare class BankAdapterFactory {
    private readonly spainAdapter;
    private readonly mexicoAdapter;
    private readonly portugalAdapter;
    private adapters;
    constructor(spainAdapter: SpainBankAdapter, mexicoAdapter: MexicoBankAdapter, portugalAdapter: PortugalBankAdapter);
    getAdapter(countryCode: string): IBankProvider;
    getSupportedCountries(): string[];
    getAvailableProviders(): Promise<Array<{
        country: string;
        providerCode: string;
        providerName: string;
        available: boolean;
    }>>;
}
