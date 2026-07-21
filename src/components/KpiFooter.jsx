import React from 'react';
import { Clock, Users, Bot, Hourglass, PiggyBank } from 'lucide-react';
import { useSim } from '../store.js';
import { fmtSim } from '../data.js';

export default function KpiFooter() {
  const { mode, simHours, kpi } = useSim();
  const manual = mode === 'manual';

  const items = [
    {
      icon: Clock,
      label: 'Elapsed Time',
      value: fmtSim(mode, simHours),
      accent: manual ? 'text-red-600' : 'text-emerald-600',
    },
    {
      icon: Users,
      label: 'Manual Touchpoints Eliminated',
      value: manual ? '0' : String(kpi.touchpoints),
      accent: manual ? 'text-slate-500' : 'text-violet-600',
    },
    {
      icon: Bot,
      label: 'Steps Automated',
      value: `${manual ? 0 : kpi.stepsAutomated} / 6`,
      accent: manual ? 'text-slate-500' : 'text-fuchsia-600',
    },
    {
      icon: Hourglass,
      label: 'Approval Wait Time',
      value: manual
        ? `${(kpi.approvalWaitH / 24).toFixed(1)} days`
        : `${Math.round(kpi.approvalWaitH * 60)} min`,
      accent: manual ? 'text-amber-600' : 'text-teal-600',
    },
    {
      icon: PiggyBank,
      label: 'Est. Cost Saved',
      value: manual ? '$0' : `$${kpi.costSaved.toLocaleString()}`,
      accent: manual ? 'text-slate-500' : 'text-emerald-600',
    },
  ];

  return (
    <footer className="bg-[#0F2A43] rounded-2xl card-shadow px-4 py-3 grid grid-cols-2 md:grid-cols-5 gap-3">
      {items.map(({ icon: Icon, label, value, accent }) => (
        <div key={label} className="flex items-center gap-3 bg-white/5 rounded-xl px-3 py-2.5">
          <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 text-teal-300 shrink-0">
            <Icon size={17} />
          </span>
          <div className="min-w-0">
            <p className={`text-base font-extrabold leading-tight tabular-nums brightness-150 ${accent}`}>
              {value}
            </p>
            <p className="text-[10px] text-slate-400 font-medium leading-tight">{label}</p>
          </div>
        </div>
      ))}
    </footer>
  );
}
