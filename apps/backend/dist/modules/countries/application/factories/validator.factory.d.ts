import { ICountryValidator } from '../../domain/validators/country-validator.interface';
import { SpainValidator } from '../../domain/validators/spain.validator';
import { MexicoValidator } from '../../domain/validators/mexico.validator';
import { PortugalValidator } from '../../domain/validators/portugal.validator';
export declare class ValidatorFactory {
    private readonly spainValidator;
    private readonly mexicoValidator;
    private readonly portugalValidator;
    private validators;
    constructor(spainValidator: SpainValidator, mexicoValidator: MexicoValidator, portugalValidator: PortugalValidator);
    getValidator(countryCode: string): ICountryValidator;
    getSupportedCountries(): string[];
    isCountrySupported(countryCode: string): boolean;
}
