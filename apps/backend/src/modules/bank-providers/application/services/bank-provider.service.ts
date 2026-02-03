import { Injectable, Logger } from '@nestjs/common';
import { BankAdapterFactory } from '../factories/bank-adapter.factory';
import { BankCustomerData, BankTransactionInfo } from '../../domain/interfaces/bank-provider.interface';

@Injectable()
export class BankProviderService {
  private readonly logger = new Logger(BankProviderService.name);

  constructor(private readonly adapterFactory: BankAdapterFactory) {}

  async fetchCustomerData(
    countryCode: string,
    documentNumber: string,
  ): Promise<BankCustomerData> {
    this.logger.log(`Fetching bank data for country: ${countryCode}`);
    
    const adapter = this.adapterFactory.getAdapter(countryCode);
    return adapter.fetchCustomerData(documentNumber);
  }

  async verifyAccount(
    countryCode: string,
    documentNumber: string,
    accountNumber: string,
  ): Promise<boolean> {
    this.logger.log(`Verifying account for country: ${countryCode}`);
    
    const adapter = this.adapterFactory.getAdapter(countryCode);
    return adapter.verifyAccount(documentNumber, accountNumber);
  }

  async getTransactionHistory(
    countryCode: string,
    documentNumber: string,
    fromDate: Date,
    toDate: Date,
  ): Promise<BankTransactionInfo[]> {
    this.logger.log(`Fetching transaction history for country: ${countryCode}`);
    
    const adapter = this.adapterFactory.getAdapter(countryCode);
    return adapter.getTransactionHistory(documentNumber, fromDate, toDate);
  }

  async analyzeIncome(
    countryCode: string,
    documentNumber: string,
  ): Promise<{
    averageMonthlyIncome: number;
    incomeStability: 'stable' | 'variable' | 'insufficient_data';
    incomeSources: string[];
  }> {
    const data = await this.fetchCustomerData(countryCode, documentNumber);
    
    const creditTransactions = data.recentTransactions.filter(
      (t) => t.type === 'credit' && t.amount > 500,
    );
    
    const incomeStability = creditTransactions.length >= 3 
      ? 'stable' 
      : creditTransactions.length >= 1 
        ? 'variable' 
        : 'insufficient_data';

    const incomeSources = [...new Set(
      creditTransactions.map((t) => t.category || 'unknown'),
    )];

    return {
      averageMonthlyIncome: data.averageMonthlyIncome || 0,
      incomeStability,
      incomeSources,
    };
  }

  async getAvailableProviders() {
    return this.adapterFactory.getAvailableProviders();
  }
}
