import { ICountryValidator, DocumentValidationResult, PhoneValidationResult, AmountValidationResult } from './country-validator.interface';
export declare class MexicoValidator implements ICountryValidator {
    readonly countryCode = "MX";
    readonly countryName = "Mexico";
    readonly currency = "MXN";
    private readonly MIN_AMOUNT;
    private readonly MAX_AMOUNT;
    validateDocument(documentNumber: string): DocumentValidationResult;
    validatePhone(phone: string): PhoneValidationResult;
    validateAmount(amount: number): AmountValidationResult;
    getSupportedDocumentTypes(): string[];
}
