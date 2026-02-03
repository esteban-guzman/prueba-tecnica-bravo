import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface WebhookPayload {
  event: string;
  timestamp: string;
  data: any;
  signature?: string;
}

export interface WebhookConfig {
  url: string;
  secret: string;
  events: string[];
}

@Injectable()
export class WebhooksService {
  private readonly logger = new Logger(WebhooksService.name);

  private webhooks: Map<string, WebhookConfig> = new Map();

  constructor(private readonly configService: ConfigService) {}

  registerWebhook(id: string, config: WebhookConfig): void {
    this.webhooks.set(id, config);
    this.logger.log(`Webhook registered: ${id} for events: ${config.events.join(', ')}`);
  }

  removeWebhook(id: string): void {
    this.webhooks.delete(id);
    this.logger.log(`Webhook removed: ${id}`);
  }

  getWebhooks(): Array<{ id: string; url: string; events: string[] }> {
    return Array.from(this.webhooks.entries()).map(([id, config]) => ({
      id,
      url: config.url,
      events: config.events,
    }));
  }

  async dispatch(event: string, data: any): Promise<void> {
    const payload: WebhookPayload = {
      event,
      timestamp: new Date().toISOString(),
      data,
    };

    const subscribers = Array.from(this.webhooks.entries()).filter(
      ([, config]) => config.events.includes(event) || config.events.includes('*'),
    );

    if (subscribers.length === 0) {
      this.logger.debug(`No webhooks subscribed to event: ${event}`);
      return;
    }

    await Promise.allSettled(
      subscribers.map(([id, config]) => this.sendWebhook(id, config, payload)),
    );
  }

  private async sendWebhook(
    id: string,
    config: WebhookConfig,
    payload: WebhookPayload,
  ): Promise<void> {
    try {
      const signature = this.generateSignature(payload, config.secret);
      payload.signature = signature;

      this.logger.debug(`Sending webhook ${id} to ${config.url}`);

      this.logger.log(`Webhook ${id} sent: ${payload.event}`);

    } catch (error) {
      this.logger.error(`Error sending webhook ${id}: ${error.message}`);
    }
  }

  private generateSignature(payload: WebhookPayload, secret: string): string {
    const crypto = require('crypto');
    const hmac = crypto.createHmac('sha256', secret);
    hmac.update(JSON.stringify(payload));
    return hmac.digest('hex');
  }

  verifySignature(payload: string, signature: string, secret: string): boolean {
    const crypto = require('crypto');
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(payload)
      .digest('hex');
    return signature === expectedSignature;
  }
}
