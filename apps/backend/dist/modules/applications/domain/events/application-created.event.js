"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationCreatedEvent = void 0;
class ApplicationCreatedEvent {
    constructor(applicationId, country, requestedAmount, currency, documentNumber) {
        this.applicationId = applicationId;
        this.country = country;
        this.requestedAmount = requestedAmount;
        this.currency = currency;
        this.documentNumber = documentNumber;
        this.eventName = 'ApplicationCreated';
        this.occurredAt = new Date();
    }
}
exports.ApplicationCreatedEvent = ApplicationCreatedEvent;
//# sourceMappingURL=application-created.event.js.map