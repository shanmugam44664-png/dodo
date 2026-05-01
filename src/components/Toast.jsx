import { useCart } from '../context/CartContext';

function ToastItem({ toast, onClose }) {
  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  return (
    <div className={`toast toast-${toast.type}`}>
      <span className="toast-icon">{icons[toast.type] || '●'}</span>
      <span className="toast-msg">{toast.message}</span>
      <button className="toast-close" onClick={() => onClose(toast.id)}>×</button>
    </div>
  );
}

export default function Toast() {
  const { toasts, removeToast } = useCart();

  return (
    <div className="toast-container">
      {toasts.map(t => (
        <ToastItem key={t.id} toast={t} onClose={removeToast} />
      ))}
    </div>
  );
}
