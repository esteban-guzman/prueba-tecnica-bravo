import { CreditAction } from '@/components/credits/hooks/use-credit-action-modal';

export interface ActionConfig {
  title: string;
  variant: 'primary' | 'danger';
  label: string;
  ariaLabel: string;
}

/**
 * Configuración para cada tipo de acción de crédito
 */
export const ACTION_CONFIG: Record<CreditAction, ActionConfig> = {
  APPROVED: {
    title: 'Confirmar Aprobación',
    variant: 'primary',
    label: 'aprobación',
    ariaLabel: 'aprobación',
  },
  REJECTED: {
    title: 'Confirmar Rechazo',
    variant: 'danger',
    label: 'rechazo',
    ariaLabel: 'rechazo',
  },
};

/**
 * Obtiene la configuración para una acción específica
 */
export const getActionConfig = (action: CreditAction | null): ActionConfig | null => {
  if (!action) return null;
  return ACTION_CONFIG[action];
};

/**
 * Obtiene el título del modal según la acción
 */
export const getModalTitle = (action: CreditAction | null): string => {
  const config = getActionConfig(action);
  return config?.title || 'Confirmar Acción';
};

/**
 * Obtiene la variante del botón según la acción
 */
export const getButtonVariant = (action: CreditAction | null): 'primary' | 'danger' => {
  const config = getActionConfig(action);
  return config?.variant || 'primary';
};

/**
 * Obtiene el label para aria-label según la acción
 */
export const getAriaLabel = (action: CreditAction | null, prefix: string = 'Confirmar'): string => {
  const config = getActionConfig(action);
  return config ? `${prefix} ${config.ariaLabel}` : `${prefix} acción`;
};
