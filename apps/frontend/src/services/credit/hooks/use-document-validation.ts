import { useEffect, useRef } from 'react';
import { FieldErrors, UseFormClearErrors, UseFormSetError, UseFormTrigger } from 'react-hook-form';
import { countriesApi } from '@/services/countries/api/countries.api';
import { shouldClearDocumentError } from '@/common/utils/validation-helpers';
import { CreditForm } from './use-new-credit';

export interface UseDocumentValidationParams {
  documentNumber: string;
  country: string;
  setError: UseFormSetError<CreditForm>;
  clearErrors: UseFormClearErrors<CreditForm>;
  trigger: UseFormTrigger<CreditForm>;
  errors: FieldErrors<CreditForm>;
}

const MIN_DOCUMENT_LENGTH = 8;
const DEBOUNCE_DELAY = 500;

const handleDocumentValidation = async (
  country: string,
  documentNumber: string,
  setError: UseFormSetError<CreditForm>
): Promise<boolean> => {
  const result = await countriesApi.validateDocument(country, documentNumber);

  if (!result.isValid && result.errors.length > 0) {
    setError('documentNumber', {
      type: 'manual',
      message: result.errors.join(', '),
    });
    return false;
  }

  return true;
};

const clearDocumentErrorIfNeeded = (
  errors: FieldErrors<CreditForm>,
  clearErrors: UseFormClearErrors<CreditForm>,
  trigger: UseFormTrigger<CreditForm>
): void => {
  if (shouldClearDocumentError(errors, 'documentNumber')) {
    clearErrors('documentNumber');
    trigger('documentNumber');
  }
};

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
    if (!documentNumber || documentNumber.length < MIN_DOCUMENT_LENGTH || !country) {
      return;
    }

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(async () => {
      try {
        const isValid = await handleDocumentValidation(country, documentNumber, setError);

        if (isValid) {
          clearDocumentErrorIfNeeded(errors, clearErrors, trigger);
        }
      } catch (err) {
        console.error('Document validation error:', err);
      }
    }, DEBOUNCE_DELAY);

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [documentNumber, country, setError, clearErrors, trigger, errors]);
}
