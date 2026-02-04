import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { GetDocumentTypesUseCase } from '@modules/countries/application/use-cases/get-document-types.usecase';

@ApiTags('countries')
@Controller('countries')
export class GetDocumentTypesController {
  constructor(private readonly getDocumentTypesUseCase: GetDocumentTypesUseCase) {}

  @Get(':countryCode/document-types')
  @ApiOperation({ summary: 'Get supported document types for a country' })
  @ApiParam({ name: 'countryCode', description: 'Country code (ES, MX, PT)' })
  @ApiResponse({
    status: 200,
    description: 'List of supported document types',
  })
  getDocumentTypes(@Param('countryCode') countryCode: string): string[] {
    return this.getDocumentTypesUseCase.execute(countryCode);
  }
}
