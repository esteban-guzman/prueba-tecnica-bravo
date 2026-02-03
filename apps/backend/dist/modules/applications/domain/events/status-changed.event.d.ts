export declare class StatusChangedEvent {
    readonly applicationId: string;
    readonly previousStatus: string;
    readonly newStatus: string;
    readonly reason?: string | undefined;
    readonly eventName = "StatusChanged";
    readonly occurredAt: Date;
    constructor(applicationId: string, previousStatus: string, newStatus: string, reason?: string | undefined);
}
