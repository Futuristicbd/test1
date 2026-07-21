import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Radio, Bot, AlertTriangle, CheckCircle2, Info, PauseCircle } from 'lucide-react';
import { useSim } from '../store.js';

const TYPE_ICON = {
  info: <Info size={12} className="text-sky-500 shrink-0 mt-0.5" />,
  warn: <PauseCircle size={12} className="text-amber-500 shrink-0 mt-0.5" />,
  error: <AlertTriangle size={12} className="text-red-500 shrink-0 mt-0.5" />,
  success: <CheckCircle2 size={12} className="text-emerald-500 shrink-0 mt-0.5" />,
  agent: <Bot size={12} className="text-violet-500 shrink-0 mt-0.5" />,
};

const FAKE_LINES = [
  'Finance: HQ approval received ✅',
  'Agent: SKU created in SAP',
  'Supply Chain: 3 distributors held',
  'Sales: payment confirmed 💳',
  'Agent: dispatch orders fired 🚚',
  'MIS: SKU live — zero touch ⚡',
];

export default function StatusBoard() {
  const { mode, events, distributors, distributorsVisible } = useSim();
  const manual = mode === 'manual';
  const held = distributors.filter((d) => d.status === 'held');

  return (
    <aside className="bg-white rounded-2xl card-shadow flex flex-col overflow-hidden min-h-[300px] lg:h-full relative">
      <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-2 bg-[#0F2A43] text-white">
        <Radio size={15} className={manual ? 'text-slate-400' : 'text-teal-300'} />
        <span className="text-sm font-bold">Live Status Board</span>
        <span className="text-[10px] text-slate-300 ml-auto">
          {manual ? 'per-department silos' : 'visible to ALL departments'}
        </span>
      </div>

      {manual ? (
        <div className="relative flex-1">
          <div className="fog p-4 space-y-2.5">
            {FAKE_LINES.map((line, i) => (
              <div key={i} className="text-xs text-slate-600 bg-slate-50 rounded-lg px-3 py-2">
                {line}
              </div>
            ))}
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center px-6">
            <span className="flex items-center justify-center w-12 h-12 rounded-full bg-slate-200 text-slate-500">
              <Lock size={22} />
            </span>
            <p className="text-sm font-bold text-slate-600">No cross-dept visibility</p>
            <p className="text-xs text-slate-400 leading-snug">
              In the manual process, each department only sees its own step. Status lives in
              inboxes and phone calls.
            </p>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-3 space-y-1.5 max-h-[420px] lg:max-h-none">
          {distributorsVisible && held.length > 0 && (
            <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 mb-1">
              <p className="text-[11px] font-bold text-red-700 mb-1">
                ⛔ On hold ({held.length})
              </p>
              {held.map((d) => (
                <p key={d.name} className="text-[10.5px] text-red-600">
                  {d.name} — regular stock {d.stock}%
                </p>
              ))}
            </div>
          )}
          <AnimatePresence initial={false}>
            {events.length === 0 && (
              <p className="text-xs text-slate-400 text-center pt-8">
                Press ▶ Run Simulation — every event lands here in real time.
              </p>
            )}
            {events.map((e) => (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex items-start gap-2 rounded-lg px-2.5 py-1.5 text-[11.5px] leading-snug ${
                  e.type === 'error'
                    ? 'bg-red-50'
                    : e.type === 'success'
                    ? 'bg-emerald-50'
                    : e.type === 'agent'
                    ? 'bg-violet-50'
                    : 'bg-slate-50'
                }`}
              >
                {TYPE_ICON[e.type] || TYPE_ICON.info}
                <span className="text-slate-700">
                  <span className="font-semibold">{e.dept}:</span> {e.text}
                  <span className="block text-[9.5px] text-slate-400 mt-0.5">{e.stamp}</span>
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </aside>
  );
}
