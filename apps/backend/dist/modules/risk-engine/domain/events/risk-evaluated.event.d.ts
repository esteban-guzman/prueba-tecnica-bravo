export declare class RiskEvaluatedEvent {
    readonly applicationId: string;
    readonly score: number;
    readonly level: string;
    readonly factors: Record<string, number>;
    readonly recommendation: string;
    readonly eventName = "RiskEvaluated";
    readonly occurredAt: Date;
    constructor(applicationId: string, score: number, level: string, factors: Record<string, number>, recommendation: string);
}
