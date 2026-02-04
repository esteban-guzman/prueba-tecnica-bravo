import { Injectable, Logger } from '@nestjs/common';
import * as crypto from 'crypto';
import * as http from 'http';
import * as https from 'https';
import { URL } from 'url';

export interface WebhookPayload {
  event: string;
  timestamp: string;
  data: unknown;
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

  async dispatch(event: string, data: unknown): Promise<void> {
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

    await Promise.allSettled(subscribers.map(([id, config]) => this.sendWebhook(id, config, payload)));
  }

  private async sendWebhook(id: string, config: WebhookConfig, payload: WebhookPayload): Promise<void> {
    try {
      const signature = this.generateSignature(payload, config.secret);
      const payloadWithSignature = { ...payload, signature };

      this.logger.debug(`Sending webhook ${id} to ${config.url}`);

      await this.sendHttpRequest(config.url, payloadWithSignature, signature);

      this.logger.log(`Webhook ${id} sent successfully: ${payload.event}`);
    } catch (error) {
      this.logger.error(`Error sending webhook ${id}: ${error.message}`, error.stack);
      throw error;
    }
  }

  private async sendHttpRequest(url: string, payload: WebhookPayload, signature: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const urlObj = new URL(url);
      const isHttps = urlObj.protocol === 'https:';
      const httpModule = isHttps ? https : http;

      const payloadString = JSON.stringify(payload);
      const options = {
        hostname: urlObj.hostname,
        port: urlObj.port || (isHttps ? 443 : 80),
        path: urlObj.pathname + urlObj.search,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payloadString),
          'X-Webhook-Signature': signature,
        },
        timeout: 5000,
      };

      const req = httpModule.request(options, (res) => {
        let responseData = '';

        res.on('data', (chunk) => {
          responseData += chunk;
        });

        res.on('end', () => {
          if (res.statusCode && res.statusCode >= 200 && res.statusCode < 300) {
            resolve();
          } else {
            reject(
              new Error(`Webhook request failed with status ${res.statusCode}: ${responseData.substring(0, 200)}`),
            );
          }
        });
      });

      req.on('error', (error) => {
        reject(new Error(`Webhook request error: ${error.message}`));
      });

      req.on('timeout', () => {
        req.destroy();
        reject(new Error('Webhook request timeout'));
      });

      req.write(payloadString);
      req.end();
    });
  }

  private generateSignature(payload: WebhookPayload, secret: string): string {
    const hmac = crypto.createHmac('sha256', secret);
    hmac.update(JSON.stringify(payload));
    return hmac.digest('hex');
  }

  verifySignature(payload: string, signature: string, secret: string): boolean {
    const expectedSignature = crypto.createHmac('sha256', secret).update(payload).digest('hex');
    return signature === expectedSignature;
  }
}
