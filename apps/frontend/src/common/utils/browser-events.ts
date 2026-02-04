/**
 * Verifica si el código se está ejecutando en el cliente (navegador)
 */
export const isClient = (): boolean => {
  return typeof window !== 'undefined';
};

/**
 * Dispara el evento 'auth-change' solo si estamos en el cliente
 */
export const dispatchAuthChange = (): void => {
  if (isClient()) {
    window.dispatchEvent(new Event('auth-change'));
  }
};

/**
 * Dispara el evento 'local-storage-change' solo si estamos en el cliente
 */
export const dispatchStorageChange = (): void => {
  if (isClient()) {
    window.dispatchEvent(new Event('local-storage-change'));
  }
};
