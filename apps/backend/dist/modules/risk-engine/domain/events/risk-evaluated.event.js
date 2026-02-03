"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RiskEvaluatedEvent = void 0;
class RiskEvaluatedEvent {
    constructor(applicationId, score, level, factors, recommendation) {
        this.applicationId = applicationId;
        this.score = score;
        this.level = level;
        this.factors = factors;
        this.recommendation = recommendation;
        this.eventName = 'RiskEvaluated';
        this.occurredAt = new Date();
    }
}
exports.RiskEvaluatedEvent = RiskEvaluatedEvent;
//# sourceMappingURL=risk-evaluated.event.js.map