import { ValidatorFactory } from '../factories/validator.factory';
import { DocumentValidationResult, PhoneValidationResult, AmountValidationResult } from '../../domain/validators/country-validator.interface';
export interface FullValidationResult {
    country: {
        code: string;
        name: string;
        currency: string;
    };
    document: DocumentValidationResult;
    phone: PhoneValidationResult;
    amount: AmountValidationResult;
    isValid: boolean;
    errors: string[];
}
export declare class CountryValidationService {
    private readonly validatorFactory;
    constructor(validatorFactory: ValidatorFactory);
    validateDocument(countryCode: string, documentNumber: string): DocumentValidationResult;
    validatePhone(countryCode: string, phone: string): PhoneValidationResult;
    validateAmount(countryCode: string, amount: number): AmountValidationResult;
    validateAll(params: {
        countryCode: string;
        documentNumber: string;
        phone: string;
        amount: number;
    }): FullValidationResult;
    getSupportedDocumentTypes(countryCode: string): string[];
    getSupportedCountries(): Array<{
        code: string;
        name: string;
        currency: string;
        documentTypes: string[];
    }>;
}
