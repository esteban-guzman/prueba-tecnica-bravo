export interface BankAccountInfo {
    accountNumber: string;
    bankName: string;
    accountType: string;
    balance?: number;
    currency: string;
}
export interface BankTransactionInfo {
    id: string;
    date: Date;
    amount: number;
    type: 'credit' | 'debit';
    description: string;
    category?: string;
}
export interface BankCustomerData {
    customerId: string;
    fullName: string;
    accounts: BankAccountInfo[];
    recentTransactions: BankTransactionInfo[];
    averageMonthlyIncome?: number;
    averageMonthlyExpenses?: number;
    lastUpdated: Date;
}
export interface IBankProvider {
    readonly providerCode: string;
    readonly providerName: string;
    readonly country: string;
    fetchCustomerData(documentNumber: string): Promise<BankCustomerData>;
    verifyAccount(documentNumber: string, accountNumber: string): Promise<boolean>;
    getTransactionHistory(documentNumber: string, fromDate: Date, toDate: Date): Promise<BankTransactionInfo[]>;
    isAvailable(): Promise<boolean>;
}
