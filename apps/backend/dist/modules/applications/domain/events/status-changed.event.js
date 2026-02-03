"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StatusChangedEvent = void 0;
class StatusChangedEvent {
    constructor(applicationId, previousStatus, newStatus, reason) {
        this.applicationId = applicationId;
        this.previousStatus = previousStatus;
        this.newStatus = newStatus;
        this.reason = reason;
        this.eventName = 'StatusChanged';
        this.occurredAt = new Date();
    }
}
exports.StatusChangedEvent = StatusChangedEvent;
//# sourceMappingURL=status-changed.event.js.map