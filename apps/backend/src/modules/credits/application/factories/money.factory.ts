import { Injectable } from '@nestjs/common';
import { CountryValidationService } from '@modules/countries/application/services/country-validation.service';
import { ValidatorFactory } from '@modules/countries/application/factories/validator.factory';
import { Money } from '@modules/credits/domain/value-objects/money.vo';
import { Currency } from '@modules/credits/domain/types/currency';
import { InvalidMoneyOperationException } from '@common/exceptions/domain';

@Injectable()
export class MoneyFactory {
  constructor(
    private readonly countryValidationService: CountryValidationService,
    private readonly validatorFactory: ValidatorFactory,
  ) {}

  createFromCountry(amount: number, countryCode: string): Money {
    const result = this.countryValidationService.validateAmount(countryCode, amount);

    if (!result.isValid) {
      throw new InvalidMoneyOperationException(result.errors.join(', '));
    }

    return Money.create(amount, result.currency as Currency);
  }

  createIncomeFromCountry(amount: number, countryCode: string): Money {
    const validator = this.validatorFactory.getValidator(countryCode);

    if (!Number.isFinite(amount) || amount < 0) {
      throw new InvalidMoneyOperationException('Income must be a positive finite number');
    }

    return Money.createIncome(amount, validator.currency as Currency);
  }
}
