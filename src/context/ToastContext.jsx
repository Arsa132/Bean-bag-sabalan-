import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { makeId } from '../lib/storage';

const ToastContext = createContext(null);

const DURATION = 3200;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), []);

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const toast = useCallback(
    (message, tone = 'success') => {
      const id = makeId('toast');
      setToasts((current) => [...current.slice(-2), { id, message, tone }]);
      timers.current.push(window.setTimeout(() => dismiss(id), DURATION));
    },
    [dismiss],
  );

  const value = useMemo(() => ({ toasts, toast, dismiss }), [toasts, toast, dismiss]);

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used inside a ToastProvider');
  return context;
}
