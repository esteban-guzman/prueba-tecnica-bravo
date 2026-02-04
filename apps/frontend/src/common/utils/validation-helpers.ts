import { FieldErrors } from 'react-hook-form';
import { CreditAction } from '@/components/credits/hooks/use-credit-action-modal';

/**
 * Determina si se debe limpiar un error de documento
 * Solo limpia errores manuales que no sean de existencia duplicada
 */
export const shouldClearDocumentError = (
  errors: FieldErrors,
  fieldName: string = 'documentNumber'
): boolean => {
  const fieldError = errors[fieldName];
  if (!fieldError?.message) return false;

  const errorMessage = String(fieldError.message);
  const isDuplicateError = errorMessage.includes('ya existe');
  const isManualError = fieldError.type === 'manual';

  return isManualError && !isDuplicateError;
};

/**
 * Determina si el botón de confirmar debe estar deshabilitado
 */
export const isConfirmDisabled = (params: {
  isPending: boolean;
  action: CreditAction | null;
  canApprove: boolean;
  isReasonValid: boolean;
}): boolean => {
  const { isPending, action, canApprove, isReasonValid } = params;

  if (isPending) return true;
  if (action === 'APPROVED' && !canApprove) return true;
  if (action === 'REJECTED' && !isReasonValid) return true;

  return false;
};
