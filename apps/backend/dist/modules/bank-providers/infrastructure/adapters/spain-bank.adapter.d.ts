import { IBankProvider, BankCustomerData, BankTransactionInfo } from '../../domain/interfaces/bank-provider.interface';
export declare class SpainBankAdapter implements IBankProvider {
    private readonly logger;
    readonly providerCode = "ES_OPENBANK";
    readonly providerName = "Spain Open Banking API";
    readonly country = "ES";
    fetchCustomerData(documentNumber: string): Promise<BankCustomerData>;
    verifyAccount(documentNumber: string, accountNumber: string): Promise<boolean>;
    getTransactionHistory(documentNumber: string, fromDate: Date, toDate: Date): Promise<BankTransactionInfo[]>;
    isAvailable(): Promise<boolean>;
    private simulateApiDelay;
    private hashCode;
    private generateMockTransactions;
}
