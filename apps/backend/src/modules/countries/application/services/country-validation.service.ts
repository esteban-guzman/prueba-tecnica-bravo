import { Injectable } from '@nestjs/common';
import {
  DocumentValidationResult,
  PhoneValidationResult,
  AmountValidationResult,
} from '@modules/countries/domain/validators/country-validator.interface';
import { ValidateDocumentUseCase } from '../use-cases/validate-document.usecase';
import { ValidatePhoneUseCase } from '../use-cases/validate-phone.usecase';
import { ValidateAmountUseCase } from '../use-cases/validate-amount.usecase';
import { GetDocumentTypesUseCase } from '../use-cases/get-document-types.usecase';
import { GetSupportedCountriesUseCase } from '../use-cases/get-supported-countries.usecase';

@Injectable()
export class CountryValidationService {
  constructor(
    private readonly validateDocumentUseCase: ValidateDocumentUseCase,
    private readonly validatePhoneUseCase: ValidatePhoneUseCase,
    private readonly validateAmountUseCase: ValidateAmountUseCase,
    private readonly getDocumentTypesUseCase: GetDocumentTypesUseCase,
    private readonly getSupportedCountriesUseCase: GetSupportedCountriesUseCase,
  ) {}

  validateDocument(countryCode: string, documentNumber: string): DocumentValidationResult {
    return this.validateDocumentUseCase.execute(countryCode, documentNumber);
  }

  validatePhone(countryCode: string, phone: string): PhoneValidationResult {
    return this.validatePhoneUseCase.execute(countryCode, phone);
  }

  validateAmount(countryCode: string, amount: number): AmountValidationResult {
    return this.validateAmountUseCase.execute(countryCode, amount);
  }

  getSupportedDocumentTypes(countryCode: string): string[] {
    return this.getDocumentTypesUseCase.execute(countryCode);
  }

  getSupportedCountries(): Array<{
    code: string;
    name: string;
    currency: string;
    documentTypes: string[];
  }> {
    return this.getSupportedCountriesUseCase.execute();
  }
}
