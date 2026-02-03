import { Module } from '@nestjs/common';
import { SpainValidator } from './domain/validators/spain.validator';
import { MexicoValidator } from './domain/validators/mexico.validator';
import { PortugalValidator } from './domain/validators/portugal.validator';
import { ValidatorFactory } from './application/factories/validator.factory';
import { CountryValidationService } from './application/services/country-validation.service';
import { CountriesController } from './infrastructure/controllers/countries.controller';

@Module({
  controllers: [CountriesController],
  providers: [
    SpainValidator,
    MexicoValidator,
    PortugalValidator,
    ValidatorFactory,
    CountryValidationService,
  ],
  exports: [ValidatorFactory, CountryValidationService],
})
export class CountriesModule {}
