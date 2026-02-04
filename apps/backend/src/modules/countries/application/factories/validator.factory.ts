import { Injectable, BadRequestException, Inject } from '@nestjs/common';
import { ICountryValidator } from '@modules/countries/domain/validators/country-validator.interface';

@Injectable()
export class ValidatorFactory {
  private validators: Map<string, ICountryValidator>;

  constructor(@Inject('COUNTRY_VALIDATORS') private readonly validatorsList: ICountryValidator[]) {
    this.validators = new Map(this.validatorsList.map((v) => [v.countryCode.toUpperCase(), v]));
  }

  getValidator(countryCode: string): ICountryValidator {
    const validator = this.validators.get(countryCode.toUpperCase());

    if (!validator) {
      throw new BadRequestException(
        `Country ${countryCode} is not supported. Supported countries: ${this.getSupportedCountries().join(', ')}`,
      );
    }

    return validator;
  }

  getSupportedCountries(): string[] {
    return Array.from(this.validators.keys());
  }

  isCountrySupported(countryCode: string): boolean {
    return this.validators.has(countryCode.toUpperCase());
  }
}
