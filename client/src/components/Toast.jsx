import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const Toast = ({ toast, onClose }) => {
  if (!toast.show) return null;

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-[#FDF0D5] shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />,
    info: <Info className="w-5 h-5 text-[#F4E2BB] shrink-0" />
  };

  const borders = {
    success: 'border-[#F4E2BB] bg-[#29221F]/95 text-[#FDF0D5]',
    error: 'border-rose-500/40 bg-rose-950/90 text-rose-200',
    info: 'border-[#4A423D] bg-[#29221F]/95 text-slate-200'
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] max-w-md w-full animate-fade-in px-4 sm:px-0">
      <div className={`flex items-start gap-3 p-4 rounded-xl border backdrop-blur-md shadow-2xl ${borders[toast.type] || borders.info}`}>
        {icons[toast.type]}
        <div className="flex-1 text-sm font-medium leading-relaxed">
          {toast.message}
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white transition-colors p-1 rounded-md"
          aria-label="Close notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Toast;
