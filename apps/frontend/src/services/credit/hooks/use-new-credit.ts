import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { useMultiStepForm } from '@/common/hooks/use-multi-step-form';
import { useTimezone } from '@/contexts/timezone.context';
import { useCountryData } from './use-country-data';
import { useDocumentValidation } from './use-document-validation';
import { useStepValidation } from './use-step-validation';
import { useCreditMutation } from './use-credit-mutation';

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

  const { validateStep } = useStepValidation({
    setError,
    trigger,
    errors,
  });

  const { createMutation, createCredit } = useCreditMutation({
    setError,
    timezone,
  });

  const onSubmit = (data: CreditForm) => {
    createCredit(data);
  };

  const handleNextStep = async () => {
    const isValid = await validateStep(currentStep, documentNumber, selectedCountry);
    if (isValid) {
      nextStep();
    }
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
