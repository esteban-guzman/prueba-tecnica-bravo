import { Injectable, Logger } from '@nestjs/common';
import {
  IBankProvider,
  BankCustomerData,
  BankTransactionInfo,
} from '@modules/bank-providers/domain/interfaces/bank-provider.interface';

/**
 * Mock adapter for Mexico bank integration.
 *
 * SIMULATION: This adapter generates deterministic mock data based on document number hash.
 * It does NOT connect to a real bank API or CNBV Open Banking service.
 *
 * In production, this should be replaced with:
 * - Real CNBV Open Banking API integration
 * - Proper authentication and authorization (OAuth2)
 * - Real-time account balance and transaction data
 * - Error handling for API failures
 * - Compliance with Mexican banking regulations
 */
@Injectable()
export class MexicoBankAdapter implements IBankProvider {
  private readonly logger = new Logger(MexicoBankAdapter.name);

  readonly providerCode = 'MX_OPENBANK';
  readonly providerName = 'Mexico Open Banking API (CNBV)';
  readonly country = 'MX';

  async fetchCustomerData(documentNumber: string): Promise<BankCustomerData> {
    this.logger.log(`Fetching customer data for CURP: ${documentNumber.slice(0, 4)}****`);

    await this.simulateApiDelay();

    const hash = this.hashCode(documentNumber);

    return {
      customerId: `MX-${hash.toString().slice(0, 8)}`,
      fullName: 'Customer Name (from bank)',
      accounts: [
        {
          accountNumber: hash.toString().padStart(18, '0').slice(0, 18),
          bankName: 'Banco Mexicano',
          accountType: 'cuenta_corriente',
          balance: 50000 + (hash % 200000),
          currency: 'MXN',
        },
      ],
      recentTransactions: this.generateMockTransactions(hash, 'MXN'),
      averageMonthlyIncome: 25000 + (hash % 30000),
      averageMonthlyExpenses: 15000 + (hash % 15000),
      lastUpdated: new Date(),
    };
  }

  async verifyAccount(documentNumber: string, accountNumber: string): Promise<boolean> {
    this.logger.log(`Verifying account for CURP: ${documentNumber.slice(0, 4)}****`);
    await this.simulateApiDelay();

    return /^\d{18}$/.test(accountNumber);
  }

  async getTransactionHistory(documentNumber: string, fromDate: Date, toDate: Date): Promise<BankTransactionInfo[]> {
    this.logger.log(
      `Fetching transactions for ${documentNumber.slice(0, 4)}**** from ${fromDate.toISOString()} to ${toDate.toISOString()}`,
    );
    await this.simulateApiDelay();

    const hash = this.hashCode(documentNumber);
    return this.generateMockTransactions(hash, 'MXN', 30);
  }

  async isAvailable(): Promise<boolean> {
    return true;
  }

  private async simulateApiDelay(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 300));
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

  private generateMockTransactions(seed: number, _currency: string, count: number = 10): BankTransactionInfo[] {
    const categories = ['nomina', 'servicios', 'compras', 'transferencia', 'otro'];
    const transactions: BankTransactionInfo[] = [];

    for (let i = 0; i < count; i++) {
      const isCredit = (seed + i) % 5 === 0;
      const multiplier = 10;
      transactions.push({
        id: `TX-MX-${seed}-${i}`,
        date: new Date(Date.now() - i * 24 * 60 * 60 * 1000),
        amount: isCredit
          ? ((1000 + ((seed + i) % 20000)) * multiplier) / 10
          : (-(100 + ((seed + i) % 2000)) * multiplier) / 10,
        type: isCredit ? 'credit' : 'debit',
        description: isCredit ? 'Depósito/Transferencia' : 'Pago/Compra',
        category: categories[(seed + i) % categories.length],
      });
    }

    return transactions;
  }
}
