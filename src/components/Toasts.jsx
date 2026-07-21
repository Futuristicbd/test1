import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, ShieldCheck, Clock, X } from 'lucide-react';
import { useSim } from '../store.js';

const STYLES = {
  error: { bg: 'bg-red-600', icon: <AlertTriangle size={18} /> },
  success: { bg: 'bg-emerald-600', icon: <ShieldCheck size={18} /> },
  warn: { bg: 'bg-amber-500', icon: <Clock size={18} /> },
};

function Toast({ toast }) {
  const dismissToast = useSim((s) => s.dismissToast);
  useEffect(() => {
    const t = setTimeout(() => dismissToast(toast.id), 7000);
    return () => clearTimeout(t);
  }, [toast.id, dismissToast]);

  const style = STYLES[toast.type] || STYLES.warn;
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 80 }}
      className={`${style.bg} text-white rounded-xl shadow-2xl p-3.5 w-80 flex gap-3`}
    >
      <span className="shrink-0 mt-0.5">{style.icon}</span>
      <div className="min-w-0">
        <p className="text-[13px] font-bold leading-tight">{toast.title}</p>
        <p className="text-[11px] opacity-90 leading-snug mt-1">{toast.body}</p>
      </div>
      <button
        onClick={() => dismissToast(toast.id)}
        className="shrink-0 self-start opacity-70 hover:opacity-100"
      >
        <X size={14} />
      </button>
    </motion.div>
  );
}

export default function Toasts() {
  const toasts = useSim((s) => s.toasts);
  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2">
      <AnimatePresence>
        {toasts.map((t) => (
          <Toast key={t.id} toast={t} />
        ))}
      </AnimatePresence>
    </div>
  );
}
