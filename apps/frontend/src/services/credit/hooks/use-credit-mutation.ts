import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { creditApi } from '@/services/credit/api/credit.api';
import {
  ICreditCreateResponse,
  ICreditCreateData,
} from '@/services/credit/interface/credit.interfaces';
import { UseFormSetError } from 'react-hook-form';
import { CreditForm } from './use-new-credit';
import { ApiError } from '@/common/errors/api-error';
import { ERROR_MESSAGES, getErrorMessage } from '@/common/errors/error-messages';

export interface UseCreditMutationParams {
  setError: UseFormSetError<CreditForm>;
  timezone: string;
}

export function useCreditMutation({ setError, timezone }: UseCreditMutationParams) {
  const router = useRouter();

  const createMutation = useMutation<ICreditCreateResponse, ApiError, ICreditCreateData>({
    mutationFn: (data: ICreditCreateData) => creditApi.create(data),
    onSuccess: (data: ICreditCreateResponse) => {
      toast.success('Crédito creado exitosamente');

      if (data?.id) {
        router.push(`/credits/${data.id}`);
      }
    },
    onError: (error: ApiError) => {
      handleMutationError(error, setError);
    },
  });

  const createCredit = (formData: CreditForm) => {
    createMutation.mutate({
      ...formData,
      timezone,
    });
  };

  return {
    createMutation,
    createCredit,
  };
}

function handleMutationError(error: ApiError, setError: UseFormSetError<CreditForm>): void {
  const errorData = error.response;

  if (errorData?.errors && Array.isArray(errorData.errors)) {
    setError('documentNumber', {
      type: 'manual',
      message: errorData.errors.join(', '),
    });

    toast.error(ERROR_MESSAGES.CREDIT.INVALID_DOCUMENT);
    return;
  }

  const userMessage = getErrorMessage(error.message, error.status);
  toast.error(userMessage);
}
