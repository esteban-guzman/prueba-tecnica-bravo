import { BankAdapterFactory } from '../factories/bank-adapter.factory';
import { BankCustomerData, BankTransactionInfo } from '../../domain/interfaces/bank-provider.interface';
export declare class BankProviderService {
    private readonly adapterFactory;
    private readonly logger;
    constructor(adapterFactory: BankAdapterFactory);
    fetchCustomerData(countryCode: string, documentNumber: string): Promise<BankCustomerData>;
    verifyAccount(countryCode: string, documentNumber: string, accountNumber: string): Promise<boolean>;
    getTransactionHistory(countryCode: string, documentNumber: string, fromDate: Date, toDate: Date): Promise<BankTransactionInfo[]>;
    analyzeIncome(countryCode: string, documentNumber: string): Promise<{
        averageMonthlyIncome: number;
        incomeStability: 'stable' | 'variable' | 'insufficient_data';
        incomeSources: string[];
    }>;
    getAvailableProviders(): Promise<{
        country: string;
        providerCode: string;
        providerName: string;
        available: boolean;
    }[]>;
}
