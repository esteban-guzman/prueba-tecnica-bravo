export interface StatusHistoryProps {
    id: string;
    applicationId: string;
    previousStatus: string;
    newStatus: string;
    reason: string | null;
    changedBy: string | null;
    changedAt: Date;
}
export declare class StatusHistory {
    private readonly props;
    private constructor();
    static create(params: {
        applicationId: string;
        previousStatus: string;
        newStatus: string;
        reason?: string;
        changedBy?: string;
    }): StatusHistory;
    static reconstitute(props: StatusHistoryProps): StatusHistory;
    get id(): string;
    get applicationId(): string;
    get previousStatus(): string;
    get newStatus(): string;
    get reason(): string | null;
    get changedBy(): string | null;
    get changedAt(): Date;
}
