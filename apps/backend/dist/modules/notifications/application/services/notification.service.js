"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var NotificationService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationService = void 0;
const common_1 = require("@nestjs/common");
let NotificationService = NotificationService_1 = class NotificationService {
    constructor() {
        this.logger = new common_1.Logger(NotificationService_1.name);
    }
    async sendEmail(payload) {
        this.logger.log(`Sending email to: ${payload.recipient}`);
        this.logger.debug(`Subject: ${payload.subject}`);
        this.logger.log(`Email sent successfully to ${payload.recipient}`);
    }
    async sendSms(payload) {
        this.logger.log(`Sending SMS to: ${payload.recipient}`);
        this.logger.log(`SMS sent successfully to ${payload.recipient}`);
    }
    async send(type, payload) {
        if (type === 'email' || type === 'both') {
            await this.sendEmail(payload);
        }
        if (type === 'sms' || type === 'both') {
            await this.sendSms(payload);
        }
    }
    async notifyApplicationCreated(email, applicationId) {
        await this.sendEmail({
            recipient: email,
            subject: 'Application Received',
            message: `Your credit application ${applicationId} has been received and is being processed.`,
            templateId: 'application-created',
            data: { applicationId },
        });
    }
    async notifyApplicationApproved(email, applicationId, amount) {
        await this.send('both', {
            recipient: email,
            subject: 'Application Approved!',
            message: `Congratulations! Your credit application ${applicationId} has been approved for ${amount}.`,
            templateId: 'application-approved',
            data: { applicationId, amount },
        });
    }
    async notifyApplicationRejected(email, applicationId, reason) {
        await this.sendEmail({
            recipient: email,
            subject: 'Application Update',
            message: `Your credit application ${applicationId} could not be approved at this time.${reason ? ` Reason: ${reason}` : ''}`,
            templateId: 'application-rejected',
            data: { applicationId, reason },
        });
    }
    async notifyRiskEvaluationCompleted(applicationId, score, level) {
        this.logger.log(`Risk evaluation completed for ${applicationId}: Score=${score}, Level=${level}`);
    }
};
exports.NotificationService = NotificationService;
exports.NotificationService = NotificationService = NotificationService_1 = __decorate([
    (0, common_1.Injectable)()
], NotificationService);
//# sourceMappingURL=notification.service.js.map