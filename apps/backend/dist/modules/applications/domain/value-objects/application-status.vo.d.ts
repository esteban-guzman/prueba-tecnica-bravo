export declare enum ApplicationStatusValue {
    PENDING = "PENDING",
    RISK_EVALUATION = "RISK_EVALUATION",
    ADDITIONAL_REVIEW = "ADDITIONAL_REVIEW",
    APPROVED = "APPROVED",
    REJECTED = "REJECTED",
    CANCELLED = "CANCELLED",
    DISBURSED = "DISBURSED"
}
export declare class ApplicationStatus {
    private readonly value;
    private constructor();
    static pending(): ApplicationStatus;
    static riskEvaluation(): ApplicationStatus;
    static additionalReview(): ApplicationStatus;
    static approved(): ApplicationStatus;
    static rejected(): ApplicationStatus;
    static cancelled(): ApplicationStatus;
    static disbursed(): ApplicationStatus;
    static fromString(value: string): ApplicationStatus;
    getValue(): ApplicationStatusValue;
    isPending(): boolean;
    isInRiskEvaluation(): boolean;
    isInAdditionalReview(): boolean;
    isApproved(): boolean;
    isRejected(): boolean;
    isCancelled(): boolean;
    isDisbursed(): boolean;
    isTerminal(): boolean;
    canTransitionTo(target: ApplicationStatus): boolean;
    transitionTo(target: ApplicationStatus): ApplicationStatus;
    equals(other: ApplicationStatus): boolean;
    toString(): string;
}
