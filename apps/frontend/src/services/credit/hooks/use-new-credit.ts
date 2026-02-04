import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { AxiosError } from 'axios';

import { creditApi } from '@/services/credit/api/credit.api';
import { countriesApi } from '@/services/countries/api/countries.api';
import { useMultiStepForm } from '@/common/hooks/use-multi-step-form';
import { useTimezone } from '@/contexts/timezone.context';
import { ICreditCreateResponse } from '@/services/credit/interface/credit.interfaces';
import { useCountryData } from './use-country-data';
import { useDocumentValidation } from './use-document-validation';
import { useDocumentExistence } from './use-document-existence';
import { useEmailExistence } from './use-email-existence';
import { usePhoneExistence } from './use-phone-existence';

export const CreditSchema = z.object({
  country: z.enum(['ES', 'MX', 'PT'], {
    required_error: 'Por favor selecciona un país',
  }),
  fullName: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
  email: z.string().email('Por favor ingresa un correo electrónico válido'),
  phone: z.string().min(9, 'Por favor ingresa un número de teléfono válido'),
  documentNumber: z.string().min(8, 'Por favor ingresa un número de documento válido'),
  requestedAmount: z.number().positive('El monto debe ser mayor que 0'),
  monthlyIncome: z.number().positive('El ingreso debe ser mayor que 0'),
  employmentType: z.enum(['EMPLOYED', 'SELF_EMPLOYED', 'CONTRACTOR', 'RETIRED', 'UNEMPLOYED']),
  employmentMonths: z.number().min(0, 'Debe ser 0 o mayor'),
});

export type CreditForm = z.infer<typeof CreditSchema>;

export function useNewCredit() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { timezone } = useTimezone();

  const { currentStep, isFirstStep, isLastStep, nextStep, previousStep } = useMultiStepForm({
    totalSteps: 3,
  });

  const {
    register,
    handleSubmit,
    watch,
    setError,
    trigger,
    clearErrors,
    formState: { errors },
  } = useForm<CreditForm>({
    resolver: zodResolver(CreditSchema),
    mode: 'onChange',
    reValidateMode: 'onChange',
    defaultValues: {
      country: 'ES',
      employmentType: 'EMPLOYED',
      employmentMonths: 12,
    },
  });

  const selectedCountry = watch('country');
  const documentNumber = watch('documentNumber');
  const email = watch('email');
  const phone = watch('phone');

  const {
    countries,
    isLoadingCountries,
    documentTypes,
    isLoadingDocumentTypes,
    currency,
    documentTypeLabel,
    countryOptions,
  } = useCountryData(selectedCountry);

  useDocumentValidation({
    documentNumber,
    country: selectedCountry,
    setError,
    clearErrors,
    trigger,
    errors,
  });

  useDocumentExistence({
    documentNumber,
    country: selectedCountry,
    setError,
    clearErrors,
    trigger,
    errors,
  });

  useEmailExistence({
    email,
    setError,
    clearErrors,
    trigger,
    errors,
  });

  usePhoneExistence({
    phone,
    setError,
    clearErrors,
    trigger,
    errors,
  });

  const createMutation = useMutation({
    mutationFn: (data: Parameters<typeof creditApi.create>[0]) => creditApi.create(data),
    onSuccess: (data: ICreditCreateResponse) => {
      queryClient.invalidateQueries({ queryKey: ['Credits'], refetchType: 'active' });
      queryClient.invalidateQueries({ queryKey: ['Credits-stats'], refetchType: 'active' });
      toast.success('Crédito creado exitosamente');
      if (data?.id) {
        router.push(`/credits/${data.id}`);
      }
    },
    onError: (error: AxiosError<{ message?: string; errors?: string[] }>) => {
      if (
        error?.response?.data &&
        typeof error.response.data === 'object' &&
        'message' in error.response.data
      ) {
        const errorData = error.response.data;
        if (errorData.errors && Array.isArray(errorData.errors)) {
          setError('documentNumber', {
            type: 'manual',
            message: errorData.errors.join(', '),
          });
          toast.error('Error en la validación del documento');
        } else {
          toast.error('Error al enviar crédito. Por favor intenta de nuevo.');
        }
      } else {
        toast.error('Error al enviar crédito. Por favor intenta de nuevo.');
      }
    },
  });

  const onSubmit = (data: CreditForm) => {
    createMutation.mutate({
      ...data,
      timezone,
    });
  };

  const handleNextStep = async () => {
    if (currentStep === 1) {
      const isValid = await trigger(['country', 'fullName', 'email', 'phone', 'documentNumber']);
      if (!isValid) return;
      if (errors.documentNumber?.message) {
        toast.error('Por favor corrige los errores antes de continuar');
        return;
      }
      if (documentNumber && documentNumber.length >= 8) {
        try {
          const formatResult = await countriesApi.validateDocument(selectedCountry, documentNumber);
          if (!formatResult.isValid) {
            setError('documentNumber', {
              type: 'manual',
              message: formatResult.errors.join(', '),
            });
            toast.error('Por favor corrige los errores antes de continuar');
            return;
          }

          const existsResult = await creditApi.checkDocumentExists(documentNumber, selectedCountry);
          if (existsResult.exists) {
            setError('documentNumber', {
              type: 'manual',
              message: 'Un crédito con este número de documento ya existe',
            });
            toast.error('Por favor corrige los errores antes de continuar');
            return;
          }
        } catch (err) {
          console.error('Document validation error:', err);
        }
      }
    }

    nextStep();
  };

  return {
    register,
    handleSubmit,
    watch,
    setError,
    clearErrors,
    trigger,
    errors,
    countries,
    isLoadingCountries,
    documentTypes,
    isLoadingDocumentTypes,
    currency,
    documentTypeLabel,
    countryOptions,
    currentStep,
    isFirstStep,
    isLastStep,
    nextStep,
    previousStep,
    handleNextStep,
    createMutation,
    onSubmit,
  };
}

export default useNewCredit;
