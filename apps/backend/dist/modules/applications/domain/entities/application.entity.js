"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Application = void 0;
const application_status_vo_1 = require("../value-objects/application-status.vo");
const application_created_event_1 = require("../events/application-created.event");
const application_approved_event_1 = require("../events/application-approved.event");
const status_changed_event_1 = require("../events/status-changed.event");
class Application {
    constructor(props) {
        this.props = props;
        this.domainEvents = [];
    }
    static create(params) {
        const id = crypto.randomUUID();
        const now = new Date();
        const application = new Application({
            id,
            country: params.country,
            fullName: params.fullName,
            email: params.email,
            phone: params.phone,
            documentNumber: params.documentNumber,
            requestedAmount: params.requestedAmount,
            monthlyIncome: params.monthlyIncome,
            employmentType: params.employmentType,
            employmentMonths: params.employmentMonths,
            status: application_status_vo_1.ApplicationStatus.pending(),
            riskScore: null,
            riskLevel: null,
            riskFactors: null,
            bankData: null,
            rejectionReason: null,
            createdAt: now,
            updatedAt: now,
            processedAt: null,
        });
        application.addDomainEvent(new application_created_event_1.ApplicationCreatedEvent(id, params.country, params.requestedAmount.getValue(), params.requestedAmount.getCurrency(), params.documentNumber.getValue()));
        return application;
    }
    static reconstitute(props) {
        return new Application(props);
    }
    startRiskEvaluation() {
        if (!this.props.status.isPending()) {
            throw new Error('Can only start risk evaluation from PENDING status');
        }
        const previousStatus = this.props.status;
        this.props.status = application_status_vo_1.ApplicationStatus.riskEvaluation();
        this.props.updatedAt = new Date();
        this.addDomainEvent(new status_changed_event_1.StatusChangedEvent(this.props.id, previousStatus.getValue(), this.props.status.getValue()));
    }
    setRiskEvaluation(score, level, factors) {
        if (!this.props.status.isInRiskEvaluation()) {
            throw new Error('Can only set risk evaluation when in RISK_EVALUATION status');
        }
        this.props.riskScore = score;
        this.props.riskLevel = level;
        this.props.riskFactors = factors;
        this.props.updatedAt = new Date();
        const previousStatus = this.props.status;
        if (level === 'HIGH') {
            this.props.status = application_status_vo_1.ApplicationStatus.additionalReview();
        }
        if (!this.props.status.equals(previousStatus)) {
            this.addDomainEvent(new status_changed_event_1.StatusChangedEvent(this.props.id, previousStatus.getValue(), this.props.status.getValue()));
        }
    }
    approve() {
        if (!this.canBeApproved()) {
            throw new Error(`Application cannot be approved in current state: ${this.props.status.getValue()}`);
        }
        const previousStatus = this.props.status;
        this.props.status = application_status_vo_1.ApplicationStatus.approved();
        this.props.processedAt = new Date();
        this.props.updatedAt = new Date();
        this.addDomainEvent(new status_changed_event_1.StatusChangedEvent(this.props.id, previousStatus.getValue(), this.props.status.getValue()));
        this.addDomainEvent(new application_approved_event_1.ApplicationApprovedEvent(this.props.id, this.props.country, this.props.requestedAmount.getValue(), this.props.riskScore, this.props.riskLevel));
    }
    reject(reason) {
        if (!this.canBeRejected()) {
            throw new Error(`Application cannot be rejected in current state: ${this.props.status.getValue()}`);
        }
        const previousStatus = this.props.status;
        this.props.status = application_status_vo_1.ApplicationStatus.rejected();
        this.props.rejectionReason = reason;
        this.props.processedAt = new Date();
        this.props.updatedAt = new Date();
        this.addDomainEvent(new status_changed_event_1.StatusChangedEvent(this.props.id, previousStatus.getValue(), this.props.status.getValue(), reason));
    }
    cancel(reason) {
        if (this.props.status.isTerminal()) {
            throw new Error('Cannot cancel a terminal application');
        }
        const previousStatus = this.props.status;
        this.props.status = application_status_vo_1.ApplicationStatus.cancelled();
        this.props.rejectionReason = reason || 'Cancelled by user';
        this.props.processedAt = new Date();
        this.props.updatedAt = new Date();
        this.addDomainEvent(new status_changed_event_1.StatusChangedEvent(this.props.id, previousStatus.getValue(), this.props.status.getValue(), reason));
    }
    markDisbursed() {
        if (!this.props.status.isApproved()) {
            throw new Error('Can only disburse approved applications');
        }
        const previousStatus = this.props.status;
        this.props.status = application_status_vo_1.ApplicationStatus.disbursed();
        this.props.updatedAt = new Date();
        this.addDomainEvent(new status_changed_event_1.StatusChangedEvent(this.props.id, previousStatus.getValue(), this.props.status.getValue()));
    }
    setBankData(data) {
        this.props.bankData = data;
        this.props.updatedAt = new Date();
    }
    canBeApproved() {
        return ((this.props.status.isInRiskEvaluation() ||
            this.props.status.isInAdditionalReview()) &&
            this.props.riskScore !== null &&
            this.props.riskLevel !== 'HIGH');
    }
    canBeRejected() {
        return (!this.props.status.isApproved() &&
            !this.props.status.isRejected() &&
            !this.props.status.isDisbursed());
    }
    getDebtToIncomeRatio() {
        const monthly = this.props.requestedAmount.getValue() / 12;
        return monthly / this.props.monthlyIncome.getValue();
    }
    get id() {
        return this.props.id;
    }
    get country() {
        return this.props.country;
    }
    get fullName() {
        return this.props.fullName;
    }
    get email() {
        return this.props.email;
    }
    get phone() {
        return this.props.phone;
    }
    get documentNumber() {
        return this.props.documentNumber;
    }
    get requestedAmount() {
        return this.props.requestedAmount;
    }
    get monthlyIncome() {
        return this.props.monthlyIncome;
    }
    get employmentType() {
        return this.props.employmentType;
    }
    get employmentMonths() {
        return this.props.employmentMonths;
    }
    get status() {
        return this.props.status;
    }
    get riskScore() {
        return this.props.riskScore;
    }
    get riskLevel() {
        return this.props.riskLevel;
    }
    get riskFactors() {
        return this.props.riskFactors;
    }
    get bankData() {
        return this.props.bankData;
    }
    get rejectionReason() {
        return this.props.rejectionReason;
    }
    get createdAt() {
        return this.props.createdAt;
    }
    get updatedAt() {
        return this.props.updatedAt;
    }
    get processedAt() {
        return this.props.processedAt;
    }
    getDomainEvents() {
        return [...this.domainEvents];
    }
    clearDomainEvents() {
        this.domainEvents = [];
    }
    addDomainEvent(event) {
        this.domainEvents.push(event);
    }
}
exports.Application = Application;
//# sourceMappingURL=application.entity.js.map