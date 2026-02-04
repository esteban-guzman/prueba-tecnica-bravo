import { Injectable, Inject } from '@nestjs/common';
import { ICreditRepository, CREDIT_REPOSITORY } from '@modules/credits/domain/repositories/credit.repository.interface';
import { CountryValidationService } from '@modules/countries/application/services/country-validation.service';

@Injectable()
export class CheckDocumentExistsUseCase {
  constructor(
    @Inject(CREDIT_REPOSITORY)
    private readonly repository: ICreditRepository,
    private readonly countryValidationService: CountryValidationService,
  ) {}

  async execute(documentNumber: string, country: string): Promise<{ exists: boolean }> {
    // Normalize the document number using country validation service
    const validationResult = this.countryValidationService.validateDocument(country, documentNumber);

    // If document format is invalid, return exists: false (let format validation handle the error)
    if (!validationResult.isValid) {
      return { exists: false };
    }

    // Search using the normalized value
    const credit = await this.repository.findByDocumentNumber(validationResult.normalizedValue, country);
    return { exists: !!credit };
  }
}
