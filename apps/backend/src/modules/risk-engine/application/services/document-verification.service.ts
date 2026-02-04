import { Injectable } from '@nestjs/common';
import { CreditTypeOrmEntity } from '@modules/credits/infrastructure/persistence/typeorm/entities/credit.typeorm-entity';

/**
 * Service for document verification scoring.
 *
 * ⚠️ SIMULATION: This service currently returns a hardcoded score of 85.
 * In production, this should integrate with a real document verification service
 * (e.g., OCR verification, identity verification APIs, etc.).
 */
@Injectable()
export class DocumentVerificationService {
  /**
   * Calculates document verification score for a credit application.
   *
   * ⚠️ SIMULATION: Returns a fixed score of 85.
   * In production, this should:
   * - Verify document authenticity (DNI, CURP, NIF)
   * - Check document validity and expiration
   * - Validate document matches applicant data
   * - Return a score based on verification results
   *
   * @param _application The credit application entity
   * @returns Document verification score (0-100)
   */
  async calculateDocumentScore(_application: CreditTypeOrmEntity): Promise<number> {
    // TODO: Replace with real document verification service integration
    return 85;
  }
}
