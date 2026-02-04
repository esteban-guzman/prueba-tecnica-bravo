import { useEffect, useRef } from 'react';
import { FieldErrors, UseFormClearErrors, UseFormSetError, UseFormTrigger } from 'react-hook-form';
import { creditApi } from '@/services/credit/api/credit.api';
import { CreditForm } from './use-new-credit';

export interface UsePhoneExistenceParams {
  phone: string;
  setError: UseFormSetError<CreditForm>;
  clearErrors: UseFormClearErrors<CreditForm>;
  trigger: UseFormTrigger<CreditForm>;
  errors: FieldErrors<CreditForm>;
}

export function usePhoneExistence({
  phone,
  setError,
  clearErrors,
  trigger,
  errors,
}: UsePhoneExistenceParams): void {
  const phoneDebounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!phone || phone.length < 9) {
      return;
    }

    if (phoneDebounceTimerRef.current) clearTimeout(phoneDebounceTimerRef.current);

    phoneDebounceTimerRef.current = setTimeout(async () => {
      try {
        const result = await creditApi.checkPhoneExists(phone);
        if (result.exists) {
          setError('phone', {
            type: 'manual',
            message: 'Este teléfono ya está registrado',
          });
        } else {
          if (errors.phone?.type === 'manual') {
            clearErrors('phone');
            trigger('phone');
          }
        }
      } catch (err) {
        console.error('Phone validation error:', err);
      }
    }, 500);

    return () => {
      if (phoneDebounceTimerRef.current) clearTimeout(phoneDebounceTimerRef.current);
    };
  }, [phone, setError, clearErrors, trigger, errors.phone]);
}
