"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RiskLevel = exports.RiskLevelValue = void 0;
var RiskLevelValue;
(function (RiskLevelValue) {
    RiskLevelValue["LOW"] = "LOW";
    RiskLevelValue["MEDIUM"] = "MEDIUM";
    RiskLevelValue["HIGH"] = "HIGH";
})(RiskLevelValue || (exports.RiskLevelValue = RiskLevelValue = {}));
class RiskLevel {
    constructor(value) {
        this.value = value;
    }
    static low() {
        return new RiskLevel(RiskLevelValue.LOW);
    }
    static medium() {
        return new RiskLevel(RiskLevelValue.MEDIUM);
    }
    static high() {
        return new RiskLevel(RiskLevelValue.HIGH);
    }
    static fromScore(score, lowThreshold, mediumThreshold) {
        if (score >= lowThreshold) {
            return RiskLevel.low();
        }
        if (score >= mediumThreshold) {
            return RiskLevel.medium();
        }
        return RiskLevel.high();
    }
    static fromString(value) {
        switch (value.toUpperCase()) {
            case 'LOW':
                return RiskLevel.low();
            case 'MEDIUM':
                return RiskLevel.medium();
            case 'HIGH':
                return RiskLevel.high();
            default:
                throw new Error(`Invalid risk level: ${value}`);
        }
    }
    getValue() {
        return this.value;
    }
    isLow() {
        return this.value === RiskLevelValue.LOW;
    }
    isMedium() {
        return this.value === RiskLevelValue.MEDIUM;
    }
    isHigh() {
        return this.value === RiskLevelValue.HIGH;
    }
    getRecommendation() {
        switch (this.value) {
            case RiskLevelValue.LOW:
                return 'Auto-approve recommended';
            case RiskLevelValue.MEDIUM:
                return 'Manual review recommended';
            case RiskLevelValue.HIGH:
                return 'Additional verification required';
        }
    }
    getColor() {
        switch (this.value) {
            case RiskLevelValue.LOW:
                return '#22c55e';
            case RiskLevelValue.MEDIUM:
                return '#f59e0b';
            case RiskLevelValue.HIGH:
                return '#ef4444';
        }
    }
    toString() {
        return this.value;
    }
}
exports.RiskLevel = RiskLevel;
//# sourceMappingURL=risk-level.vo.js.map