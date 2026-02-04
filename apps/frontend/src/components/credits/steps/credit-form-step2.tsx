'use client';

import React from 'react';
import { FormInputField, FormSelectField } from '@/components/shadcn/form-field';
import { FieldErrors, UseFormRegister } from 'react-hook-form';
import { CreditForm } from '@/services/credit/hooks/use-new-credit';
import { EMPLOYMENT_TYPES } from '@/common/constants/credit.constants';

interface CreditFormStep2Props {
  register: UseFormRegister<CreditForm>;
  errors: FieldErrors<CreditForm>;
  currency?: string;
}

export const CreditFormStep2: React.FC<CreditFormStep2Props> = ({ register, errors, currency }) => {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold mb-4">Información Laboral</h2>

      <FormSelectField
        label="Tipo de Empleo"
        name="employmentType"
        register={register}
        options={EMPLOYMENT_TYPES.map((type) => ({ value: type.value, label: type.label }))}
        error={errors.employmentType?.message as string | undefined}
        required
      />

      <FormInputField
        label="Meses en el Empleo Actual"
        name="employmentMonths"
        type="number"
        register={register}
        inputProps={{ min: 0 }}
        error={errors.employmentMonths?.message as string | undefined}
        required
      />

      <FormInputField
        label={`Ingreso Mensual (${currency})`}
        name="monthlyIncome"
        type="number"
        register={register}
        inputProps={{ min: 0, step: 100 }}
        error={errors.monthlyIncome?.message as string | undefined}
        required
      />
    </div>
  );
};
