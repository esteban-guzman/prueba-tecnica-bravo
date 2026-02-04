import { Injectable, Logger } from '@nestjs/common';
import { IBankProvider, BankCustomerData, BankTransactionInfo } from '../../domain/interfaces/bank-provider.interface';

/**
 * Mock adapter for Portugal bank integration.
 *
 * ⚠️ SIMULATION: This adapter generates deterministic mock data based on document number hash.
 * It does NOT connect to a real bank API or SIBS Open Banking service.
 *
 * In production, this should be replaced with:
 * - Real SIBS Open Banking API integration
 * - Proper authentication and authorization (OAuth2)
 * - Real-time account balance and transaction data
 * - Error handling for API failures
 * - Compliance with Portuguese banking regulations
 */
@Injectable()
export class PortugalBankAdapter implements IBankProvider {
  private readonly logger = new Logger(PortugalBankAdapter.name);

  readonly providerCode = 'PT_OPENBANK';
  readonly providerName = 'Portugal Open Banking API (SIBS)';
  readonly country = 'PT';

  async fetchCustomerData(documentNumber: string): Promise<BankCustomerData> {
    this.logger.log(`Fetching customer data for NIF: ${documentNumber.slice(0, 3)}******`);

    await this.simulateApiDelay();

    const hash = this.hashCode(documentNumber);

    return {
      customerId: `PT-${hash.toString().slice(0, 8)}`,
      fullName: 'Customer Name (from bank)',
      accounts: [
        {
          accountNumber: `PT50${hash.toString().padStart(21, '0').slice(0, 21)}`,
          bankName: 'Banco Português',
          accountType: 'conta_ordem',
          balance: 4000 + (hash % 18000),
          currency: 'EUR',
        },
      ],
      recentTransactions: this.generateMockTransactions(hash, 'EUR'),
      averageMonthlyIncome: 2200 + (hash % 2500),
      averageMonthlyExpenses: 1400 + (hash % 1200),
      lastUpdated: new Date(),
    };
  }

  async verifyAccount(documentNumber: string, accountNumber: string): Promise<boolean> {
    this.logger.log(`Verifying account for NIF: ${documentNumber.slice(0, 3)}******`);
    await this.simulateApiDelay();

    return accountNumber.startsWith('PT');
  }

  async getTransactionHistory(documentNumber: string, fromDate: Date, toDate: Date): Promise<BankTransactionInfo[]> {
    this.logger.log(
      `Fetching transactions for ${documentNumber.slice(0, 3)}****** from ${fromDate.toISOString()} to ${toDate.toISOString()}`,
    );
    await this.simulateApiDelay();

    const hash = this.hashCode(documentNumber);
    return this.generateMockTransactions(hash, 'EUR', 30);
  }

  async isAvailable(): Promise<boolean> {
    return true;
  }

  private async simulateApiDelay(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 250));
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
    const categories = ['ordenado', 'serviços', 'compras', 'transferência', 'outro'];
    const transactions: BankTransactionInfo[] = [];

    for (let i = 0; i < count; i++) {
      const isCredit = (seed + i) % 5 === 0;
      transactions.push({
        id: `TX-PT-${seed}-${i}`,
        date: new Date(Date.now() - i * 24 * 60 * 60 * 1000),
        amount: isCredit ? 80 + ((seed + i) % 1800) : -(8 + ((seed + i) % 180)),
        type: isCredit ? 'credit' : 'debit',
        description: isCredit ? 'Rendimento/Transferência' : 'Pagamento/Compra',
        category: categories[(seed + i) % categories.length],
      });
    }

    return transactions;
  }
}
