'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/shadcn/button';
import { Card } from '@/components/shadcn/card';
import { PageHeader } from '@/components/shadcn/page-header';
import { Alert } from '@/components/shadcn/alert';
import { FieldErrors, UseFormRegister } from 'react-hook-form';
import { CreditForm as CreditFormType } from '@/services/credit/hooks/use-new-credit';
import useNewCredit from '@/services/credit/hooks/use-new-credit';
import { CreditFormProgress } from './credit-form-progress';
import { CreditFormSteps } from './credit-form-steps';

type UseNewCreditReturn = ReturnType<typeof useNewCredit>;

interface Props {
  register: UseFormRegister<CreditFormType>;
  handleSubmit: Function;
  onSubmit: Function;
  currentStep: number;
  isFirstStep: boolean;
  isLastStep: boolean;
  nextStep: () => void;
  previousStep: () => void;
  handleNextStep: () => Promise<void>;
  errors: FieldErrors<CreditFormType>;
  isLoadingCountries?: boolean;
  countryOptions: Array<{ value: string; label: string }>;
  isLoadingDocumentTypes?: boolean;
  documentTypeLabel?: string;
  currency?: string;
  createMutation: UseNewCreditReturn['createMutation'];
}

export const CreditForm: React.FC<Props> = (props) => {
  const {
    register,
    handleSubmit,
    onSubmit,
    currentStep,
    isFirstStep,
    isLastStep,
    previousStep,
    handleNextStep,
    errors,
    isLoadingCountries,
    countryOptions,
    isLoadingDocumentTypes,
    documentTypeLabel,
    currency,
    createMutation,
  } = props;

  const stepLabels = ['Información Personal', 'Información Laboral', 'Detalles del Préstamo'];

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      <PageHeader
        title="Nuevo Crédito"
        description="Completa el formulario para crear una nueva solicitud de crédito"
        backHref="/credits"
      />

      <CreditFormProgress currentStep={currentStep} stepLabels={stepLabels} />

      <Card className="p-8 shadow-lg border-gray-200">
        <form onSubmit={handleSubmit(onSubmit)}>
          {createMutation?.isError && (
            <Alert variant="error" className="mb-4">
              Error al enviar crédito. Por favor revisa los errores y intenta de nuevo.
            </Alert>
          )}

          <CreditFormSteps
            currentStep={currentStep}
            register={register}
            errors={errors}
            isLoadingCountries={isLoadingCountries}
            countryOptions={countryOptions}
            isLoadingDocumentTypes={isLoadingDocumentTypes}
            documentTypeLabel={documentTypeLabel}
            currency={currency}
          />

          <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
            {!isFirstStep ? (
              <Button type="button" onClick={previousStep} variant="ghost" className="px-6">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Anterior
              </Button>
            ) : (
              <div />
            )}

            {!isLastStep ? (
              <Button
                type="button"
                onClick={handleNextStep}
                variant="primary"
                className="px-8 ml-auto"
              >
                Siguiente
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={createMutation?.isPending}
                variant="primary"
                className="px-8 ml-auto min-w-[140px]"
              >
                {createMutation?.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <svg
                      className="w-4 h-4 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Enviar Crédito
                  </>
                )}
              </Button>
            )}
          </div>
        </form>
      </Card>
    </div>
  );
};

export default CreditForm;
