import { useEffect, useRef } from 'react';
import { FieldErrors, UseFormClearErrors, UseFormSetError, UseFormTrigger } from 'react-hook-form';
import { countriesApi } from '@/services/countries/api/countries.api';
import { creditApi } from '@/services/credit/api/credit.api';
import { CreditForm } from './use-new-credit';

export interface UseDocumentExistenceParams {
  documentNumber: string;
  country: string;
  setError: UseFormSetError<CreditForm>;
  clearErrors: UseFormClearErrors<CreditForm>;
  trigger: UseFormTrigger<CreditForm>;
  errors: FieldErrors<CreditForm>;
}

export function useDocumentExistence({
  documentNumber,
  country,
  setError,
  clearErrors,
  trigger,
  errors,
}: UseDocumentExistenceParams): void {
  const documentExistsDebounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!documentNumber || documentNumber.length < 8 || !country) {
      return;
    }

    if (documentExistsDebounceTimerRef.current) {
      clearTimeout(documentExistsDebounceTimerRef.current);
    }

    documentExistsDebounceTimerRef.current = setTimeout(async () => {
      try {
        const formatResult = await countriesApi.validateDocument(country, documentNumber);
        if (!formatResult.isValid) {
          return;
        }

        const existsResult = await creditApi.checkDocumentExists(documentNumber, country);
        if (existsResult.exists) {
          setError('documentNumber', {
            type: 'manual',
            message: 'Un crédito con este número de documento ya existe',
          });
        } else {
          if (String(errors.documentNumber?.message || '').includes('ya existe')) {
            clearErrors('documentNumber');
            trigger('documentNumber');
          }
        }
      } catch (err) {
        console.error('Document existence check error:', err);
      }
    }, 500);

    return () => {
      if (documentExistsDebounceTimerRef.current)
        clearTimeout(documentExistsDebounceTimerRef.current);
    };
  }, [documentNumber, country, setError, clearErrors, trigger, errors.documentNumber]);
}
