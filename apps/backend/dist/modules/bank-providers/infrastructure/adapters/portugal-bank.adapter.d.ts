import { IBankProvider, BankCustomerData, BankTransactionInfo } from '../../domain/interfaces/bank-provider.interface';
export declare class PortugalBankAdapter implements IBankProvider {
    private readonly logger;
    readonly providerCode = "PT_OPENBANK";
    readonly providerName = "Portugal Open Banking API (SIBS)";
    readonly country = "PT";
    fetchCustomerData(documentNumber: string): Promise<BankCustomerData>;
    verifyAccount(documentNumber: string, accountNumber: string): Promise<boolean>;
    getTransactionHistory(documentNumber: string, fromDate: Date, toDate: Date): Promise<BankTransactionInfo[]>;
    isAvailable(): Promise<boolean>;
    private simulateApiDelay;
    private hashCode;
    private generateMockTransactions;
}
