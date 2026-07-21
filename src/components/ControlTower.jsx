import React from 'react';
import { motion } from 'framer-motion';
import {
  Bot, User, Clock, Hourglass, Users, PiggyBank, ShieldCheck, AlertTriangle,
  CheckCircle2, Warehouse, Activity, TrendingDown,
} from 'lucide-react';
import { useSim } from '../store.js';
import { STEPS, DEPTS, BASELINES, DISTRIBUTORS, HOLD_THRESHOLD, fmtSim } from '../data.js';

// Resolves the numbers shown for one mode column:
// live run (this mode is currently running) > last actual run > projected baseline.
function useModeStats(target) {
  const { mode, results, simHours, kpi, phaseIndex, finished } = useSim();
  const isLive = mode === target && phaseIndex >= 0 && !finished;
  if (isLive) {
    return { source: 'LIVE', simHours, kpi };
  }
  const r = results[target];
  if (r) return { source: 'ACTUAL RUN', simHours: r.simHours, kpi: r.kpi };
  const b = BASELINES[target];
  return {
    source: 'PROJECTED',
    simHours: b.simHours,
    kpi: {
      approvalWaitH: b.approvalWaitH,
      touchpoints: b.touchpoints,
      stepsAutomated: b.stepsAutomated,
      costSaved: b.costSaved,
    },
  };
}

const fmtDur = (h) =>
  h >= 24 ? `${(h / 24).toFixed(1)} days` : h >= 1 ? `${h.toFixed(1)} hrs` : `${Math.round(h * 60)} min`;

export default function ControlTower() {
  const manual = useModeStats('manual');
  const agent = useModeStats('agent');
  const { results, events, mode } = useSim();

  const pctFaster = Math.max(0, Math.round((1 - agent.simHours / Math.max(manual.simHours, 0.01)) * 100));

  const bars = [
    {
      icon: Clock, label: 'End-to-End Cycle Time',
      manualV: manual.simHours, agentV: agent.simHours,
      fmt: fmtDur,
    },
    {
      icon: Hourglass, label: 'Approval Wait Time',
      manualV: manual.kpi.approvalWaitH, agentV: agent.kpi.approvalWaitH,
      fmt: fmtDur,
    },
    {
      icon: Users, label: 'Manual Touchpoints Remaining (of 26)',
      manualV: 26, agentV: Math.max(0, 26 - agent.kpi.touchpoints),
      fmt: (v) => `${Math.round(v)}`,
    },
    {
      icon: PiggyBank, label: 'Cost of Manual Effort per Launch',
      manualV: 18400, agentV: Math.max(0, 18400 - agent.kpi.costSaved),
      fmt: (v) => `$${Math.round(v).toLocaleString()}`,
    },
  ];

  return (
    <div className="space-y-4">
      {/* Headline strip */}
      <div className="bg-gradient-to-r from-[#0F2A43] to-[#1a3a5c] rounded-2xl card-shadow px-5 py-4 flex flex-wrap items-center gap-x-8 gap-y-3 text-white">
        <div className="flex items-center gap-3">
          <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-teal-400/20 text-teal-300">
            <Activity size={20} />
          </span>
          <div>
            <h2 className="font-bold text-[15px] leading-tight">CP Launch Control Tower</h2>
            <p className="text-[11px] text-slate-300">Manual (AS-IS) vs AI Agent (TO-BE) — one SOP, two operating models</p>
          </div>
        </div>
        <Headline value={`${pctFaster}%`} label="faster end-to-end" icon={TrendingDown} accent="text-emerald-300" />
        <Headline value={`${agent.kpi.stepsAutomated}/6`} label="steps automated" icon={Bot} accent="text-fuchsia-300" />
        <Headline value={`$${agent.kpi.costSaved.toLocaleString()}`} label="est. saved per launch" icon={PiggyBank} accent="text-teal-300" />
        <Headline value="1" label="stock conflict prevented" icon={ShieldCheck} accent="text-emerald-300" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Mode summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ModeCard
            title="MANUAL (AS-IS)"
            icon={User}
            tone="manual"
            stats={manual}
            conflict={BASELINES.manual.conflict}
            hasRun={!!results.manual}
          />
          <ModeCard
            title="AI AGENT (TO-BE)"
            icon={Bot}
            tone="agent"
            stats={agent}
            conflict={BASELINES.agent.conflict}
            hasRun={!!results.agent}
          />
        </div>

        {/* Comparison bars */}
        <div className="bg-white rounded-2xl card-shadow p-4">
          <h3 className="text-[13px] font-bold text-slate-700 mb-3">Head-to-Head</h3>
          <div className="space-y-3.5">
            {bars.map(({ icon: Icon, label, manualV, agentV, fmt }) => {
              const max = Math.max(manualV, agentV, 0.01);
              return (
                <div key={label}>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 mb-1">
                    <Icon size={12} /> {label}
                  </div>
                  <CompareBar color="#DC2626" pct={(manualV / max) * 100} text={fmt(manualV)} tag="Manual" />
                  <div className="h-1" />
                  <CompareBar color="#059669" pct={(agentV / max) * 100} text={fmt(agentV)} tag="Agent" />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Step automation matrix */}
        <div className="bg-white rounded-2xl card-shadow p-4 overflow-x-auto">
          <h3 className="text-[13px] font-bold text-slate-700 mb-3">Automation Coverage by SOP Step</h3>
          <table className="w-full min-w-[520px] text-[11.5px]">
            <thead>
              <tr className="text-left text-slate-400">
                <th className="pb-2 font-semibold">Step</th>
                <th className="pb-2 font-semibold">Owner</th>
                <th className="pb-2 font-semibold">Manual (AS-IS)</th>
                <th className="pb-2 font-semibold">AI Agent (TO-BE)</th>
              </tr>
            </thead>
            <tbody>
              {STEPS.map((st) => {
                const dept = DEPTS.find((d) => d.id === st.dept);
                return (
                  <tr key={st.id} className="border-t border-slate-100">
                    <td className="py-2 font-semibold text-slate-700 pr-2">
                      {st.id + 1}. {st.title}
                    </td>
                    <td className="py-2 pr-2">
                      <span className="font-semibold" style={{ color: dept.color }}>{dept.name}</span>
                    </td>
                    <td className="py-2 pr-2">
                      <Pill tone="red">Email / phone / rekeying</Pill>
                    </td>
                    <td className="py-2">
                      <Pill tone={st.zeroTouch ? 'violet' : 'green'}>
                        {st.zeroTouch ? '⚡ Zero-touch' : st.hq || st.id === 0 ? '🤖 Automated + human gate' : '🤖 Fully automated'}
                      </Pill>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="space-y-4">
          {/* Distributor risk board */}
          <div className="bg-white rounded-2xl card-shadow p-4">
            <h3 className="text-[13px] font-bold text-slate-700 mb-3 flex items-center gap-2">
              <Warehouse size={15} className="text-amber-600" /> Distributor Risk Board
              <span className="text-[10px] font-medium text-slate-400">hold rule: regular stock ≥ {HOLD_THRESHOLD}%</span>
            </h3>
            <div className="grid grid-cols-5 gap-2">
              {DISTRIBUTORS.map((d) => {
                const held = d.stock >= HOLD_THRESHOLD;
                return (
                  <div
                    key={d.name}
                    className={`rounded-lg border px-1.5 py-1.5 text-center ${
                      held ? 'bg-red-50 border-red-300 text-red-700' : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    }`}
                    title={`Regular stock ${d.stock}% — ${held ? 'promo dispatch held' : 'cleared for promo'}`}
                  >
                    <div className="text-[10px] font-bold leading-tight">{d.name}</div>
                    <div className="w-full h-1.5 rounded-full bg-white/70 mt-1 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${held ? 'bg-red-500' : 'bg-emerald-500'}`}
                        style={{ width: `${d.stock}%` }}
                      />
                    </div>
                    <div className="text-[9px] font-medium mt-0.5">{d.stock}%</div>
                  </div>
                );
              })}
            </div>
            <p className="text-[10.5px] text-slate-500 mt-2">
              7 cleared / 3 held. In manual mode this rule is skipped and the Chattogram-2 conflict
              surfaces only after dispatch — a recall plus 3 days of rework.
            </p>
          </div>

          {/* Recent activity */}
          <div className="bg-white rounded-2xl card-shadow p-4">
            <h3 className="text-[13px] font-bold text-slate-700 mb-2">
              Latest Events <span className="text-[10px] font-medium text-slate-400">current {mode === 'agent' ? 'AI Agent' : 'Manual'} session</span>
            </h3>
            {events.length === 0 ? (
              <p className="text-[11px] text-slate-400">No run yet — switch to the Simulation view and press ▶ Run.</p>
            ) : (
              <div className="space-y-1 max-h-40 overflow-y-auto">
                {events.slice(0, 6).map((e) => (
                  <p key={e.id} className="text-[11px] text-slate-600 truncate">
                    <span className="text-slate-400">{e.stamp} · </span>
                    <span className="font-semibold">{e.dept}:</span> {e.text}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Headline({ value, label, icon: Icon, accent }) {
  return (
    <div className="flex items-center gap-2.5">
      <Icon size={17} className={accent} />
      <div>
        <p className={`text-lg font-extrabold leading-none tabular-nums ${accent}`}>{value}</p>
        <p className="text-[10px] text-slate-300 font-medium mt-0.5">{label}</p>
      </div>
    </div>
  );
}

function ModeCard({ title, icon: Icon, tone, stats, conflict, hasRun }) {
  const isAgent = tone === 'agent';
  return (
    <div
      className={`rounded-2xl card-shadow p-4 border-t-4 bg-white ${
        isAgent ? 'border-violet-500' : 'border-red-400'
      }`}
    >
      <div className="flex items-center gap-2 mb-1">
        <span
          className={`flex items-center justify-center w-8 h-8 rounded-lg text-white ${
            isAgent ? 'bg-gradient-to-br from-fuchsia-500 to-violet-600' : 'bg-slate-500'
          }`}
        >
          <Icon size={16} />
        </span>
        <div>
          <p className="text-[12.5px] font-extrabold text-slate-800 leading-tight">{title}</p>
          <SourceTag source={stats.source} />
        </div>
      </div>

      <p className={`text-2xl font-extrabold tabular-nums mt-2 ${isAgent ? 'text-emerald-600' : 'text-red-600'}`}>
        {fmtDur(stats.simHours)}
      </p>
      <p className="text-[10px] text-slate-400 font-medium -mt-0.5 mb-2">brief → campaign live</p>

      <div className="space-y-1 text-[11px] text-slate-600">
        <Row label="Approval wait" value={fmtDur(stats.kpi.approvalWaitH)} />
        <Row label="Touchpoints eliminated" value={String(stats.kpi.touchpoints)} />
        <Row label="Steps automated" value={`${stats.kpi.stepsAutomated} / 6`} />
        <Row label="Est. cost saved" value={`$${stats.kpi.costSaved.toLocaleString()}`} />
      </div>

      <div
        className={`mt-2.5 flex items-start gap-1.5 rounded-lg px-2 py-1.5 text-[10.5px] font-medium ${
          isAgent ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
        }`}
      >
        {isAgent ? <ShieldCheck size={13} className="shrink-0 mt-px" /> : <AlertTriangle size={13} className="shrink-0 mt-px" />}
        {conflict}
      </div>

      {hasRun && (
        <p className="flex items-center gap-1 text-[10px] text-slate-400 mt-2">
          <CheckCircle2 size={11} className="text-emerald-500" /> verified by a completed simulation run
        </p>
      )}
    </div>
  );
}

function Pill({ tone, children }) {
  const styles = {
    red: 'bg-red-50 text-red-700 border-red-200',
    green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    violet: 'bg-violet-50 text-violet-700 border-violet-200',
  };
  return (
    <span className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap ${styles[tone]}`}>
      {children}
    </span>
  );
}

function SourceTag({ source }) {
  const styles = {
    LIVE: 'bg-sky-100 text-sky-700 animate-pulse',
    'ACTUAL RUN': 'bg-emerald-100 text-emerald-700',
    PROJECTED: 'bg-slate-100 text-slate-500',
  };
  return (
    <span className={`inline-block text-[9px] font-bold tracking-wide rounded-full px-1.5 py-0.5 ${styles[source]}`}>
      {source}
    </span>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-2">
      <span className="text-slate-400">{label}</span>
      <span className="font-bold tabular-nums text-slate-700">{value}</span>
    </div>
  );
}

function CompareBar({ color, pct, text, tag }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-11 text-[9.5px] font-bold text-slate-400 shrink-0 text-right">{tag}</span>
      <div className="flex-1 h-4 rounded-md bg-slate-100 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.max(pct, 1.5)}%` }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="h-full rounded-md"
          style={{ background: color }}
        />
      </div>
      <span className="w-20 text-[10.5px] font-bold tabular-nums text-slate-600 shrink-0">{text}</span>
    </div>
  );
}
