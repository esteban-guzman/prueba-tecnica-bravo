"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreditHistoryCalculator = void 0;
const common_1 = require("@nestjs/common");
let CreditHistoryCalculator = class CreditHistoryCalculator {
    calculate(input, config) {
        const { creditScore, hasDefaultHistory = false, activeCredits = 0, onTimePayments = 100, creditAge = 0, } = input;
        let score = 0;
        let factors = 0;
        if (creditScore !== undefined) {
            const normalizedCreditScore = ((creditScore - 300) / 550) * 100;
            score += normalizedCreditScore * 0.4;
            factors += 0.4;
        }
        const defaultScore = hasDefaultHistory ? 20 : 100;
        score += defaultScore * 0.25;
        factors += 0.25;
        score += onTimePayments * 0.2;
        factors += 0.2;
        const ageScore = this.calculateAgeScore(creditAge);
        score += ageScore * 0.1;
        factors += 0.1;
        const diversityScore = this.calculateDiversityScore(activeCredits);
        score += diversityScore * 0.05;
        factors += 0.05;
        if (factors < 1) {
            score = score / factors;
        }
        return Math.round(Math.max(0, Math.min(100, score)));
    }
    calculateAgeScore(creditAgeMonths) {
        if (creditAgeMonths === 0)
            return 30;
        if (creditAgeMonths < 12)
            return 40;
        if (creditAgeMonths < 24)
            return 60;
        if (creditAgeMonths < 60)
            return 80;
        return 100;
    }
    calculateDiversityScore(activeCredits) {
        if (activeCredits === 0)
            return 30;
        if (activeCredits <= 2)
            return 70;
        if (activeCredits <= 5)
            return 100;
        if (activeCredits <= 8)
            return 80;
        return 50;
    }
    async simulateCreditBureauLookup(documentNumber, country) {
        await new Promise(resolve => setTimeout(resolve, 100));
        const hash = this.hashCode(documentNumber);
        return {
            creditScore: 500 + (hash % 300),
            hasDefaultHistory: (hash % 10) < 2,
            activeCredits: hash % 6,
            onTimePayments: 70 + (hash % 30),
            creditAge: (hash % 120),
        };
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
};
exports.CreditHistoryCalculator = CreditHistoryCalculator;
exports.CreditHistoryCalculator = CreditHistoryCalculator = __decorate([
    (0, common_1.Injectable)()
], CreditHistoryCalculator);
//# sourceMappingURL=credit-history-calculator.js.map