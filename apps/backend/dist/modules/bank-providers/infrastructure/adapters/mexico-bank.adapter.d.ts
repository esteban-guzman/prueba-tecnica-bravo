import { IBankProvider, BankCustomerData, BankTransactionInfo } from '../../domain/interfaces/bank-provider.interface';
export declare class MexicoBankAdapter implements IBankProvider {
    private readonly logger;
    readonly providerCode = "MX_OPENBANK";
    readonly providerName = "Mexico Open Banking API (CNBV)";
    readonly country = "MX";
    fetchCustomerData(documentNumber: string): Promise<BankCustomerData>;
    verifyAccount(documentNumber: string, accountNumber: string): Promise<boolean>;
    getTransactionHistory(documentNumber: string, fromDate: Date, toDate: Date): Promise<BankTransactionInfo[]>;
    isAvailable(): Promise<boolean>;
    private simulateApiDelay;
    private hashCode;
    private generateMockTransactions;
}
