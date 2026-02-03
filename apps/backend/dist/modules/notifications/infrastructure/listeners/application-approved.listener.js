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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var ApplicationApprovedListener_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationApprovedListener = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const application_approved_event_1 = require("../../../applications/domain/events/application-approved.event");
const notification_service_1 = require("../../application/services/notification.service");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const application_typeorm_entity_1 = require("../../../applications/infrastructure/persistence/typeorm/entities/application.typeorm-entity");
let ApplicationApprovedListener = ApplicationApprovedListener_1 = class ApplicationApprovedListener {
    constructor(notificationService, applicationRepo) {
        this.notificationService = notificationService;
        this.applicationRepo = applicationRepo;
        this.logger = new common_1.Logger(ApplicationApprovedListener_1.name);
    }
    async handleApplicationApproved(event) {
        this.logger.log(`Handling ApplicationApproved for: ${event.applicationId}`);
        try {
            const application = await this.applicationRepo.findOne({
                where: { id: event.applicationId },
            });
            if (!application) {
                this.logger.error(`Application not found: ${event.applicationId}`);
                return;
            }
            await this.notificationService.notifyApplicationApproved(application.email, event.applicationId, event.approvedAmount);
            this.logger.log(`Notification sent for approved application: ${event.applicationId}`);
        }
        catch (error) {
            this.logger.error(`Error sending notification: ${error.message}`, error.stack);
        }
    }
};
exports.ApplicationApprovedListener = ApplicationApprovedListener;
__decorate([
    (0, event_emitter_1.OnEvent)('ApplicationApproved'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [application_approved_event_1.ApplicationApprovedEvent]),
    __metadata("design:returntype", Promise)
], ApplicationApprovedListener.prototype, "handleApplicationApproved", null);
exports.ApplicationApprovedListener = ApplicationApprovedListener = ApplicationApprovedListener_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, typeorm_1.InjectRepository)(application_typeorm_entity_1.ApplicationTypeOrmEntity)),
    __metadata("design:paramtypes", [notification_service_1.NotificationService,
        typeorm_2.Repository])
], ApplicationApprovedListener);
//# sourceMappingURL=application-approved.listener.js.map