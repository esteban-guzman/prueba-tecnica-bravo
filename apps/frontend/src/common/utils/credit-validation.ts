import { CreditStatus, RiskLevel } from '@/types/credito.types';
import {
  ACTIONABLE_STATUSES,
  CREDIT_ACTION_MESSAGES,
  REJECTION_REASON,
} from '@/common/constants/credit.constants';

/**
 * Verifica si un estado de crédito permite realizar acciones (aprobar/rechazar)
 */
export const isActionableStatus = (status: CreditStatus): boolean => {
  return ACTIONABLE_STATUSES.includes(status as (typeof ACTIONABLE_STATUSES)[number]);
};

/**
 * Valida si un crédito puede ser aprobado basado en su estado, riesgo y evaluación
 */
export const canApproveCredit = (
  status: CreditStatus,
  riskScore?: number | null,
  riskLevel?: RiskLevel | null
): boolean => {
  const validStatus = isActionableStatus(status);
  const hasRiskScore = riskScore !== null && riskScore !== undefined;
  const isNotHighRisk = riskLevel !== 'HIGH';

  return validStatus && hasRiskScore && isNotHighRisk;
};

/**
 * Retorna el motivo por el cual un crédito no puede ser aprobado
 * @returns Mensaje de error o null si puede ser aprobado
 */
export const getApproveDisabledReason = (
  status: CreditStatus,
  riskScore?: number | null,
  riskLevel?: RiskLevel | null
): string | null => {
  if (!isActionableStatus(status)) {
    return CREDIT_ACTION_MESSAGES.APPROVE_DISABLED_INVALID_STATUS;
  }
  if (riskScore === null || riskScore === undefined) {
    return CREDIT_ACTION_MESSAGES.APPROVE_DISABLED_MISSING_RISK_SCORE;
  }
  if (riskLevel === 'HIGH') {
    return CREDIT_ACTION_MESSAGES.APPROVE_DISABLED_HIGH_RISK;
  }
  return null;
};

/**
 * Valida la longitud de la razón de rechazo
 */
export const validateRejectionReason = (
  reason: string
): {
  isValid: boolean;
  error?: string;
} => {
  const trimmed = reason.trim();

  if (trimmed.length === 0) {
    return {
      isValid: false,
      error: CREDIT_ACTION_MESSAGES.REJECTION_REASON_REQUIRED,
    };
  }

  if (trimmed.length < REJECTION_REASON.MIN_LENGTH) {
    return {
      isValid: false,
      error: CREDIT_ACTION_MESSAGES.REJECTION_REASON_TOO_SHORT,
    };
  }

  return { isValid: true };
};
