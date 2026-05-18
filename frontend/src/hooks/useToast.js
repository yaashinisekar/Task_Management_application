import { useCallback } from 'react';

const emitToast = (type, message) => {
  window.dispatchEvent(new CustomEvent('task-manager-toast', { detail: { type, message } }));
};

export const useToast = () => {
  return {
    success: useCallback((message) => emitToast('success', message), []),
    error: useCallback((message) => emitToast('error', message), [])
  };
};
