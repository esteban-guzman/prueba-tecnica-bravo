import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiBearerAuth } from '@nestjs/swagger';
import { CheckDocumentExistsUseCase } from '@modules/credits/application/use-cases/check-document-exists.usecase';
import { JwtAuthGuard } from '@modules/auth/infrastructure/guards/jwt-auth.guard';

@ApiTags('credits')
@Controller('credits')
export class CheckDocumentExistsController {
  constructor(private readonly checkDocumentExistsUseCase: CheckDocumentExistsUseCase) {}

  @Get('check/document')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Check if document number already exists' })
  @ApiQuery({ name: 'documentNumber', description: 'Document number to check' })
  @ApiQuery({ name: 'country', description: 'Country code' })
  @ApiResponse({
    status: 200,
    description: 'Document existence check result',
    schema: {
      type: 'object',
      properties: {
        exists: { type: 'boolean' },
      },
    },
  })
  async checkDocument(
    @Query('documentNumber') documentNumber: string,
    @Query('country') country: string,
  ): Promise<{ exists: boolean }> {
    return this.checkDocumentExistsUseCase.execute(documentNumber, country);
  }
}
