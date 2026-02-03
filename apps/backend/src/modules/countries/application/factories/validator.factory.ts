import { Injectable, BadRequestException } from '@nestjs/common';
import { ICountryValidator } from '../../domain/validators/country-validator.interface';
import { SpainValidator } from '../../domain/validators/spain.validator';
import { MexicoValidator } from '../../domain/validators/mexico.validator';
import { PortugalValidator } from '../../domain/validators/portugal.validator';

@Injectable()
export class ValidatorFactory {
  private validators: Map<string, ICountryValidator>;

  constructor(
    private readonly spainValidator: SpainValidator,
    private readonly mexicoValidator: MexicoValidator,
    private readonly portugalValidator: PortugalValidator,
  ) {
    this.validators = new Map<string, ICountryValidator>([
      ['ES', this.spainValidator],
      ['MX', this.mexicoValidator],
      ['PT', this.portugalValidator],
    ] as [string, ICountryValidator][]);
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
