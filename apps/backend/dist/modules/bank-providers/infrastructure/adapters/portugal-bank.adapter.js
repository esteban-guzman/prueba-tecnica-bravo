"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var PortugalBankAdapter_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PortugalBankAdapter = void 0;
const common_1 = require("@nestjs/common");
let PortugalBankAdapter = PortugalBankAdapter_1 = class PortugalBankAdapter {
    constructor() {
        this.logger = new common_1.Logger(PortugalBankAdapter_1.name);
        this.providerCode = 'PT_OPENBANK';
        this.providerName = 'Portugal Open Banking API (SIBS)';
        this.country = 'PT';
    }
    async fetchCustomerData(documentNumber) {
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
    async verifyAccount(documentNumber, accountNumber) {
        this.logger.log(`Verifying account for NIF: ${documentNumber.slice(0, 3)}******`);
        await this.simulateApiDelay();
        return accountNumber.startsWith('PT');
    }
    async getTransactionHistory(documentNumber, fromDate, toDate) {
        this.logger.log(`Fetching transactions for ${documentNumber.slice(0, 3)}****** from ${fromDate.toISOString()} to ${toDate.toISOString()}`);
        await this.simulateApiDelay();
        const hash = this.hashCode(documentNumber);
        return this.generateMockTransactions(hash, 'EUR', 30);
    }
    async isAvailable() {
        return true;
    }
    async simulateApiDelay() {
        await new Promise((resolve) => setTimeout(resolve, 250));
    }
    hashCode(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return Math.abs(hash);
    }
    generateMockTransactions(seed, currency, count = 10) {
        const categories = ['ordenado', 'serviços', 'compras', 'transferência', 'outro'];
        const transactions = [];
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
};
exports.PortugalBankAdapter = PortugalBankAdapter;
exports.PortugalBankAdapter = PortugalBankAdapter = PortugalBankAdapter_1 = __decorate([
    (0, common_1.Injectable)()
], PortugalBankAdapter);
//# sourceMappingURL=portugal-bank.adapter.js.map