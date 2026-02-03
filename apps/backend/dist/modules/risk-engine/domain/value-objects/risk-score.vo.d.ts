export declare class RiskScore {
    private readonly value;
    private static readonly MIN_SCORE;
    private static readonly MAX_SCORE;
    private constructor();
    static create(rawScore: number): RiskScore;
    static fromValue(value: number): RiskScore;
    getValue(): number;
    isExcellent(): boolean;
    isGood(): boolean;
    isFair(): boolean;
    isPoor(): boolean;
    getPercentile(): number;
    toString(): string;
}
