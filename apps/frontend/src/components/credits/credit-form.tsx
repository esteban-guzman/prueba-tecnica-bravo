'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';
import { FormInputField, FormSelectField } from '@/components/shadcn/form-field';
import { Button } from '@/components/shadcn/button';
import { Card } from '@/components/shadcn/card';
import { PageHeader } from '@/components/shadcn/page-header';
import { Alert } from '@/components/shadcn/alert';
import { EMPLOYMENT_TYPES } from '@/common/constants/credit.constants';
import { FieldErrors, UseFormRegister } from 'react-hook-form';
import { CreditForm as CreditFormType } from '@/services/credit/hooks/use-new-credit';
import useNewCredit from '@/services/credit/hooks/use-new-credit';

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

  return (
    <div className="max-w-2xl mx-auto">
      <PageHeader title="Nuevo Crédito" description="Crear Crédito" backHref="/credits" />

      <div className="flex items-center justify-center mb-8">
        {[1, 2, 3].map((step) => (
          <div key={step} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step <= currentStep ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-500'
              }`}
            >
              {step}
            </div>
            {step < 3 && (
              <div
                className={`w-16 h-1 ${step < currentStep ? 'bg-primary-600' : 'bg-gray-200'}`}
              />
            )}
          </div>
        ))}
      </div>

      <Card className="p-6">
        <form onSubmit={handleSubmit(onSubmit)}>
          {createMutation?.isError && (
            <Alert variant="error" className="mb-4">
              Error al enviar crédito. Por favor revisa los errores y intenta de nuevo.
            </Alert>
          )}

          {currentStep === 1 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold mb-4">Información Personal</h2>

              <FormSelectField
                label="País"
                name="country"
                register={register}
                options={
                  isLoadingCountries ? [{ value: 'ES', label: 'Cargando...' }] : countryOptions
                }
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
          )}

          {currentStep === 2 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold mb-4">Información Laboral</h2>

              <FormSelectField
                label="Tipo de Empleo"
                name="employmentType"
                register={register}
                options={EMPLOYMENT_TYPES}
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
          )}

          {currentStep === 3 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold mb-4">Detalles del Préstamo</h2>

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
                  Por favor revisa tu solicitud antes de enviar. Una vez enviada, tu crédito será
                  evaluado automáticamente.
                </p>
              </div>
            </div>
          )}

          <div className="flex justify-between mt-6 pt-6 border-t">
            {!isFirstStep ? (
              <Button type="button" onClick={previousStep} variant="ghost">
                Anterior
              </Button>
            ) : (
              <div />
            )}

            {!isLastStep ? (
              <Button type="button" onClick={handleNextStep} variant="primary">
                Siguiente
              </Button>
            ) : (
              <Button type="submit" disabled={createMutation?.isPending} variant="primary">
                {createMutation?.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  'Enviar Crédito'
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
