import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownUp } from 'lucide-react';
import Header from './components/Header.jsx';
import LaneBoard from './components/LaneBoard.jsx';
import N8nStrip from './components/N8nStrip.jsx';
import StatusBoard from './components/StatusBoard.jsx';
import KpiFooter from './components/KpiFooter.jsx';
import ApprovalModal from './components/ApprovalModal.jsx';
import Toasts from './components/Toasts.jsx';
import BrandLogo from './components/BrandLogo.jsx';
import ControlTower from './components/ControlTower.jsx';
import { INPUT_SYSTEMS, OUTPUT_CHANNELS } from './data.js';
import { useSim } from './store.js';

export default function App() {
  const mode = useSim((s) => s.mode);
  const view = useSim((s) => s.view);

  if (view === 'dashboard') {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 p-4 lg:p-5 max-w-[1600px] w-full mx-auto">
          <ControlTower />
        </main>
        <ApprovalModal />
        <Toasts />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 p-4 lg:p-5 max-w-[1600px] w-full mx-auto grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4 items-start">
        <div className="space-y-3 min-w-0">
          {/* Connected systems ribbon */}
          <div className="flex items-center gap-3 bg-white rounded-2xl card-shadow px-4 py-2 overflow-x-auto">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 whitespace-nowrap">
              Input Sources
            </span>
            {INPUT_SYSTEMS.map((sys) => (
              <span
                key={sys.label}
                className="flex items-center gap-1.5 text-[11px] font-medium text-slate-600 whitespace-nowrap"
              >
                <BrandLogo {...sys} size={14} /> {sys.label}
              </span>
            ))}
            <ArrowDownUp size={13} className="text-slate-300 shrink-0" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 whitespace-nowrap">
              Delivery
            </span>
            {OUTPUT_CHANNELS.map((ch) => (
              <span
                key={ch.label}
                className="flex items-center gap-1.5 text-[11px] font-medium text-slate-600 whitespace-nowrap"
              >
                <BrandLogo {...ch} size={14} /> {ch.label}
              </span>
            ))}
          </div>

          <N8nStrip />
          <LaneBoard />
          <KpiFooter />

          <motion.p
            key={mode}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-[11px] text-slate-400 pb-2"
          >
            {mode === 'manual'
              ? 'AS-IS: siloed handoffs, invisible approvals, conflicts discovered after dispatch. Toggle to AI AGENT mode and run the same SOP.'
              : 'TO-BE: same 6-step SOP, orchestrated by n8n + multi-AI agents — with human approval gates where they matter.'}
          </motion.p>
        </div>

        <StatusBoard />
      </main>

      <ApprovalModal />
      <Toasts />
    </div>
  );
}
