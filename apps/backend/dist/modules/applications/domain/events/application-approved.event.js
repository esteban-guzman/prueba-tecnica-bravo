"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationApprovedEvent = void 0;
class ApplicationApprovedEvent {
    constructor(applicationId, country, approvedAmount, riskScore, riskLevel) {
        this.applicationId = applicationId;
        this.country = country;
        this.approvedAmount = approvedAmount;
        this.riskScore = riskScore;
        this.riskLevel = riskLevel;
        this.eventName = 'ApplicationApproved';
        this.occurredAt = new Date();
    }
}
exports.ApplicationApprovedEvent = ApplicationApprovedEvent;
//# sourceMappingURL=application-approved.event.js.map