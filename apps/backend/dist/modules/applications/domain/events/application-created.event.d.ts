export declare class ApplicationCreatedEvent {
    readonly applicationId: string;
    readonly country: string;
    readonly requestedAmount: number;
    readonly currency: string;
    readonly documentNumber: string;
    readonly eventName = "ApplicationCreated";
    readonly occurredAt: Date;
    constructor(applicationId: string, country: string, requestedAmount: number, currency: string, documentNumber: string);
}
