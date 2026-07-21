import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { N8N_NODES } from '../data.js';
import { useSim } from '../store.js';
import BrandLogo from './BrandLogo.jsx';

export default function N8nStrip() {
  const { mode, n8nActive } = useSim();

  return (
    <AnimatePresence>
      {mode === 'agent' && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="bg-[#1a1333] rounded-2xl card-shadow px-4 py-2.5 flex items-center gap-3 overflow-x-auto"
        >
          <div className="flex items-center gap-2 shrink-0">
            <BrandLogo slug="n8n" label="n8n" color="EA4B71" size={20} />
            <span className="text-xs font-bold text-white whitespace-nowrap">
              n8n Orchestration
            </span>
          </div>
          <div className="h-5 w-px bg-white/15 shrink-0" />
          <div className="flex items-center gap-1.5">
            {N8N_NODES.map((node, i) => (
              <React.Fragment key={node}>
                <motion.span
                  animate={
                    n8nActive === i
                      ? { scale: [1, 1.08, 1], opacity: 1 }
                      : { scale: 1, opacity: n8nActive > i ? 0.85 : 0.35 }
                  }
                  transition={n8nActive === i ? { duration: 0.9, repeat: Infinity } : {}}
                  className={`px-3 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap ${
                    n8nActive === i
                      ? 'bg-[#EA4B71] text-white shadow-[0_0_14px_rgba(234,75,113,0.6)]'
                      : n8nActive > i
                      ? 'bg-white/15 text-pink-200'
                      : 'bg-white/5 text-slate-400'
                  }`}
                >
                  {node}
                </motion.span>
                {i < N8N_NODES.length - 1 && (
                  <ChevronRight size={13} className="text-white/30 shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
          <span className="ml-auto text-[10px] text-slate-400 whitespace-nowrap hidden lg:block">
            Connects Apps · Transforms Data · Orchestrates AI · Delivers Results
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
