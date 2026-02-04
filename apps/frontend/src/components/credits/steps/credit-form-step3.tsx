'use client';

import React from 'react';
import { FormInputField } from '@/components/shadcn/form-field';
import { FieldErrors, UseFormRegister } from 'react-hook-form';
import { CreditForm } from '@/services/credit/hooks/use-new-credit';

interface CreditFormStep3Props {
  register: UseFormRegister<CreditForm>;
  errors: FieldErrors<CreditForm>;
  currency?: string;
}

export const CreditFormStep3: React.FC<CreditFormStep3Props> = ({ register, errors, currency }) => {
  return (
    <div className="space-y-6 animate-[fadeIn_0.3s_ease-in-out]">
      <div className="border-b border-gray-200 pb-4">
        <h2 className="text-2xl font-bold text-gray-900">Detalles del Préstamo</h2>
        <p className="text-sm text-gray-600 mt-1">Especifica el monto que deseas solicitar</p>
      </div>

      <FormInputField
        label={`Monto Solicitado (${currency})`}
        name="requestedAmount"
        type="number"
        register={register}
        inputProps={{ min: 0, step: 100 }}
        error={errors.requestedAmount?.message as string | undefined}
        required
      />

      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="font-medium mb-2">Resumen</h3>
        <p className="text-sm text-gray-600">
          Por favor revisa tu solicitud antes de enviar. Una vez enviada, tu crédito será evaluado
          automáticamente.
        </p>
      </div>
    </div>
  );
};
