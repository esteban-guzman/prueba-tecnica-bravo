import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  IUpdateCreditStatusParams,
  ICreditUpdateStatusResponse,
} from '../interface/credit.interfaces';
import { creditApi } from '../api/credit.api';
import { ApiError } from '@/common/errors/api-error';
import { getErrorMessage } from '@/common/errors/error-messages';
import { useInvalidateCredits } from './use-invalidate-credits';

const SUCCESS_MESSAGES = {
  APPROVED: 'Crédito aprobado exitosamente',
  REJECTED: 'Crédito rechazado exitosamente',
  DEFAULT: 'Estado actualizado exitosamente',
} as const;

export const useUpdateStatus = () => {
  const { invalidateCredit } = useInvalidateCredits();

  return useMutation<ICreditUpdateStatusResponse, ApiError, IUpdateCreditStatusParams>({
    mutationFn: ({ id, status, reason }: IUpdateCreditStatusParams) =>
      creditApi.updateStatus(id, { status, reason }),

    onError: (error: ApiError) => {
      const userMessage = getErrorMessage(error.message, error.status);
      toast.error(userMessage);
    },

    onSuccess: (_data, variables) => {
      invalidateCredit(variables.id);

      const statusMessage =
        variables.status === 'APPROVED'
          ? SUCCESS_MESSAGES.APPROVED
          : variables.status === 'REJECTED'
            ? SUCCESS_MESSAGES.REJECTED
            : SUCCESS_MESSAGES.DEFAULT;

      toast.success(statusMessage);
    },
  });
};
