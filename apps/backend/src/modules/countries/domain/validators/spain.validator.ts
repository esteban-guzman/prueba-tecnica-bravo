import { Injectable } from '@nestjs/common';
import {
  ICountryValidator,
  DocumentValidationResult,
  PhoneValidationResult,
  AmountValidationResult,
} from './country-validator.interface';

@Injectable()
export class SpainValidator implements ICountryValidator {
  readonly countryCode = 'ES';
  readonly countryName = 'Spain';
  readonly currency = 'EUR';

  private readonly MIN_AMOUNT = 100;
  private readonly MAX_AMOUNT = 500000;
  private readonly DNI_LETTERS = 'TRWAGMYFPDXBNJZSQVHLCKE';

  validateDocument(documentNumber: string): DocumentValidationResult {
    const normalized = documentNumber.toUpperCase().replace(/[\s-]/g, '');
    const errors: string[] = [];

    if (/^\d{8}[A-Z]$/.test(normalized)) {
      const number = parseInt(normalized.slice(0, 8), 10);
      const expectedLetter = this.DNI_LETTERS[number % 23];
      
      if (normalized[8] === expectedLetter) {
        return {
          isValid: true,
          documentType: 'DNI',
          normalizedValue: normalized,
          errors: [],
        };
      } else {
        errors.push('Invalid DNI control letter');
      }
    }

    if (/^[XYZ]\d{7}[A-Z]$/.test(normalized)) {
      const niePrefix: Record<string, string> = { X: '0', Y: '1', Z: '2' };
      const nieNumber = parseInt(
        niePrefix[normalized[0]] + normalized.slice(1, 8),
        10,
      );
      const expectedLetter = this.DNI_LETTERS[nieNumber % 23];

      if (normalized[8] === expectedLetter) {
        return {
          isValid: true,
          documentType: 'NIE',
          normalizedValue: normalized,
          errors: [],
        };
      } else {
        errors.push('Invalid NIE control letter');
      }
    }

    if (errors.length === 0) {
      errors.push('Document must be a valid Spanish DNI (12345678Z) or NIE (X1234567L)');
    }

    return {
      isValid: false,
      documentType: 'UNKNOWN',
      normalizedValue: normalized,
      errors,
    };
  }

  validatePhone(phone: string): PhoneValidationResult {
    let normalized = phone.replace(/[\s-]/g, '');
    
    if (normalized.startsWith('+34')) {
      normalized = normalized.slice(3);
    } else if (normalized.startsWith('0034')) {
      normalized = normalized.slice(4);
    }

    const errors: string[] = [];

    if (!/^[6-9]\d{8}$/.test(normalized)) {
      errors.push('Spanish phone number must have 9 digits starting with 6, 7, 8, or 9');
    }

    return {
      isValid: errors.length === 0,
      normalizedValue: `+34${normalized}`,
      errors,
    };
  }

  validateAmount(amount: number): AmountValidationResult {
    const errors: string[] = [];

    if (amount < this.MIN_AMOUNT) {
      errors.push(`Minimum amount is ${this.MIN_AMOUNT} EUR`);
    }

    if (amount > this.MAX_AMOUNT) {
      errors.push(`Maximum amount is ${this.MAX_AMOUNT} EUR`);
    }

    return {
      isValid: errors.length === 0,
      currency: this.currency,
      minAmount: this.MIN_AMOUNT,
      maxAmount: this.MAX_AMOUNT,
      errors,
    };
  }

  getSupportedDocumentTypes(): string[] {
    return ['DNI', 'NIE'];
  }
}
