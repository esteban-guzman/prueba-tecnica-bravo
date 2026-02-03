import { Controller, Get, Query, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiParam } from '@nestjs/swagger';
import { CountryValidationService, FullValidationResult } from '../../application/services/country-validation.service';
import { DocumentValidationResult, PhoneValidationResult, AmountValidationResult } from '../../domain/validators/country-validator.interface';

@ApiTags('countries')
@Controller('countries')
export class CountriesController {
  constructor(private readonly validationService: CountryValidationService) {}

  @Get()
  @ApiOperation({ summary: 'Get list of supported countries' })
  @ApiResponse({
    status: 200,
    description: 'List of supported countries with their details',
  })
  getSupportedCountries() {
    return this.validationService.getSupportedCountries();
  }

  @Get(':countryCode/document-types')
  @ApiOperation({ summary: 'Get supported document types for a country' })
  @ApiParam({ name: 'countryCode', description: 'Country code (ES, MX, PT)' })
  @ApiResponse({
    status: 200,
    description: 'List of supported document types',
  })
  getDocumentTypes(@Param('countryCode') countryCode: string): string[] {
    return this.validationService.getSupportedDocumentTypes(countryCode);
  }

  @Get('validate/document')
  @ApiOperation({ summary: 'Validate a document number' })
  @ApiQuery({ name: 'country', description: 'Country code' })
  @ApiQuery({ name: 'document', description: 'Document number to validate' })
  @ApiResponse({
    status: 200,
    description: 'Document validation result',
  })
  validateDocument(
    @Query('country') country: string,
    @Query('document') document: string,
  ): DocumentValidationResult {
    return this.validationService.validateDocument(country, document);
  }

  @Get('validate/phone')
  @ApiOperation({ summary: 'Validate a phone number' })
  @ApiQuery({ name: 'country', description: 'Country code' })
  @ApiQuery({ name: 'phone', description: 'Phone number to validate' })
  @ApiResponse({
    status: 200,
    description: 'Phone validation result',
  })
  validatePhone(
    @Query('country') country: string,
    @Query('phone') phone: string,
  ): PhoneValidationResult {
    return this.validationService.validatePhone(country, phone);
  }

  @Get('validate/amount')
  @ApiOperation({ summary: 'Validate an amount' })
  @ApiQuery({ name: 'country', description: 'Country code' })
  @ApiQuery({ name: 'amount', description: 'Amount to validate' })
  @ApiResponse({
    status: 200,
    description: 'Amount validation result',
  })
  validateAmount(
    @Query('country') country: string,
    @Query('amount') amount: number,
  ): AmountValidationResult {
    return this.validationService.validateAmount(country, amount);
  }

  @Get('validate')
  @ApiOperation({ summary: 'Validate all fields at once' })
  @ApiQuery({ name: 'country', description: 'Country code' })
  @ApiQuery({ name: 'document', description: 'Document number' })
  @ApiQuery({ name: 'phone', description: 'Phone number' })
  @ApiQuery({ name: 'amount', description: 'Amount' })
  @ApiResponse({
    status: 200,
    description: 'Full validation result',
  })
  validateAll(
    @Query('country') country: string,
    @Query('document') document: string,
    @Query('phone') phone: string,
    @Query('amount') amount: number,
  ): FullValidationResult {
    return this.validationService.validateAll({
      countryCode: country,
      documentNumber: document,
      phone,
      amount,
    });
  }
}
