import { Injectable } from '@nestjs/common';
import { ValidatorFactory } from '../factories/validator.factory';
import {
  DocumentValidationResult,
  PhoneValidationResult,
  AmountValidationResult,
} from '../../domain/validators/country-validator.interface';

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

@Injectable()
export class CountryValidationService {
  constructor(private readonly validatorFactory: ValidatorFactory) {}

  validateDocument(
    countryCode: string,
    documentNumber: string,
  ): DocumentValidationResult {
    const validator = this.validatorFactory.getValidator(countryCode);
    return validator.validateDocument(documentNumber);
  }

  validatePhone(countryCode: string, phone: string): PhoneValidationResult {
    const validator = this.validatorFactory.getValidator(countryCode);
    return validator.validatePhone(phone);
  }

  validateAmount(countryCode: string, amount: number): AmountValidationResult {
    const validator = this.validatorFactory.getValidator(countryCode);
    return validator.validateAmount(amount);
  }

  validateAll(params: {
    countryCode: string;
    documentNumber: string;
    phone: string;
    amount: number;
  }): FullValidationResult {
    const validator = this.validatorFactory.getValidator(params.countryCode);

    const document = validator.validateDocument(params.documentNumber);
    const phone = validator.validatePhone(params.phone);
    const amount = validator.validateAmount(params.amount);

    const allErrors = [
      ...document.errors.map((e) => `Document: ${e}`),
      ...phone.errors.map((e) => `Phone: ${e}`),
      ...amount.errors.map((e) => `Amount: ${e}`),
    ];

    return {
      country: {
        code: validator.countryCode,
        name: validator.countryName,
        currency: validator.currency,
      },
      document,
      phone,
      amount,
      isValid: document.isValid && phone.isValid && amount.isValid,
      errors: allErrors,
    };
  }

  getSupportedDocumentTypes(countryCode: string): string[] {
    const validator = this.validatorFactory.getValidator(countryCode);
    return validator.getSupportedDocumentTypes();
  }

  getSupportedCountries(): Array<{
    code: string;
    name: string;
    currency: string;
    documentTypes: string[];
  }> {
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
