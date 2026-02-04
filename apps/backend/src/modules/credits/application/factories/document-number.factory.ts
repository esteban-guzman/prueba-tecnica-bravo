import { Injectable, BadRequestException } from '@nestjs/common';
import { CountryValidationService } from '@modules/countries/application/services/country-validation.service';
import { DocumentNumber } from '@modules/credits/domain/value-objects/document-number.vo';

@Injectable()
export class DocumentNumberFactory {
  constructor(private readonly countryValidationService: CountryValidationService) {}

  createFromCountry(value: string, countryCode: string): DocumentNumber {
    const result = this.countryValidationService.validateDocument(countryCode, value);

    if (!result.isValid) {
      throw new BadRequestException({
        message: 'Document validation failed',
        errors: result.errors,
        field: 'documentNumber',
      });
    }

    return DocumentNumber.reconstitute(result.normalizedValue, result.documentType, countryCode);
  }
}
