"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var SpainBankAdapter_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpainBankAdapter = void 0;
const common_1 = require("@nestjs/common");
let SpainBankAdapter = SpainBankAdapter_1 = class SpainBankAdapter {
    constructor() {
        this.logger = new common_1.Logger(SpainBankAdapter_1.name);
        this.providerCode = 'ES_OPENBANK';
        this.providerName = 'Spain Open Banking API';
        this.country = 'ES';
    }
    async fetchCustomerData(documentNumber) {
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
    async verifyAccount(documentNumber, accountNumber) {
        this.logger.log(`Verifying account for document: ${documentNumber.slice(0, 4)}****`);
        await this.simulateApiDelay();
        return accountNumber.startsWith('ES');
    }
    async getTransactionHistory(documentNumber, fromDate, toDate) {
        this.logger.log(`Fetching transactions for ${documentNumber.slice(0, 4)}**** from ${fromDate.toISOString()} to ${toDate.toISOString()}`);
        await this.simulateApiDelay();
        const hash = this.hashCode(documentNumber);
        return this.generateMockTransactions(hash, 'EUR', 30);
    }
    async isAvailable() {
        return true;
    }
    async simulateApiDelay() {
        await new Promise((resolve) => setTimeout(resolve, 200));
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
        const categories = ['salary', 'utilities', 'groceries', 'transfer', 'other'];
        const transactions = [];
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
};
exports.SpainBankAdapter = SpainBankAdapter;
exports.SpainBankAdapter = SpainBankAdapter = SpainBankAdapter_1 = __decorate([
    (0, common_1.Injectable)()
], SpainBankAdapter);
//# sourceMappingURL=spain-bank.adapter.js.map