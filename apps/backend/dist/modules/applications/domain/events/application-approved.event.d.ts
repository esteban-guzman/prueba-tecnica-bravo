export declare class ApplicationApprovedEvent {
    readonly applicationId: string;
    readonly country: string;
    readonly approvedAmount: number;
    readonly riskScore: number;
    readonly riskLevel: string;
    readonly eventName = "ApplicationApproved";
    readonly occurredAt: Date;
    constructor(applicationId: string, country: string, approvedAmount: number, riskScore: number, riskLevel: string);
}
