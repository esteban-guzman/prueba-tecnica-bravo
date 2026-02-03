"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StatusHistory = void 0;
class StatusHistory {
    constructor(props) {
        this.props = props;
    }
    static create(params) {
        return new StatusHistory({
            id: crypto.randomUUID(),
            applicationId: params.applicationId,
            previousStatus: params.previousStatus,
            newStatus: params.newStatus,
            reason: params.reason || null,
            changedBy: params.changedBy || null,
            changedAt: new Date(),
        });
    }
    static reconstitute(props) {
        return new StatusHistory(props);
    }
    get id() {
        return this.props.id;
    }
    get applicationId() {
        return this.props.applicationId;
    }
    get previousStatus() {
        return this.props.previousStatus;
    }
    get newStatus() {
        return this.props.newStatus;
    }
    get reason() {
        return this.props.reason;
    }
    get changedBy() {
        return this.props.changedBy;
    }
    get changedAt() {
        return this.props.changedAt;
    }
}
exports.StatusHistory = StatusHistory;
//# sourceMappingURL=status-history.entity.js.map