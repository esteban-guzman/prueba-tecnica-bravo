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
var WebhooksService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebhooksService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
let WebhooksService = WebhooksService_1 = class WebhooksService {
    constructor(configService) {
        this.configService = configService;
        this.logger = new common_1.Logger(WebhooksService_1.name);
        this.webhooks = new Map();
    }
    registerWebhook(id, config) {
        this.webhooks.set(id, config);
        this.logger.log(`Webhook registered: ${id} for events: ${config.events.join(', ')}`);
    }
    removeWebhook(id) {
        this.webhooks.delete(id);
        this.logger.log(`Webhook removed: ${id}`);
    }
    getWebhooks() {
        return Array.from(this.webhooks.entries()).map(([id, config]) => ({
            id,
            url: config.url,
            events: config.events,
        }));
    }
    async dispatch(event, data) {
        const payload = {
            event,
            timestamp: new Date().toISOString(),
            data,
        };
        const subscribers = Array.from(this.webhooks.entries()).filter(([, config]) => config.events.includes(event) || config.events.includes('*'));
        if (subscribers.length === 0) {
            this.logger.debug(`No webhooks subscribed to event: ${event}`);
            return;
        }
        await Promise.allSettled(subscribers.map(([id, config]) => this.sendWebhook(id, config, payload)));
    }
    async sendWebhook(id, config, payload) {
        try {
            const signature = this.generateSignature(payload, config.secret);
            payload.signature = signature;
            this.logger.debug(`Sending webhook ${id} to ${config.url}`);
            this.logger.log(`Webhook ${id} sent: ${payload.event}`);
        }
        catch (error) {
            this.logger.error(`Error sending webhook ${id}: ${error.message}`);
        }
    }
    generateSignature(payload, secret) {
        const crypto = require('crypto');
        const hmac = crypto.createHmac('sha256', secret);
        hmac.update(JSON.stringify(payload));
        return hmac.digest('hex');
    }
    verifySignature(payload, signature, secret) {
        const crypto = require('crypto');
        const expectedSignature = crypto
            .createHmac('sha256', secret)
            .update(payload)
            .digest('hex');
        return signature === expectedSignature;
    }
};
exports.WebhooksService = WebhooksService;
exports.WebhooksService = WebhooksService = WebhooksService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], WebhooksService);
//# sourceMappingURL=webhooks.service.js.map