import { Injectable, Logger } from '@nestjs/common';
import { IBankProvider, BankCustomerData, BankTransactionInfo } from '../../domain/interfaces/bank-provider.interface';

/**
 * Mock adapter for Spain bank integration.
 *
 * ⚠️ SIMULATION: This adapter generates deterministic mock data based on document number hash.
 * It does NOT connect to a real bank API or Open Banking service.
 *
 * In production, this should be replaced with:
 * - Real Open Banking API integration (e.g., PSD2 compliant APIs)
 * - Proper authentication and authorization (OAuth2)
 * - Real-time account balance and transaction data
 * - Error handling for API failures
 * - Compliance with banking regulations
 */
@Injectable()
export class SpainBankAdapter implements IBankProvider {
  private readonly logger = new Logger(SpainBankAdapter.name);

  readonly providerCode = 'ES_OPENBANK';
  readonly providerName = 'Spain Open Banking API';
  readonly country = 'ES';

  async fetchCustomerData(documentNumber: string): Promise<BankCustomerData> {
    this.logger.log(`Fetching customer data for document: ${documentNumber.slice(0, 4)}****`);

    await this.simulateApiDelay();

    const hash = this.hashCode(documentNumber);

    return {
      customerId: `ES-${hash.toString().slice(0, 8)}`,
      fullName: 'Customer Name (from bank)',
      accounts: [
        {
          accountNumber: `ES${hash.toString().padStart(22, '0').slice(0, 22)}`,
          bankName: 'Banco Ejemplo',
          accountType: 'current',
          balance: 5000 + (hash % 20000),
          currency: 'EUR',
        },
      ],
      recentTransactions: this.generateMockTransactions(hash, 'EUR'),
      averageMonthlyIncome: 2500 + (hash % 3000),
      averageMonthlyExpenses: 1500 + (hash % 1500),
      lastUpdated: new Date(),
    };
  }

  async verifyAccount(documentNumber: string, accountNumber: string): Promise<boolean> {
    this.logger.log(`Verifying account for document: ${documentNumber.slice(0, 4)}****`);
    await this.simulateApiDelay();

    return accountNumber.startsWith('ES');
  }

  async getTransactionHistory(documentNumber: string, fromDate: Date, toDate: Date): Promise<BankTransactionInfo[]> {
    this.logger.log(
      `Fetching transactions for ${documentNumber.slice(0, 4)}**** from ${fromDate.toISOString()} to ${toDate.toISOString()}`,
    );
    await this.simulateApiDelay();

    const hash = this.hashCode(documentNumber);
    return this.generateMockTransactions(hash, 'EUR', 30);
  }

  async isAvailable(): Promise<boolean> {
    return true;
  }

  private async simulateApiDelay(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 200));
  }

  private hashCode(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash;
    }
    return Math.abs(hash);
  }

  private generateMockTransactions(seed: number, currency: string, count: number = 10): BankTransactionInfo[] {
    const categories = ['salary', 'utilities', 'groceries', 'transfer', 'other'];
    const transactions: BankTransactionInfo[] = [];

    for (let i = 0; i < count; i++) {
      const isCredit = (seed + i) % 5 === 0;
      transactions.push({
        id: `TX-${seed}-${i}`,
        date: new Date(Date.now() - i * 24 * 60 * 60 * 1000),
        amount: isCredit ? 100 + ((seed + i) % 2000) : -(10 + ((seed + i) % 200)),
        type: isCredit ? 'credit' : 'debit',
        description: isCredit ? 'Income/Transfer' : 'Payment/Purchase',
        category: categories[(seed + i) % categories.length],
      });
    }

    return transactions;
  }
}
