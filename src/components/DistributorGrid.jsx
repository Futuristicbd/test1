import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Warehouse, ShieldCheck, AlertTriangle } from 'lucide-react';
import { useSim } from '../store.js';

const STYLES = {
  unknown: 'bg-slate-100 text-slate-400 border-slate-200',
  cleared: 'bg-emerald-50 text-emerald-700 border-emerald-300',
  held: 'bg-red-50 text-red-700 border-red-300',
  conflict: 'bg-red-600 text-white border-red-700',
};

export default function DistributorGrid() {
  const { distributorsVisible, distributors, mode } = useSim();

  return (
    <AnimatePresence>
      {distributorsVisible && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="overflow-hidden"
        >
          <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/50 p-3">
            <div className="flex items-center gap-2 mb-2">
              <Warehouse size={15} className="text-amber-600" />
              <span className="text-xs font-bold text-amber-800">
                Distributor Stock Check — hold promo dispatch where regular stock ≥ 70%
              </span>
              {mode === 'manual' && (
                <span className="text-[10px] font-medium text-amber-700 bg-amber-100 rounded-full px-2 py-0.5">
                  manual phone survey — rule not applied
                </span>
              )}
            </div>
            <div className="grid grid-cols-5 lg:grid-cols-10 gap-2">
              {distributors.map((d) => (
                <motion.div
                  key={d.name}
                  layout
                  animate={d.status === 'conflict' ? { x: [0, -3, 3, -3, 0] } : {}}
                  transition={d.status === 'conflict' ? { duration: 0.4, repeat: 3 } : {}}
                  title={
                    d.status === 'held'
                      ? `Regular stock: ${d.stock}% — dispatch held`
                      : d.status === 'conflict'
                      ? `Regular stock: ${d.stock}% — conflict found AFTER dispatch!`
                      : `Regular stock: ${d.stock}%`
                  }
                  className={`rounded-lg border px-1.5 py-1.5 text-center cursor-help ${STYLES[d.status]}`}
                >
                  <div className="text-[10px] font-bold leading-tight">{d.name}</div>
                  <div className="text-[9px] font-medium opacity-80">{d.stock}% reg.</div>
                  <div className="flex justify-center mt-0.5">
                    {d.status === 'cleared' && <ShieldCheck size={11} />}
                    {(d.status === 'held' || d.status === 'conflict') && (
                      <AlertTriangle size={11} />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
