import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Palette, Database, Landmark, MonitorCheck, Warehouse, TrendingUp,
  Bot, Zap, CheckCircle2, AlertTriangle, Globe, Plane, Package,
} from 'lucide-react';
import { DEPTS, STEPS } from '../data.js';
import { useSim } from '../store.js';
import BrandLogo from './BrandLogo.jsx';
import DistributorGrid from './DistributorGrid.jsx';

const ICONS = { Palette, Database, Landmark, MonitorCheck, Warehouse, TrendingUp };

export default function LaneBoard() {
  const { mode, steps, phaseIndex, script, planeFlying } = useSim();
  const activePhase = script[phaseIndex];
  const activeStep = activePhase?.step ?? -1;

  return (
    <div className="bg-white rounded-2xl card-shadow p-4 overflow-x-auto">
      <div className="min-w-[900px]">
        {DEPTS.map((dept, laneIdx) => {
          const step = STEPS.find((st) => DEPTS[laneIdx].id === st.dept);
          return (
            <div
              key={dept.id}
              className={`flex items-stretch gap-3 py-2 ${
                laneIdx < DEPTS.length - 1 ? 'border-b border-slate-100' : ''
              }`}
            >
              {/* Lane label */}
              <div
                className="w-36 shrink-0 flex items-center gap-2 rounded-xl px-3 py-2"
                style={{ background: `${dept.color}0D` }}
              >
                {React.createElement(ICONS[dept.icon], { size: 17, color: dept.color })}
                <span className="text-[13px] font-semibold" style={{ color: dept.color }}>
                  {dept.name}
                </span>
              </div>

              {/* 6 columns */}
              <div className="grid grid-cols-6 gap-3 flex-1">
                {STEPS.map((st) => (
                  <div key={st.id} className="min-h-[86px] flex">
                    {st.dept === dept.id ? (
                      <StepCard
                        step={st}
                        state={steps[st.id]}
                        active={activeStep === st.id}
                        mode={mode}
                        dept={dept}
                        planeFlying={planeFlying && st.hq}
                      />
                    ) : (
                      <ConnectorCell colIdx={st.id} laneDept={dept.id} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* Distributor grid appears under lanes during step 5 */}
        <DistributorGrid />
      </div>
    </div>
  );
}

function ConnectorCell() {
  return <div className="flex-1 rounded-xl border border-dashed border-slate-100" />;
}

function StepCard({ step, state, active, mode, dept, planeFlying }) {
  const status = state.status;
  const isAgent = mode === 'agent';

  const border =
    status === 'error'
      ? '2px solid #DC2626'
      : status === 'done'
      ? '1.5px solid #10B981'
      : active
      ? `2px solid ${dept.color}`
      : '1.5px dashed #CBD5E1';

  return (
    <motion.div
      layout
      animate={{
        scale: status === 'done' ? 0.97 : active ? 1.02 : 1,
        opacity: status === 'pending' ? 0.75 : 1,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={`relative flex-1 rounded-xl p-2.5 bg-white ${active ? 'glow-pulse' : ''}`}
      style={{ border, '--glow': `${dept.color}55` }}
    >
      <div className="flex items-start justify-between gap-1">
        <span
          className="text-[10px] font-bold uppercase tracking-wide"
          style={{ color: status === 'pending' ? '#94A3B8' : dept.color }}
        >
          Step {step.id + 1}
        </span>
        <StatusBadge status={status} />
      </div>

      <p className="text-[12.5px] font-semibold leading-tight mt-0.5 text-slate-800">
        {step.title}
      </p>

      <p className="text-[10.5px] text-slate-500 leading-snug mt-1 line-clamp-2">
        {isAgent ? step.agentAction : step.manualAction}
      </p>

      {/* AI + system chips (agent mode) */}
      {isAgent && (
        <div className="flex flex-wrap gap-1 mt-1.5">
          {[...(step.aiChips || []), ...(step.systems || []), ...(step.channels || [])].map(
            (chip, i) => (
              <span
                key={i}
                className={`inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[9px] font-medium transition-all ${
                  active || status === 'done'
                    ? 'border-slate-200 bg-slate-50 text-slate-600'
                    : 'border-slate-100 bg-white text-slate-300 grayscale'
                }`}
              >
                <BrandLogo {...chip} size={11} />
                {chip.label}
              </span>
            )
          )}
        </div>
      )}

      {/* Output artifact when done */}
      <AnimatePresence>
        {status === 'done' && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-1.5 text-[10.5px] font-semibold text-emerald-700 bg-emerald-50 rounded-lg px-2 py-1"
          >
            {mode === 'manual' && step.manualOutput ? step.manualOutput : step.output}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Agent avatar escorting the token */}
      {active && (
        <motion.div
          layoutId="token"
          transition={{ type: 'spring', stiffness: 200, damping: 22 }}
          className="absolute -top-3 -right-3 z-10"
        >
          {isAgent ? (
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-fuchsia-500 to-violet-600 text-white shadow-lg glow-pulse" style={{ '--glow': 'rgba(168,85,247,.5)' }}>
              <Bot size={17} />
            </span>
          ) : (
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-600 text-white shadow-lg">
              <Package size={15} />
            </span>
          )}
        </motion.div>
      )}

      {/* HQ plane animation on Finance step */}
      <AnimatePresence>
        {planeFlying && (
          <motion.div
            initial={{ opacity: 0, x: 0, y: 0 }}
            animate={{ opacity: [0, 1, 1, 0.6], x: [0, 34, 60, 34], y: [0, -16, 0, -16] }}
            exit={{ opacity: 0, transition: { duration: 0.25, repeat: 0 } }}
            transition={{ duration: 2.4, repeat: Infinity }}
            className="absolute -top-4 right-8 z-10 flex items-center gap-1 text-sky-600"
          >
            <Plane size={15} />
            <Globe size={13} />
            <span className="text-[9px] font-bold whitespace-nowrap">Global HQ</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Zero-touch lightning */}
      {step.zeroTouch && active && mode === 'agent' && (
        <motion.span
          animate={{ opacity: [1, 0.2, 1], scale: [1, 1.35, 1] }}
          transition={{ duration: 0.55, repeat: Infinity }}
          className="absolute -top-2 -left-2 text-amber-400"
        >
          <Zap size={20} fill="currentColor" />
        </motion.span>
      )}
    </motion.div>
  );
}

function StatusBadge({ status }) {
  if (status === 'done') return <CheckCircle2 size={14} className="text-emerald-500" />;
  if (status === 'error') return <AlertTriangle size={14} className="text-red-500" />;
  if (status === 'active')
    return (
      <motion.span
        animate={{ opacity: [1, 0.35, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
        className="w-2 h-2 rounded-full bg-sky-500 mt-0.5"
      />
    );
  return <span className="w-2 h-2 rounded-full bg-slate-200 mt-0.5" />;
}
