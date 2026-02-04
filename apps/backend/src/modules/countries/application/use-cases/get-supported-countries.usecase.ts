import { Injectable } from '@nestjs/common';
import { ValidatorFactory } from '../factories/validator.factory';

export interface SupportedCountry {
  code: string;
  name: string;
  currency: string;
  documentTypes: string[];
}

@Injectable()
export class GetSupportedCountriesUseCase {
  constructor(private readonly validatorFactory: ValidatorFactory) {}

  execute(): SupportedCountry[] {
    return this.validatorFactory.getSupportedCountries().map((code) => {
      const validator = this.validatorFactory.getValidator(code);
      return {
        code: validator.countryCode,
        name: validator.countryName,
        currency: validator.currency,
        documentTypes: validator.getSupportedDocumentTypes(),
      };
    });
  }
}
