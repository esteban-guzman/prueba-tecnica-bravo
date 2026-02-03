import { BankProviderService } from '../../application/services/bank-provider.service';
export declare class BankProvidersController {
    private readonly bankService;
    constructor(bankService: BankProviderService);
    getProviders(): Promise<{
        country: string;
        providerCode: string;
        providerName: string;
        available: boolean;
    }[]>;
    getCustomerData(country: string, document: string): Promise<import("../../domain/interfaces/bank-provider.interface").BankCustomerData>;
    verifyAccount(country: string, document: string, account: string): Promise<{
        verified: boolean;
    }>;
    analyzeIncome(country: string, document: string): Promise<{
        averageMonthlyIncome: number;
        incomeStability: "stable" | "variable" | "insufficient_data";
        incomeSources: string[];
    }>;
}
