import { Injectable } from '@nestjs/common';
import { ValidatorFactory } from '../factories/validator.factory';

@Injectable()
export class GetDocumentTypesUseCase {
  constructor(private readonly validatorFactory: ValidatorFactory) {}

  execute(countryCode: string): string[] {
    const validator = this.validatorFactory.getValidator(countryCode);
    return validator.getSupportedDocumentTypes();
  }
}
