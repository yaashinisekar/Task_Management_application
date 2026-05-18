import { useEffect, useState } from 'react';

const initialMessage = { type: 'info', message: '' };

export default function Toast() {
  const [toast, setToast] = useState(initialMessage);

  useEffect(() => {
    const handle = (event) => {
      setToast({ type: event.detail.type, message: event.detail.message });
      window.setTimeout(() => setToast(initialMessage), 3000);
    };
    window.addEventListener('task-manager-toast', handle);
    return () => window.removeEventListener('task-manager-toast', handle);
  }, []);

  if (!toast.message) return null;

  return (
    <div className="fixed bottom-6 right-6 max-w-sm rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xl">
      <div className={`font-semibold ${toast.type === 'success' ? 'text-emerald-600' : 'text-rose-600'}`}>
        {toast.type === 'success' ? 'Success' : 'Error'}
      </div>
      <p className="mt-1 text-sm text-slate-700">{toast.message}</p>
    </div>
  );
}
