import { useEffect, useRef } from 'react';
import { FieldErrors, UseFormClearErrors, UseFormSetError, UseFormTrigger } from 'react-hook-form';
import { countriesApi } from '@/services/countries/api/countries.api';
import { CreditForm } from './use-new-credit';

export interface UseDocumentValidationParams {
  documentNumber: string;
  country: string;
  setError: UseFormSetError<CreditForm>;
  clearErrors: UseFormClearErrors<CreditForm>;
  trigger: UseFormTrigger<CreditForm>;
  errors: FieldErrors<CreditForm>;
}

export function useDocumentValidation({
  documentNumber,
  country,
  setError,
  clearErrors,
  trigger,
  errors,
}: UseDocumentValidationParams): void {
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!documentNumber || documentNumber.length < 8 || !country) {
      return;
    }

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(async () => {
      try {
        const result = await countriesApi.validateDocument(country, documentNumber);
        if (!result.isValid && result.errors.length > 0) {
          setError('documentNumber', {
            type: 'manual',
            message: result.errors.join(', '),
          });
        } else {
          if (
            errors.documentNumber?.message &&
            !String(errors.documentNumber.message).includes('ya existe')
          ) {
            const currentError = errors.documentNumber;
            if (currentError?.type === 'manual') {
              clearErrors('documentNumber');
              trigger('documentNumber');
            }
          }
        }
      } catch (err) {
        console.error('Document validation error:', err);
      }
    }, 500);

    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, [documentNumber, country, setError, clearErrors, trigger, errors.documentNumber]);
}
