import { CountryValidationService, FullValidationResult } from '../../application/services/country-validation.service';
import { DocumentValidationResult, PhoneValidationResult, AmountValidationResult } from '../../domain/validators/country-validator.interface';
export declare class CountriesController {
    private readonly validationService;
    constructor(validationService: CountryValidationService);
    getSupportedCountries(): {
        code: string;
        name: string;
        currency: string;
        documentTypes: string[];
    }[];
    getDocumentTypes(countryCode: string): string[];
    validateDocument(country: string, document: string): DocumentValidationResult;
    validatePhone(country: string, phone: string): PhoneValidationResult;
    validateAmount(country: string, amount: number): AmountValidationResult;
    validateAll(country: string, document: string, phone: string, amount: number): FullValidationResult;
}
