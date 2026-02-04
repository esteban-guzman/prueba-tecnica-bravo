export const isClient = (): boolean => {
  return typeof window !== 'undefined';
};

export const dispatchAuthChange = (): void => {
  if (isClient()) {
    window.dispatchEvent(new Event('auth-change'));
  }
};

export const dispatchStorageChange = (): void => {
  if (isClient()) {
    window.dispatchEvent(new Event('local-storage-change'));
  }
};
