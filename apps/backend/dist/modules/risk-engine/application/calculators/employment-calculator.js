"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmploymentCalculator = void 0;
const common_1 = require("@nestjs/common");
let EmploymentCalculator = class EmploymentCalculator {
    calculate(input, config) {
        const { employmentType, employmentMonths, hasVariableIncome = false } = input;
        const { thresholds, employmentScores } = config;
        const typeScore = employmentScores[employmentType] || 50;
        const tenureScore = this.calculateTenureScore(employmentMonths, thresholds.minEmploymentMonths, thresholds.optimalEmploymentMonths);
        let combinedScore = (typeScore * 0.6) + (tenureScore * 0.4);
        if (hasVariableIncome) {
            combinedScore *= 0.9;
        }
        return Math.round(Math.max(0, Math.min(100, combinedScore)));
    }
    calculateTenureScore(months, minMonths, optimalMonths) {
        if (months < minMonths) {
            return (months / minMonths) * 40;
        }
        if (months < optimalMonths) {
            const range = optimalMonths - minMonths;
            const position = months - minMonths;
            return 40 + (position / range) * 40;
        }
        if (months >= optimalMonths * 2) {
            return 100;
        }
        const range = optimalMonths;
        const position = months - optimalMonths;
        return 80 + (position / range) * 20;
    }
    getRiskCategory(input, config) {
        const score = this.calculate(input, config);
        let category;
        let description;
        if (score >= 75) {
            category = 'stable';
            description = 'Stable employment with good tenure';
        }
        else if (score >= 50) {
            category = 'moderate';
            description = 'Moderate employment stability';
        }
        else {
            category = 'unstable';
            description = 'Employment stability concerns';
        }
        return { score, category, description };
    }
    calculateIncomeStability(declaredIncome, verifiedIncome, historicalVariance) {
        let score = 100;
        if (verifiedIncome !== undefined) {
            const variance = Math.abs(declaredIncome - verifiedIncome) / declaredIncome;
            if (variance > 0.2) {
                score -= 30;
            }
            else if (variance > 0.1) {
                score -= 15;
            }
        }
        if (historicalVariance !== undefined) {
            if (historicalVariance > 0.3) {
                score -= 20;
            }
            else if (historicalVariance > 0.15) {
                score -= 10;
            }
        }
        return Math.max(0, score);
    }
};
exports.EmploymentCalculator = EmploymentCalculator;
exports.EmploymentCalculator = EmploymentCalculator = __decorate([
    (0, common_1.Injectable)()
], EmploymentCalculator);
//# sourceMappingURL=employment-calculator.js.map