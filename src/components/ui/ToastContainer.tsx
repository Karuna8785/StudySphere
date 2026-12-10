import { X, CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { useStudySphere } from '../../hooks/useStudySphere';

export function ToastContainer() {
  const { toasts, dismissToast } = useStudySphere();
  if (toasts.length === 0) return null;

  return (
    <div
      className="no-print"
      style={{
        position: 'fixed',
        bottom: '1.25rem',
        right: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        zIndex: 120,
      }}
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="animate-fade-up"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-md)',
            background: 'var(--color-plum)',
            color: 'var(--color-blush)',
            boxShadow: 'var(--shadow-lg)',
            minWidth: 260,
          }}
        >
          {toast.type === 'success' && <CheckCircle2 size={18} />}
          {toast.type === 'info' && <Info size={18} />}
          {toast.type === 'warning' && <AlertTriangle size={18} />}
          <span style={{ flex: 1, fontSize: '0.88rem', fontWeight: 500 }}>{toast.title}</span>
          <button
            onClick={() => dismissToast(toast.id)}
            style={{ color: 'var(--color-blush)' }}
            aria-label="Dismiss"
          >
            <X size={15} />
          </button>
        </div>
      ))}
    </div>
  );
}
