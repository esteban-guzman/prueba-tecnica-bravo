import { useEffect, useRef } from 'react';
import { FieldErrors, UseFormClearErrors, UseFormSetError, UseFormTrigger } from 'react-hook-form';
import { creditApi } from '@/services/credit/api/credit.api';
import { CreditForm } from './use-new-credit';

export interface UseEmailExistenceParams {
  email: string;
  setError: UseFormSetError<CreditForm>;
  clearErrors: UseFormClearErrors<CreditForm>;
  trigger: UseFormTrigger<CreditForm>;
  errors: FieldErrors<CreditForm>;
}

export function useEmailExistence({
  email,
  setError,
  clearErrors,
  trigger,
  errors,
}: UseEmailExistenceParams): void {
  const emailDebounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!email || !email.includes('@') || email.length < 5) {
      return;
    }

    if (emailDebounceTimerRef.current) clearTimeout(emailDebounceTimerRef.current);

    emailDebounceTimerRef.current = setTimeout(async () => {
      try {
        const result = await creditApi.checkEmailExists(email);
        if (result.exists) {
          setError('email', {
            type: 'manual',
            message: 'Este email ya está registrado',
          });
        } else {
          if (errors.email?.type === 'manual') {
            clearErrors('email');
            trigger('email');
          }
        }
      } catch (err) {
        console.error('Email validation error:', err);
      }
    }, 500);

    return () => {
      if (emailDebounceTimerRef.current) clearTimeout(emailDebounceTimerRef.current);
    };
  }, [email, setError, clearErrors, trigger, errors.email]);
}
