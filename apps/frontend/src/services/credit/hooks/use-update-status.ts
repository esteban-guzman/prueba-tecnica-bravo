import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  IUpdateCreditStatusParams,
  ICreditUpdateStatusResponse,
} from '../interface/credit.interfaces';
import { creditApi } from '../api/credit.api';

export const useUpdateStatus = () => {
  const queryClient = useQueryClient();

  return useMutation<ICreditUpdateStatusResponse, Error, IUpdateCreditStatusParams>({
    mutationFn: ({ id, status, reason }: IUpdateCreditStatusParams) =>
      creditApi.updateStatus(id, { status, reason }),

    onError: (err: Error) => {
      const errWithResponse = err as unknown as {
        response?: {
          data?: {
            message?: string;
            error?: string;
          };
          status?: number;
        };
      };

      const errorMessage =
        errWithResponse?.response?.data?.message ||
        errWithResponse?.response?.data?.error ||
        err.message ||
        'Error al actualizar estado';

      let userMessage = errorMessage;

      if (errorMessage.includes('cannot be approved')) {
        if (errorMessage.includes('HIGH')) {
          userMessage = 'No se puede aprobar: El crédito tiene riesgo alto (HIGH)';
        } else if (errorMessage.includes('risk score')) {
          userMessage = 'No se puede aprobar: Falta evaluación de riesgo';
        } else {
          userMessage =
            'No se puede aprobar: El crédito no está en un estado válido para aprobación';
        }
      } else if (errorMessage.includes('cannot be rejected')) {
        userMessage = 'No se puede rechazar: El crédito no está en un estado válido para rechazo';
      } else if (errorMessage.includes('Reason is required')) {
        userMessage = 'La razón de rechazo es requerida';
      } else if (errWithResponse?.response?.status === 404) {
        userMessage = 'No se encontró el crédito';
      } else if (errWithResponse?.response?.status === 400) {
        userMessage = errorMessage || 'Datos inválidos para actualizar el estado';
      }

      toast.error(userMessage);
    },

    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['Credits'] });
      queryClient.invalidateQueries({ queryKey: ['Credit', variables.id] });

      const statusMessage =
        variables.status === 'APPROVED'
          ? 'Crédito aprobado exitosamente'
          : variables.status === 'REJECTED'
            ? 'Crédito rechazado exitosamente'
            : 'Estado actualizado exitosamente';

      toast.success(statusMessage);
    },
  });
};
