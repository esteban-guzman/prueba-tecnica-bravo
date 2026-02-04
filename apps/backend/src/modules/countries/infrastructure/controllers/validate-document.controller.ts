import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { ValidateDocumentUseCase } from '@modules/countries/application/use-cases/validate-document.usecase';
import { DocumentValidationResult } from '@modules/countries/domain/validators/country-validator.interface';

@ApiTags('countries')
@Controller('countries')
export class ValidateDocumentController {
  constructor(private readonly validateDocumentUseCase: ValidateDocumentUseCase) {}

  @Get('validate/document')
  @ApiOperation({ summary: 'Validate a document number' })
  @ApiQuery({ name: 'country', description: 'Country code' })
  @ApiQuery({ name: 'document', description: 'Document number to validate' })
  @ApiResponse({
    status: 200,
    description: 'Document validation result',
  })
  validateDocument(@Query('country') country: string, @Query('document') document: string): DocumentValidationResult {
    return this.validateDocumentUseCase.execute(country, document);
  }
}
