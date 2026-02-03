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
export declare class WebhooksService {
    private readonly configService;
    private readonly logger;
    private webhooks;
    constructor(configService: ConfigService);
    registerWebhook(id: string, config: WebhookConfig): void;
    removeWebhook(id: string): void;
    getWebhooks(): Array<{
        id: string;
        url: string;
        events: string[];
    }>;
    dispatch(event: string, data: any): Promise<void>;
    private sendWebhook;
    private generateSignature;
    verifySignature(payload: string, signature: string, secret: string): boolean;
}
