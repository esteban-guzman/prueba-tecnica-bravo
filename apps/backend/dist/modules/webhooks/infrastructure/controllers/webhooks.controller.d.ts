import { WebhooksService } from '../../application/services/webhooks.service';
declare class RegisterWebhookDto {
    url: string;
    secret: string;
    events: string[];
}
export declare class WebhooksController {
    private readonly webhooksService;
    constructor(webhooksService: WebhooksService);
    getWebhooks(): {
        id: string;
        url: string;
        events: string[];
    }[];
    registerWebhook(dto: RegisterWebhookDto): {
        url: string;
        secret: string;
        events: string[];
        id: string;
    };
    removeWebhook(id: string): {
        removed: boolean;
        id: string;
    };
    getAvailableEvents(): {
        events: string[];
    };
}
export {};
