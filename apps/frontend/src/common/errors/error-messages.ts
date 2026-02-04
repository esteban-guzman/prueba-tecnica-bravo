export const ERROR_MESSAGES = {
  UNKNOWN: 'Ha ocurrido un error inesperado',
  NETWORK: 'Error de conexión. Por favor verifica tu internet',
  TIMEOUT: 'La petición ha tardado demasiado. Por favor intenta de nuevo',
  UNAUTHORIZED: 'No tienes permisos para realizar esta acción',
  FORBIDDEN: 'Acceso denegado',
  TOKEN_EXPIRED: 'Tu sesión ha expirado. Por favor inicia sesión nuevamente',
  VALIDATION: 'Los datos proporcionados no son válidos',
  REQUIRED_FIELD: 'Este campo es requerido',
  CREDIT: {
    NOT_FOUND: 'No se encontró el crédito solicitado',
    CANNOT_APPROVE: {
      INVALID_STATUS: 'No se puede aprobar: El crédito no está en un estado válido para aprobación',
      HIGH_RISK: 'No se puede aprobar: El crédito tiene riesgo alto (HIGH)',
      MISSING_RISK_SCORE: 'No se puede aprobar: Falta evaluación de riesgo',
      GENERIC: 'No se puede aprobar: El crédito no cumple con los requisitos',
    },
    CANNOT_REJECT: {
      INVALID_STATUS: 'No se puede rechazar: El crédito no está en un estado válido para rechazo',
      GENERIC: 'No se puede rechazar: El crédito no está en un estado válido',
    },
    REJECTION_REASON_REQUIRED: 'La razón de rechazo es requerida',
    DOCUMENT_EXISTS: 'Un crédito con este número de documento ya existe',
    INVALID_DOCUMENT: 'El formato del documento no es válido',
    CREATE_ERROR: 'Error al crear el crédito. Por favor intenta de nuevo',
    UPDATE_STATUS_ERROR: 'Error al actualizar el estado del crédito',
  },

  HTTP: {
    400: 'Solicitud inválida',
    401: 'No autorizado',
    403: 'Acceso denegado',
    404: 'Recurso no encontrado',
    409: 'Conflicto: El recurso ya existe',
    422: 'Error de validación',
    500: 'Error del servidor',
    502: 'Error de gateway',
    503: 'Servicio no disponible',
  },
} as const;

export const SERVER_ERROR_MAPPINGS: Record<string, string> = {
  'cannot be approved': ERROR_MESSAGES.CREDIT.CANNOT_APPROVE.GENERIC,
  'cannot be rejected': ERROR_MESSAGES.CREDIT.CANNOT_REJECT.GENERIC,
  'Reason is required': ERROR_MESSAGES.CREDIT.REJECTION_REASON_REQUIRED,
  HIGH: ERROR_MESSAGES.CREDIT.CANNOT_APPROVE.HIGH_RISK,
  'risk score': ERROR_MESSAGES.CREDIT.CANNOT_APPROVE.MISSING_RISK_SCORE,
};

export function getErrorMessage(serverMessage: string, statusCode?: number): string {
  for (const [key, message] of Object.entries(SERVER_ERROR_MAPPINGS)) {
    if (serverMessage.includes(key)) {
      return message;
    }
  }

  if (statusCode && statusCode in ERROR_MESSAGES.HTTP) {
    return ERROR_MESSAGES.HTTP[statusCode as keyof typeof ERROR_MESSAGES.HTTP];
  }

  return serverMessage || ERROR_MESSAGES.UNKNOWN;
}
