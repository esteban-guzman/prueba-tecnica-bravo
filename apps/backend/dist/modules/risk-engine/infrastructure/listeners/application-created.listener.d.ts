import { ApplicationCreatedEvent } from '../../../applications/domain/events/application-created.event';
import { RiskEngineService } from '../../application/services/risk-engine.service';
export declare class RiskEngineApplicationCreatedListener {
    private readonly riskEngine;
    private readonly logger;
    constructor(riskEngine: RiskEngineService);
    handleApplicationCreated(event: ApplicationCreatedEvent): Promise<void>;
}
