import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { ICreateCreditData, ICreditCreateResponse } from '../interface/credit.interfaces';
import { creditApi } from '../api/credit.api';

export const useCreateCredit = () => {
  const qc = useQueryClient();
  return useMutation<ICreditCreateResponse, Error, ICreateCreditData>({
    mutationFn: (data: ICreateCreditData) => creditApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['Credits'] });
      toast('Crédito creado');
    },
    onError: (err: Error) => {
      const msg = err.message || 'Error al crear crédito';
      toast(msg);
    },
  });
};
