import { EventsGateway } from '../gateways/events.gateway';
export declare class EventsService {
    private readonly eventsGateway;
    private readonly logger;
    constructor(eventsGateway: EventsGateway);
    emitToApplication(applicationId: string, event: string, data: any): Promise<void>;
    emitToCountry(country: string, event: string, data: any): Promise<void>;
    broadcast(event: string, data: any): Promise<void>;
    notifyNewApplication(applicationId: string, country: string, amount: number): Promise<void>;
    notifyStatusChange(applicationId: string, previousStatus: string, newStatus: string): Promise<void>;
    notifyRiskEvaluation(applicationId: string, score: number, level: string): Promise<void>;
}
