import React, { useContext } from 'react';
import { ToastContext } from '../context/ToastContext';

export default function Toast() {
  const { toasts, removeToast } = useContext(ToastContext);

  const getToastClasses = (type) => {
    const baseClasses = 'px-4 py-3 rounded-lg shadow-lg text-white font-semibold flex justify-between items-center gap-4 animate-slide-in';
    switch (type) {
      case 'success':
        return `${baseClasses} bg-green-500`;
      case 'error':
        return `${baseClasses} bg-red-500`;
      case 'warning':
        return `${baseClasses} bg-yellow-500`;
      case 'info':
      default:
        return `${baseClasses} bg-blue-500`;
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
      {toasts. map((toast) => (
        <div key={toast.id} className={getToastClasses(toast.type)}>
          <span>{toast.message}</span>
          <button
            onClick={() => removeToast(toast.id)}
            className="text-white hover:opacity-75 transition text-lg font-bold"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
