export declare enum RiskLevelValue {
    LOW = "LOW",
    MEDIUM = "MEDIUM",
    HIGH = "HIGH"
}
export declare class RiskLevel {
    private readonly value;
    private constructor();
    static low(): RiskLevel;
    static medium(): RiskLevel;
    static high(): RiskLevel;
    static fromScore(score: number, lowThreshold: number, mediumThreshold: number): RiskLevel;
    static fromString(value: string): RiskLevel;
    getValue(): RiskLevelValue;
    isLow(): boolean;
    isMedium(): boolean;
    isHigh(): boolean;
    getRecommendation(): string;
    getColor(): string;
    toString(): string;
}
