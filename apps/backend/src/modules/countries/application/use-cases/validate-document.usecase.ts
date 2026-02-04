import { Injectable } from '@nestjs/common';
import { ValidatorFactory } from '../factories/validator.factory';
import { DocumentValidationResult } from '@modules/countries/domain/validators/country-validator.interface';

@Injectable()
export class ValidateDocumentUseCase {
  constructor(private readonly validatorFactory: ValidatorFactory) {}

  execute(countryCode: string, documentNumber: string): DocumentValidationResult {
    const validator = this.validatorFactory.getValidator(countryCode);
    return validator.validateDocument(documentNumber);
  }
}
