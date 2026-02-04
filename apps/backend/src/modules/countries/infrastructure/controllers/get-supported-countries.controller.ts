import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import {
  GetSupportedCountriesUseCase,
  SupportedCountry,
} from '@modules/countries/application/use-cases/get-supported-countries.usecase';

@ApiTags('countries')
@Controller('countries')
export class GetSupportedCountriesController {
  constructor(private readonly getSupportedCountriesUseCase: GetSupportedCountriesUseCase) {}

  @Get()
  @ApiOperation({ summary: 'Get list of supported countries' })
  @ApiResponse({
    status: 200,
    description: 'List of supported countries with their details',
  })
  getSupportedCountries(): SupportedCountry[] {
    return this.getSupportedCountriesUseCase.execute();
  }
}
