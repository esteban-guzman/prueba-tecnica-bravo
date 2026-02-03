export declare class DocumentNumber {
    private readonly value;
    private readonly type;
    private readonly country;
    private constructor();
    static fromSpain(dni: string): DocumentNumber;
    static fromMexico(curp: string): DocumentNumber;
    static fromPortugal(nif: string): DocumentNumber;
    static fromCountry(value: string, country: string): DocumentNumber;
    static reconstitute(value: string, type: string, country: string): DocumentNumber;
    private static isValidSpanishDNI;
    private static isValidMexicanCURP;
    private static isValidPortugueseNIF;
    getValue(): string;
    getType(): string;
    getCountry(): string;
    equals(other: DocumentNumber): boolean;
    toString(): string;
}
