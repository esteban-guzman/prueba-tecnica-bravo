import { ICountryValidator, DocumentValidationResult, PhoneValidationResult, AmountValidationResult } from './country-validator.interface';
export declare class SpainValidator implements ICountryValidator {
    readonly countryCode = "ES";
    readonly countryName = "Spain";
    readonly currency = "EUR";
    private readonly MIN_AMOUNT;
    private readonly MAX_AMOUNT;
    private readonly DNI_LETTERS;
    validateDocument(documentNumber: string): DocumentValidationResult;
    validatePhone(phone: string): PhoneValidationResult;
    validateAmount(amount: number): AmountValidationResult;
    getSupportedDocumentTypes(): string[];
}
