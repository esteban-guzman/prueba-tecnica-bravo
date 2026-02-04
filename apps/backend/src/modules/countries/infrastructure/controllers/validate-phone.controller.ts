import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { ValidatePhoneUseCase } from '@modules/countries/application/use-cases/validate-phone.usecase';
import { PhoneValidationResult } from '@modules/countries/domain/validators/country-validator.interface';

@ApiTags('countries')
@Controller('countries')
export class ValidatePhoneController {
  constructor(private readonly validatePhoneUseCase: ValidatePhoneUseCase) {}

  @Get('validate/phone')
  @ApiOperation({ summary: 'Validate a phone number' })
  @ApiQuery({ name: 'country', description: 'Country code' })
  @ApiQuery({ name: 'phone', description: 'Phone number to validate' })
  @ApiResponse({
    status: 200,
    description: 'Phone validation result',
  })
  validatePhone(@Query('country') country: string, @Query('phone') phone: string): PhoneValidationResult {
    return this.validatePhoneUseCase.execute(country, phone);
  }
}
