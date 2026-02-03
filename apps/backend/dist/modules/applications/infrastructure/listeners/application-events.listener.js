"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var ApplicationEventsListener_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationEventsListener = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const application_created_event_1 = require("../../domain/events/application-created.event");
const status_changed_event_1 = require("../../domain/events/status-changed.event");
const events_service_1 = require("../../../events/services/events.service");
let ApplicationEventsListener = ApplicationEventsListener_1 = class ApplicationEventsListener {
    constructor(eventsService) {
        this.eventsService = eventsService;
        this.logger = new common_1.Logger(ApplicationEventsListener_1.name);
    }
    async handleApplicationCreated(event) {
        this.logger.log(`Application created: ${event.applicationId} (${event.country})`);
        await this.eventsService.emitToCountry(event.country, 'application:created', {
            applicationId: event.applicationId,
            country: event.country,
            requestedAmount: event.requestedAmount,
            currency: event.currency,
            timestamp: event.occurredAt.toISOString(),
        });
    }
    async handleStatusChanged(event) {
        this.logger.log(`Status changed for ${event.applicationId}: ${event.previousStatus} -> ${event.newStatus}`);
        await this.eventsService.emitToApplication(event.applicationId, 'application:status-changed', {
            applicationId: event.applicationId,
            previousStatus: event.previousStatus,
            newStatus: event.newStatus,
            reason: event.reason,
            timestamp: event.occurredAt.toISOString(),
        });
    }
};
exports.ApplicationEventsListener = ApplicationEventsListener;
__decorate([
    (0, event_emitter_1.OnEvent)('ApplicationCreated'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [application_created_event_1.ApplicationCreatedEvent]),
    __metadata("design:returntype", Promise)
], ApplicationEventsListener.prototype, "handleApplicationCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)('StatusChanged'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [status_changed_event_1.StatusChangedEvent]),
    __metadata("design:returntype", Promise)
], ApplicationEventsListener.prototype, "handleStatusChanged", null);
exports.ApplicationEventsListener = ApplicationEventsListener = ApplicationEventsListener_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [events_service_1.EventsService])
], ApplicationEventsListener);
//# sourceMappingURL=application-events.listener.js.map