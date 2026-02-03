import { RiskEvaluatedEvent } from '../../../risk-engine/domain/events/risk-evaluated.event';
import { NotificationService } from '../../application/services/notification.service';
export declare class RiskEvaluatedListener {
    private readonly notificationService;
    private readonly logger;
    constructor(notificationService: NotificationService);
    handleRiskEvaluated(event: RiskEvaluatedEvent): Promise<void>;
}
