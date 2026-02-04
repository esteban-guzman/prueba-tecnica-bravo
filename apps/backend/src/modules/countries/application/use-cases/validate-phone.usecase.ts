import { Injectable } from '@nestjs/common';
import { ValidatorFactory } from '../factories/validator.factory';
import { PhoneValidationResult } from '@modules/countries/domain/validators/country-validator.interface';

@Injectable()
export class ValidatePhoneUseCase {
  constructor(private readonly validatorFactory: ValidatorFactory) {}

  execute(countryCode: string, phone: string): PhoneValidationResult {
    const validator = this.validatorFactory.getValidator(countryCode);
    return validator.validatePhone(phone);
  }
}
