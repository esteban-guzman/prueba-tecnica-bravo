"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RiskScore = void 0;
class RiskScore {
    constructor(value) {
        this.value = value;
    }
    static create(rawScore) {
        const normalized = RiskScore.MIN_SCORE + (rawScore * 5.5);
        const clamped = Math.max(RiskScore.MIN_SCORE, Math.min(RiskScore.MAX_SCORE, Math.round(normalized)));
        return new RiskScore(clamped);
    }
    static fromValue(value) {
        if (value < RiskScore.MIN_SCORE || value > RiskScore.MAX_SCORE) {
            throw new Error(`Risk score must be between ${RiskScore.MIN_SCORE} and ${RiskScore.MAX_SCORE}`);
        }
        return new RiskScore(value);
    }
    getValue() {
        return this.value;
    }
    isExcellent() {
        return this.value >= 750;
    }
    isGood() {
        return this.value >= 650 && this.value < 750;
    }
    isFair() {
        return this.value >= 550 && this.value < 650;
    }
    isPoor() {
        return this.value < 550;
    }
    getPercentile() {
        const range = RiskScore.MAX_SCORE - RiskScore.MIN_SCORE;
        return Math.round(((this.value - RiskScore.MIN_SCORE) / range) * 100);
    }
    toString() {
        return this.value.toString();
    }
}
exports.RiskScore = RiskScore;
RiskScore.MIN_SCORE = 300;
RiskScore.MAX_SCORE = 850;
//# sourceMappingURL=risk-score.vo.js.map