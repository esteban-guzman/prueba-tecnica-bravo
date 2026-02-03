"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationStatus = exports.ApplicationStatusValue = void 0;
var ApplicationStatusValue;
(function (ApplicationStatusValue) {
    ApplicationStatusValue["PENDING"] = "PENDING";
    ApplicationStatusValue["RISK_EVALUATION"] = "RISK_EVALUATION";
    ApplicationStatusValue["ADDITIONAL_REVIEW"] = "ADDITIONAL_REVIEW";
    ApplicationStatusValue["APPROVED"] = "APPROVED";
    ApplicationStatusValue["REJECTED"] = "REJECTED";
    ApplicationStatusValue["CANCELLED"] = "CANCELLED";
    ApplicationStatusValue["DISBURSED"] = "DISBURSED";
})(ApplicationStatusValue || (exports.ApplicationStatusValue = ApplicationStatusValue = {}));
const VALID_TRANSITIONS = {
    [ApplicationStatusValue.PENDING]: [
        ApplicationStatusValue.RISK_EVALUATION,
        ApplicationStatusValue.CANCELLED,
    ],
    [ApplicationStatusValue.RISK_EVALUATION]: [
        ApplicationStatusValue.ADDITIONAL_REVIEW,
        ApplicationStatusValue.APPROVED,
        ApplicationStatusValue.REJECTED,
    ],
    [ApplicationStatusValue.ADDITIONAL_REVIEW]: [
        ApplicationStatusValue.APPROVED,
        ApplicationStatusValue.REJECTED,
    ],
    [ApplicationStatusValue.APPROVED]: [
        ApplicationStatusValue.DISBURSED,
        ApplicationStatusValue.CANCELLED,
    ],
    [ApplicationStatusValue.REJECTED]: [],
    [ApplicationStatusValue.CANCELLED]: [],
    [ApplicationStatusValue.DISBURSED]: [],
};
class ApplicationStatus {
    constructor(value) {
        this.value = value;
    }
    static pending() {
        return new ApplicationStatus(ApplicationStatusValue.PENDING);
    }
    static riskEvaluation() {
        return new ApplicationStatus(ApplicationStatusValue.RISK_EVALUATION);
    }
    static additionalReview() {
        return new ApplicationStatus(ApplicationStatusValue.ADDITIONAL_REVIEW);
    }
    static approved() {
        return new ApplicationStatus(ApplicationStatusValue.APPROVED);
    }
    static rejected() {
        return new ApplicationStatus(ApplicationStatusValue.REJECTED);
    }
    static cancelled() {
        return new ApplicationStatus(ApplicationStatusValue.CANCELLED);
    }
    static disbursed() {
        return new ApplicationStatus(ApplicationStatusValue.DISBURSED);
    }
    static fromString(value) {
        const statusValue = ApplicationStatusValue[value];
        if (!statusValue) {
            throw new Error(`Invalid application status: ${value}`);
        }
        return new ApplicationStatus(statusValue);
    }
    getValue() {
        return this.value;
    }
    isPending() {
        return this.value === ApplicationStatusValue.PENDING;
    }
    isInRiskEvaluation() {
        return this.value === ApplicationStatusValue.RISK_EVALUATION;
    }
    isInAdditionalReview() {
        return this.value === ApplicationStatusValue.ADDITIONAL_REVIEW;
    }
    isApproved() {
        return this.value === ApplicationStatusValue.APPROVED;
    }
    isRejected() {
        return this.value === ApplicationStatusValue.REJECTED;
    }
    isCancelled() {
        return this.value === ApplicationStatusValue.CANCELLED;
    }
    isDisbursed() {
        return this.value === ApplicationStatusValue.DISBURSED;
    }
    isTerminal() {
        return (this.value === ApplicationStatusValue.REJECTED ||
            this.value === ApplicationStatusValue.CANCELLED ||
            this.value === ApplicationStatusValue.DISBURSED);
    }
    canTransitionTo(target) {
        const validTargets = VALID_TRANSITIONS[this.value];
        return validTargets.includes(target.value);
    }
    transitionTo(target) {
        if (!this.canTransitionTo(target)) {
            throw new Error(`Invalid status transition: ${this.value} -> ${target.value}`);
        }
        return target;
    }
    equals(other) {
        return this.value === other.value;
    }
    toString() {
        return this.value;
    }
}
exports.ApplicationStatus = ApplicationStatus;
//# sourceMappingURL=application-status.vo.js.map