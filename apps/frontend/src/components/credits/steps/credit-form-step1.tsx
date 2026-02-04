'use client';

import React from 'react';
import { FormInputField, FormSelectField } from '@/components/shadcn/form-field';
import { FieldErrors, UseFormRegister } from 'react-hook-form';
import { CreditForm } from '@/services/credit/hooks/use-new-credit';

interface CreditFormStep1Props {
  register: UseFormRegister<CreditForm>;
  errors: FieldErrors<CreditForm>;
  isLoadingCountries?: boolean;
  countryOptions: Array<{ value: string; label: string }>;
  isLoadingDocumentTypes?: boolean;
  documentTypeLabel?: string;
}

export const CreditFormStep1: React.FC<CreditFormStep1Props> = ({
  register,
  errors,
  isLoadingCountries,
  countryOptions,
  isLoadingDocumentTypes,
  documentTypeLabel,
}) => {
  return (
    <div className="space-y-6 transition-all duration-300">
      <div className="border-b border-gray-200 pb-4">
        <h2 className="text-2xl font-bold text-gray-900">Información Personal</h2>
        <p className="text-sm text-gray-600 mt-1">
          Proporciona tus datos personales básicos para continuar
        </p>
      </div>

      <FormSelectField
        label="País"
        name="country"
        register={register}
        options={isLoadingCountries ? [{ value: 'ES', label: 'Cargando...' }] : countryOptions}
        error={errors.country?.message as string | undefined}
        required
      />

      {isLoadingDocumentTypes && (
        <div className="text-sm text-gray-500 mb-2">Cargando tipos de documento...</div>
      )}

      <FormInputField
        label="Nombre Completo"
        name="fullName"
        register={register}
        placeholder="Juan García López"
        error={errors.fullName?.message as string | undefined}
        required
      />

      <FormInputField
        label="Correo Electrónico"
        name="email"
        type="email"
        register={register}
        placeholder="juan@email.com"
        error={errors.email?.message as string | undefined}
        required
      />

      <FormInputField
        label="Teléfono"
        name="phone"
        type="tel"
        register={register}
        placeholder="+34612345678"
        error={errors.phone?.message as string | undefined}
        required
      />

      <FormInputField
        label={documentTypeLabel || 'Número de Documento'}
        name="documentNumber"
        register={register}
        placeholder="12345678Z"
        error={errors.documentNumber?.message as string | undefined}
        required
      />
    </div>
  );
};
