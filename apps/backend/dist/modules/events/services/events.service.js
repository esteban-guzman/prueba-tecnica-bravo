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
var EventsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventsService = void 0;
const common_1 = require("@nestjs/common");
const events_gateway_1 = require("../gateways/events.gateway");
let EventsService = EventsService_1 = class EventsService {
    constructor(eventsGateway) {
        this.eventsGateway = eventsGateway;
        this.logger = new common_1.Logger(EventsService_1.name);
    }
    async emitToApplication(applicationId, event, data) {
        try {
            this.eventsGateway.emitToApplication(applicationId, event, data);
            this.logger.debug(`Event ${event} emitted to application ${applicationId}`);
        }
        catch (error) {
            this.logger.error(`Error emitting event to application: ${error.message}`);
        }
    }
    async emitToCountry(country, event, data) {
        try {
            this.eventsGateway.emitToCountry(country, event, data);
            this.logger.debug(`Event ${event} emitted to country ${country}`);
        }
        catch (error) {
            this.logger.error(`Error emitting event to country: ${error.message}`);
        }
    }
    async broadcast(event, data) {
        try {
            this.eventsGateway.broadcast(event, data);
            this.logger.debug(`Event ${event} broadcast to all clients`);
        }
        catch (error) {
            this.logger.error(`Error broadcasting event: ${error.message}`);
        }
    }
    async notifyNewApplication(applicationId, country, amount) {
        await this.emitToCountry(country, 'application:new', {
            applicationId,
            country,
            amount,
            timestamp: new Date().toISOString(),
        });
    }
    async notifyStatusChange(applicationId, previousStatus, newStatus) {
        await this.emitToApplication(applicationId, 'application:status-changed', {
            applicationId,
            previousStatus,
            newStatus,
            timestamp: new Date().toISOString(),
        });
    }
    async notifyRiskEvaluation(applicationId, score, level) {
        await this.emitToApplication(applicationId, 'application:risk-evaluated', {
            applicationId,
            score,
            level,
            timestamp: new Date().toISOString(),
        });
    }
};
exports.EventsService = EventsService;
exports.EventsService = EventsService = EventsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [events_gateway_1.EventsGateway])
], EventsService);
//# sourceMappingURL=events.service.js.map