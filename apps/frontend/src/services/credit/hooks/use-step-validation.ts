import { UseFormSetError, UseFormTrigger, FieldErrors } from 'react-hook-form';
import { toast } from 'sonner';
import { countriesApi } from '@/services/countries/api/countries.api';
import { creditApi } from '@/services/credit/api/credit.api';
import { CreditForm } from './use-new-credit';

export interface UseStepValidationParams {
  setError: UseFormSetError<CreditForm>;
  trigger: UseFormTrigger<CreditForm>;
  errors: FieldErrors<CreditForm>;
}

const STEP1_FIELDS: Array<keyof CreditForm> = [
  'country',
  'fullName',
  'email',
  'phone',
  'documentNumber',
];
const STEP2_FIELDS: Array<keyof CreditForm> = [
  'employmentType',
  'employmentMonths',
  'monthlyIncome',
];
const STEP3_FIELDS: Array<keyof CreditForm> = ['requestedAmount'];

const MIN_DOCUMENT_LENGTH = 8;
const ERROR_MESSAGE = 'Por favor corrige los errores antes de continuar';

const validateDocumentFormat = async (
  country: string,
  documentNumber: string,
  setError: UseFormSetError<CreditForm>
): Promise<boolean> => {
  const formatResult = await countriesApi.validateDocument(country, documentNumber);

  if (!formatResult.isValid) {
    setError('documentNumber', {
      type: 'manual',
      message: formatResult.errors.join(', '),
    });
    toast.error(ERROR_MESSAGE);
    return false;
  }

  return true;
};

const checkDocumentExists = async (
  documentNumber: string,
  country: string,
  setError: UseFormSetError<CreditForm>
): Promise<boolean> => {
  const existsResult = await creditApi.checkDocumentExists(documentNumber, country);

  if (existsResult.exists) {
    setError('documentNumber', {
      type: 'manual',
      message: 'Un crédito con este número de documento ya existe',
    });
    toast.error(ERROR_MESSAGE);
    return false;
  }

  return true;
};

export function useStepValidation({ setError, trigger, errors }: UseStepValidationParams) {
  const validateStep1 = async (documentNumber: string, country: string): Promise<boolean> => {
    const isValid = await trigger(STEP1_FIELDS);
    if (!isValid) return false;

    if (errors.documentNumber?.message) {
      toast.error(ERROR_MESSAGE);
      return false;
    }
    if (!documentNumber || documentNumber.length < MIN_DOCUMENT_LENGTH) {
      return true;
    }

    try {
      const isValidFormat = await validateDocumentFormat(country, documentNumber, setError);
      if (!isValidFormat) return false;

      const doesNotExist = await checkDocumentExists(documentNumber, country, setError);
      if (!doesNotExist) return false;

      return true;
    } catch (error) {
      console.error('Error validating document:', error);
      toast.error('Error al validar el documento. Por favor intenta de nuevo.');
      return false;
    }
  };

  const validateStep2 = async (): Promise<boolean> => {
    const isValid = await trigger(STEP2_FIELDS);
    if (!isValid) {
      toast.error('Por favor completa todos los campos requeridos');
      return false;
    }
    return true;
  };

  const validateStep3 = async (): Promise<boolean> => {
    const isValid = await trigger(STEP3_FIELDS);
    if (!isValid) {
      toast.error('Por favor completa todos los campos requeridos');
      return false;
    }
    return true;
  };

  const validateStep = async (
    step: number,
    documentNumber?: string,
    country?: string
  ): Promise<boolean> => {
    switch (step) {
      case 1:
        if (!documentNumber || !country) {
          return false;
        }
        return validateStep1(documentNumber, country);
      case 2:
        return validateStep2();
      case 3:
        return validateStep3();
      default:
        return true;
    }
  };

  return {
    validateStep1,
    validateStep2,
    validateStep3,
    validateStep,
  };
}
