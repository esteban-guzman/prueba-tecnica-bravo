'use client';

import React from 'react';
import { FieldErrors, UseFormRegister } from 'react-hook-form';
import { CreditForm } from '@/services/credit/hooks/use-new-credit';
import { CreditFormStep1 } from './steps/credit-form-step1';
import { CreditFormStep2 } from './steps/credit-form-step2';
import { CreditFormStep3 } from './steps/credit-form-step3';

interface CreditFormStepsProps {
  currentStep: number;
  register: UseFormRegister<CreditForm>;
  errors: FieldErrors<CreditForm>;
  isLoadingCountries?: boolean;
  countryOptions: Array<{ value: string; label: string }>;
  isLoadingDocumentTypes?: boolean;
  documentTypeLabel?: string;
  currency?: string;
}

export const CreditFormSteps: React.FC<CreditFormStepsProps> = ({
  currentStep,
  register,
  errors,
  isLoadingCountries,
  countryOptions,
  isLoadingDocumentTypes,
  documentTypeLabel,
  currency,
}) => {
  const stepProps = {
    register,
    errors,
  };

  switch (currentStep) {
    case 1:
      return (
        <CreditFormStep1
          {...stepProps}
          isLoadingCountries={isLoadingCountries}
          countryOptions={countryOptions}
          isLoadingDocumentTypes={isLoadingDocumentTypes}
          documentTypeLabel={documentTypeLabel}
        />
      );
    case 2:
      return <CreditFormStep2 {...stepProps} currency={currency} />;
    case 3:
      return <CreditFormStep3 {...stepProps} currency={currency} />;
    default:
      return null;
  }
};
