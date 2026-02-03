"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var MexicoBankAdapter_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MexicoBankAdapter = void 0;
const common_1 = require("@nestjs/common");
let MexicoBankAdapter = MexicoBankAdapter_1 = class MexicoBankAdapter {
    constructor() {
        this.logger = new common_1.Logger(MexicoBankAdapter_1.name);
        this.providerCode = 'MX_OPENBANK';
        this.providerName = 'Mexico Open Banking API (CNBV)';
        this.country = 'MX';
    }
    async fetchCustomerData(documentNumber) {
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
    async verifyAccount(documentNumber, accountNumber) {
        this.logger.log(`Verifying account for CURP: ${documentNumber.slice(0, 4)}****`);
        await this.simulateApiDelay();
        return /^\d{18}$/.test(accountNumber);
    }
    async getTransactionHistory(documentNumber, fromDate, toDate) {
        this.logger.log(`Fetching transactions for ${documentNumber.slice(0, 4)}**** from ${fromDate.toISOString()} to ${toDate.toISOString()}`);
        await this.simulateApiDelay();
        const hash = this.hashCode(documentNumber);
        return this.generateMockTransactions(hash, 'MXN', 30);
    }
    async isAvailable() {
        return true;
    }
    async simulateApiDelay() {
        await new Promise((resolve) => setTimeout(resolve, 300));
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
        const categories = ['nomina', 'servicios', 'compras', 'transferencia', 'otro'];
        const transactions = [];
        for (let i = 0; i < count; i++) {
            const isCredit = (seed + i) % 5 === 0;
            const multiplier = 10;
            transactions.push({
                id: `TX-MX-${seed}-${i}`,
                date: new Date(Date.now() - i * 24 * 60 * 60 * 1000),
                amount: isCredit
                    ? (1000 + ((seed + i) % 20000)) * multiplier / 10
                    : -(100 + ((seed + i) % 2000)) * multiplier / 10,
                type: isCredit ? 'credit' : 'debit',
                description: isCredit ? 'Depósito/Transferencia' : 'Pago/Compra',
                category: categories[(seed + i) % categories.length],
            });
        }
        return transactions;
    }
};
exports.MexicoBankAdapter = MexicoBankAdapter;
exports.MexicoBankAdapter = MexicoBankAdapter = MexicoBankAdapter_1 = __decorate([
    (0, common_1.Injectable)()
], MexicoBankAdapter);
//# sourceMappingURL=mexico-bank.adapter.js.map