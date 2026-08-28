import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { 
  CheckCircle2, 
  AlertTriangle, 
  AlertOctagon, 
  Info, 
  X, 
  Sparkles, 
  ExternalLink,
  ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export type ToastVariant = 'success' | 'warning' | 'error' | 'info';

export interface ToastItem {
  id: string;
  variant: ToastVariant;
  title?: string;
  message: string;
  duration?: number; // in ms, default 4000
  timestamp?: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface ToastContextType {
  toasts: ToastItem[];
  addToast: (toast: Omit<ToastItem, 'id'> | string, variant?: ToastVariant) => string;
  removeToast: (id: string) => void;
  clearAllToasts: () => void;
  showSuccess: (message: string, title?: string) => string;
  showWarning: (message: string, title?: string) => string;
  showError: (message: string, title?: string) => string;
  showInfo: (message: string, title?: string) => string;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

interface ToastProviderProps {
  children: React.ReactNode;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (toast: Omit<ToastItem, 'id'> | string, defaultVariant: ToastVariant = 'success'): string => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
      let newToast: ToastItem;

      if (typeof toast === 'string') {
        newToast = {
          id,
          variant: defaultVariant,
          message: toast,
          duration: 4000,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        };
      } else {
        newToast = {
          ...toast,
          id,
          variant: toast.variant || defaultVariant,
          duration: toast.duration ?? 4000,
          timestamp: toast.timestamp || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        };
      }

      setToasts((prev) => [...prev.slice(-4), newToast]); // Keep max 5 on screen
      return id;
    },
    []
  );

  const showSuccess = useCallback((message: string, title?: string) => {
    return addToast({ variant: 'success', message, title, duration: 4000 });
  }, [addToast]);

  const showWarning = useCallback((message: string, title?: string) => {
    return addToast({ variant: 'warning', message, title, duration: 5000 });
  }, [addToast]);

  const showError = useCallback((message: string, title?: string) => {
    return addToast({ variant: 'error', message, title, duration: 6000 });
  }, [addToast]);

  const showInfo = useCallback((message: string, title?: string) => {
    return addToast({ variant: 'info', message, title, duration: 4000 });
  }, [addToast]);

  const clearAllToasts = useCallback(() => {
    setToasts([]);
  }, []);

  return (
    <ToastContext.Provider
      value={{
        toasts,
        addToast,
        removeToast,
        clearAllToasts,
        showSuccess,
        showWarning,
        showError,
        showInfo,
      }}
    >
      {children}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </ToastContext.Provider>
  );
};

interface ToastContainerProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  return (
    <aside
      aria-live="polite"
      aria-label="Notificaciones del sistema"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm sm:max-w-md w-full pointer-events-none px-3 sm:px-0"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <SingleToast key={toast.id} toast={toast} onDismiss={() => onDismiss(toast.id)} />
        ))}
      </AnimatePresence>
    </aside>
  );
};

interface SingleToastProps {
  toast: ToastItem;
  onDismiss: () => void;
}

const SingleToast: React.FC<SingleToastProps> = ({ toast, onDismiss }) => {
  const [isPaused, setIsPaused] = useState(false);
  const duration = toast.duration || 4000;

  useEffect(() => {
    if (duration <= 0 || isPaused) return;

    const timer = setTimeout(() => {
      onDismiss();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, isPaused, onDismiss]);

  // Variant styling configurations
  const config = {
    success: {
      border: 'border-emerald-500/50 hover:border-emerald-400',
      bg: 'bg-[#091811]/95',
      glow: 'shadow-emerald-950/80 shadow-2xl',
      badgeBg: 'bg-emerald-950/80 border-emerald-500/40 text-emerald-400',
      textAccent: 'text-emerald-400',
      titleDefault: 'Operación Exitosa',
      barColor: 'bg-gradient-to-r from-emerald-500 to-teal-400',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />,
    },
    warning: {
      border: 'border-amber-500/50 hover:border-amber-400',
      bg: 'bg-[#1a1205]/95',
      glow: 'shadow-amber-950/80 shadow-2xl',
      badgeBg: 'bg-amber-950/80 border-amber-500/40 text-amber-400',
      textAccent: 'text-amber-400',
      titleDefault: 'Advertencia del Sistema',
      barColor: 'bg-gradient-to-r from-amber-500 to-yellow-400',
      icon: <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />,
    },
    error: {
      border: 'border-rose-500/50 hover:border-rose-400',
      bg: 'bg-[#1c080e]/95',
      glow: 'shadow-rose-950/80 shadow-2xl',
      badgeBg: 'bg-rose-950/80 border-rose-500/40 text-rose-400',
      textAccent: 'text-rose-400',
      titleDefault: 'Alerta / Discrepancia',
      barColor: 'bg-gradient-to-r from-rose-500 to-red-400',
      icon: <AlertOctagon className="w-5 h-5 text-rose-400 shrink-0" />,
    },
    info: {
      border: 'border-purple-500/50 hover:border-purple-400',
      bg: 'bg-[#0f071d]/95',
      glow: 'shadow-purple-950/80 shadow-2xl',
      badgeBg: 'bg-purple-950/80 border-purple-500/40 text-purple-300',
      textAccent: 'text-purple-300',
      titleDefault: 'Información Abisal',
      barColor: 'bg-gradient-to-r from-purple-500 to-indigo-400',
      icon: <Sparkles className="w-5 h-5 text-purple-400 shrink-0" />,
    },
  }[toast.variant];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 25, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, y: 15 }}
      transition={{ duration: 0.2 }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      role="alert"
      className={`pointer-events-auto relative w-full rounded-2xl border ${config.border} ${config.bg} ${config.glow} backdrop-blur-xl p-4 transition-all overflow-hidden flex flex-col gap-2.5`}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Left Icon */}
        <div className="mt-0.5">{config.icon}</div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <h4 className={`font-cinzel text-xs font-bold tracking-wide uppercase ${config.textAccent}`}>
              {toast.title || config.titleDefault}
            </h4>
            {toast.timestamp && (
              <span className="text-[10px] font-mono text-purple-300/60 ml-auto">
                {toast.timestamp}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-100 font-rajdhani font-semibold leading-snug break-words">
            {toast.message}
          </p>

          {/* Action button if provided */}
          {toast.actionLabel && toast.onAction && (
            <button
              onClick={() => {
                toast.onAction?.();
                onDismiss();
              }}
              className="mt-2 text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-purple-900/60 hover:bg-purple-800 text-amber-300 border border-amber-500/40 hover:border-amber-400 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>{toast.actionLabel}</span>
              <ExternalLink className="w-3 h-3 text-amber-400" />
            </button>
          )}
        </div>

        {/* Close Button */}
        <button
          onClick={onDismiss}
          aria-label="Cerrar notificación"
          className="p-1 rounded-lg text-purple-400/80 hover:text-white hover:bg-purple-900/50 transition-colors cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Progress countdown bar */}
      {duration > 0 && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/40 overflow-hidden">
          <motion.div
            initial={{ width: '100%' }}
            animate={{ width: isPaused ? '100%' : '0%' }}
            transition={{ duration: duration / 1000, ease: 'linear' }}
            className={`h-full ${config.barColor}`}
          />
        </div>
      )}
    </motion.div>
  );
};
