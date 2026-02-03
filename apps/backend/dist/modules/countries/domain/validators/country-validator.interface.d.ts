export interface DocumentValidationResult {
    isValid: boolean;
    documentType: string;
    normalizedValue: string;
    errors: string[];
}
export interface PhoneValidationResult {
    isValid: boolean;
    normalizedValue: string;
    errors: string[];
}
export interface AmountValidationResult {
    isValid: boolean;
    currency: string;
    minAmount: number;
    maxAmount: number;
    errors: string[];
}
export interface ICountryValidator {
    readonly countryCode: string;
    readonly countryName: string;
    readonly currency: string;
    validateDocument(documentNumber: string): DocumentValidationResult;
    validatePhone(phone: string): PhoneValidationResult;
    validateAmount(amount: number): AmountValidationResult;
    getSupportedDocumentTypes(): string[];
}
