"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DebtCalculator = void 0;
const common_1 = require("@nestjs/common");
let DebtCalculator = class DebtCalculator {
    calculate(input, config) {
        const { requestedAmount, monthlyIncome, existingDebt = 0 } = input;
        const { thresholds } = config;
        const monthlyPayment = requestedAmount / 12;
        const totalMonthlyDebt = monthlyPayment + existingDebt;
        const debtToIncome = totalMonthlyDebt / monthlyIncome;
        if (debtToIncome <= thresholds.optimalDebtToIncome) {
            const ratio = debtToIncome / thresholds.optimalDebtToIncome;
            return 100 - (ratio * 15);
        }
        if (debtToIncome <= thresholds.maxDebtToIncome) {
            const range = thresholds.maxDebtToIncome - thresholds.optimalDebtToIncome;
            const position = debtToIncome - thresholds.optimalDebtToIncome;
            const ratio = position / range;
            return 85 - (ratio * 35);
        }
        const overLimit = debtToIncome - thresholds.maxDebtToIncome;
        const score = Math.max(0, 50 - (overLimit * 100));
        return Math.round(score);
    }
    getBreakdown(input, config) {
        const { requestedAmount, monthlyIncome, existingDebt = 0 } = input;
        const { thresholds } = config;
        const monthlyPayment = requestedAmount / 12;
        const totalMonthlyDebt = monthlyPayment + existingDebt;
        const debtToIncomeRatio = totalMonthlyDebt / monthlyIncome;
        const score = this.calculate(input, config);
        let status;
        if (debtToIncomeRatio <= thresholds.optimalDebtToIncome) {
            status = 'excellent';
        }
        else if (debtToIncomeRatio <= thresholds.maxDebtToIncome) {
            status = 'acceptable';
        }
        else if (debtToIncomeRatio <= thresholds.maxDebtToIncome * 1.2) {
            status = 'high';
        }
        else {
            status = 'critical';
        }
        return {
            monthlyPayment: Math.round(monthlyPayment * 100) / 100,
            totalMonthlyDebt: Math.round(totalMonthlyDebt * 100) / 100,
            debtToIncomeRatio: Math.round(debtToIncomeRatio * 1000) / 1000,
            score,
            status,
        };
    }
};
exports.DebtCalculator = DebtCalculator;
exports.DebtCalculator = DebtCalculator = __decorate([
    (0, common_1.Injectable)()
], DebtCalculator);
//# sourceMappingURL=debt-calculator.js.map