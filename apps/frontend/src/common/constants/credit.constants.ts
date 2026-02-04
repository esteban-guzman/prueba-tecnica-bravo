export const REJECTION_REASON = {
  MIN_LENGTH: 10,
  MAX_LENGTH: 500,
} as const;

export const ACTIONABLE_STATUSES = ['RISK_EVALUATION', 'ADDITIONAL_REVIEW'] as const;

export const CREDIT_ACTION_MESSAGES = {
  APPROVE_DISABLED_INVALID_STATUS: 'El crédito no está en un estado válido para aprobación',
  APPROVE_DISABLED_MISSING_RISK_SCORE: 'Falta evaluación de riesgo',
  APPROVE_DISABLED_HIGH_RISK: 'No se puede aprobar: El crédito tiene riesgo alto (HIGH)',
  REJECTION_REASON_REQUIRED: `Por favor proporciona una razón para el rechazo (mínimo ${REJECTION_REASON.MIN_LENGTH} caracteres)`,
  REJECTION_REASON_TOO_SHORT: `La razón debe tener al menos ${REJECTION_REASON.MIN_LENGTH} caracteres.`,
  REJECTION_REASON_VALID: 'Longitud válida',
  CONFIRM_APPROVAL: '¿Estás seguro de que quieres aprobar este crédito?',
  CANNOT_APPROVE_TITLE: 'No se puede aprobar este crédito:',
} as const;

export const EMPLOYMENT_TYPES = [
  { value: 'EMPLOYED', label: 'Empleado' },
  { value: 'SELF_EMPLOYED', label: 'Trabajador Independiente' },
  { value: 'CONTRACTOR', label: 'Contratista' },
  { value: 'RETIRED', label: 'Jubilado' },
  { value: 'UNEMPLOYED', label: 'Desempleado' },
] as const;

export const EMPLOYMENT_TYPE_LABELS: Record<string, string> = {
  EMPLOYED: 'Empleado',
  SELF_EMPLOYED: 'Trabajador Independiente',
  CONTRACTOR: 'Contratista',
  RETIRED: 'Jubilado',
  UNEMPLOYED: 'Desempleado',
} as const;

export function getEmploymentTypeLabel(employmentType: string): string {
  return EMPLOYMENT_TYPE_LABELS[employmentType] || employmentType;
}

export const CREDIT_STATUSES = [
  { value: '', label: 'Todos los Estados' },
  { value: 'PENDING', label: 'Pendiente' },
  { value: 'RISK_EVALUATION', label: 'En Evaluación' },
  { value: 'ADDITIONAL_REVIEW', label: 'Revisión' },
  { value: 'APPROVED', label: 'Aprobado' },
  { value: 'REJECTED', label: 'Rechazado' },
  { value: 'CANCELLED', label: 'Cancelado' },
  { value: 'DISBURSED', label: 'Desembolsado' },
] as const;

export const COUNTRIES = [
  { value: 'ES', label: 'España' },
  { value: 'MX', label: 'México' },
  { value: 'PT', label: 'Portugal' },
] as const;

export const COUNTRY_NAMES: Record<string, string> = {
  ES: 'España',
  MX: 'México',
  PT: 'Portugal',
} as const;

export const COUNTRY_FLAGS: Record<string, string> = {
  ES: '🇪🇸',
  MX: '🇲🇽',
  PT: '🇵🇹',
} as const;

export function getCountryFlag(country: string): string {
  return COUNTRY_FLAGS[country.toUpperCase()] || '';
}

export function getCountryName(country: string): string {
  return COUNTRY_NAMES[country.toUpperCase()] || country;
}
