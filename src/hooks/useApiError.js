import { useCallback } from 'react';
import { useSnackbar } from 'notistack';

/**
 * Extrae mensaje de error de respuesta API de Axios
 */
export const getApiErrorMessage = (error, fallback = 'Ha ocurrido un error') => {
  if (!error?.response?.data) return fallback;
  const { data } = error.response;
  if (data.message) return data.message;
  if (data.title) return data.title;
  if (data.errors && typeof data.errors === 'object') {
    const messages = Object.values(data.errors).flat();
    return messages.filter(Boolean).join(', ') || fallback;
  }
  return fallback;
};

/**
 * Custom hook para manejo consistente de errores de API con Snackbar
 */
export const useApiError = () => {
  const { enqueueSnackbar } = useSnackbar();

  const showError = useCallback(
    (error, fallbackMessage) => {
      const message = getApiErrorMessage(error, fallbackMessage);
      enqueueSnackbar(message, { variant: 'error' });
    },
    [enqueueSnackbar]
  );

  const showSuccess = useCallback(
    (message) => {
      enqueueSnackbar(message, { variant: 'success' });
    },
    [enqueueSnackbar]
  );

  return { showError, showSuccess, getApiErrorMessage };
};
