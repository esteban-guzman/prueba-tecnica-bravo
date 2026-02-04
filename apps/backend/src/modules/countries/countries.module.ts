import { Module } from '@nestjs/common';
import { SpainValidator } from './domain/validators/spain.validator';
import { MexicoValidator } from './domain/validators/mexico.validator';
import { PortugalValidator } from './domain/validators/portugal.validator';
import { ValidatorFactory } from './application/factories/validator.factory';
import { GetSupportedCountriesUseCase } from './application/use-cases/get-supported-countries.usecase';
import { GetDocumentTypesUseCase } from './application/use-cases/get-document-types.usecase';
import { ValidateDocumentUseCase } from './application/use-cases/validate-document.usecase';
import { ValidatePhoneUseCase } from './application/use-cases/validate-phone.usecase';
import { ValidateAmountUseCase } from './application/use-cases/validate-amount.usecase';
import { CountryValidationService } from './application/services/country-validation.service';
import { GetSupportedCountriesController } from './infrastructure/controllers/get-supported-countries.controller';
import { GetDocumentTypesController } from './infrastructure/controllers/get-document-types.controller';
import { ValidateDocumentController } from './infrastructure/controllers/validate-document.controller';
import { ValidatePhoneController } from './infrastructure/controllers/validate-phone.controller';
import { ValidateAmountController } from './infrastructure/controllers/validate-amount.controller';
import { ICountryValidator } from './domain/validators/country-validator.interface';

@Module({
  controllers: [
    GetSupportedCountriesController,
    GetDocumentTypesController,
    ValidateDocumentController,
    ValidatePhoneController,
    ValidateAmountController,
  ],
  providers: [
    {
      provide: 'COUNTRY_VALIDATORS',
      useFactory: (...validators: ICountryValidator[]) => validators,
      inject: [SpainValidator, MexicoValidator, PortugalValidator],
    },
    SpainValidator,
    MexicoValidator,
    PortugalValidator,
    ValidatorFactory,
    GetSupportedCountriesUseCase,
    GetDocumentTypesUseCase,
    ValidateDocumentUseCase,
    ValidatePhoneUseCase,
    ValidateAmountUseCase,
    CountryValidationService,
  ],
  exports: [ValidatorFactory, CountryValidationService],
})
export class CountriesModule {}
