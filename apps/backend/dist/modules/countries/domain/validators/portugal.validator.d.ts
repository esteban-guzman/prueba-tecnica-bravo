import { ICountryValidator, DocumentValidationResult, PhoneValidationResult, AmountValidationResult } from './country-validator.interface';
export declare class PortugalValidator implements ICountryValidator {
    readonly countryCode = "PT";
    readonly countryName = "Portugal";
    readonly currency = "EUR";
    private readonly MIN_AMOUNT;
    private readonly MAX_AMOUNT;
    validateDocument(documentNumber: string): DocumentValidationResult;
    validatePhone(phone: string): PhoneValidationResult;
    validateAmount(amount: number): AmountValidationResult;
    getSupportedDocumentTypes(): string[];
}
