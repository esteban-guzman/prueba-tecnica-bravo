import { Injectable } from '@nestjs/common';
import { ValidatorFactory } from '../factories/validator.factory';
import { AmountValidationResult } from '@modules/countries/domain/validators/country-validator.interface';

@Injectable()
export class ValidateAmountUseCase {
  constructor(private readonly validatorFactory: ValidatorFactory) {}

  execute(countryCode: string, amount: number): AmountValidationResult {
    const validator = this.validatorFactory.getValidator(countryCode);
    return validator.validateAmount(amount);
  }
}
