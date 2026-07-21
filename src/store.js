import { create } from 'zustand';
import { buildScript } from './script.js';
import { DISTRIBUTORS, HOLD_THRESHOLD, fmtSim } from './data.js';

const TICK_MS = 50;
let timer = null;
let toastSeq = 0;

const initSteps = () => Array.from({ length: 6 }, () => ({ status: 'pending' }));
const initDistributors = () =>
  DISTRIBUTORS.map((d) => ({ ...d, status: 'unknown' }));

const initialRun = (mode) => ({
  script: buildScript(mode),
  running: false,
  finished: false,
  simHours: 0,
  phaseIndex: -1,
  phaseProgress: 0,
  markCursor: 0,
  steps: initSteps(),
  events: [],
  toasts: [],
  modal: null,
  distributorsVisible: false,
  distributors: initDistributors(),
  n8nActive: -1,
  planeFlying: false,
  paymentConfirmed: false,
  kpi: { touchpoints: 0, costSaved: 0, stepsAutomated: 0, approvalWaitH: 0 },
});

export const useSim = create((set, get) => ({
  mode: 'agent',
  speed: 1,
  view: 'sim',
  // last completed run per mode — survives mode switches and resets
  results: { manual: null, agent: null },
  ...initialRun('agent'),

  setView: (view) => set({ view }),

  setMode: (mode) => {
    stopTimer();
    set({ mode, ...initialRun(mode) });
  },

  setSpeed: (speed) => set({ speed }),

  reset: () => {
    stopTimer();
    const { mode } = get();
    set({ ...initialRun(mode) });
  },

  run: () => {
    const s = get();
    if (s.finished) return;
    if (s.phaseIndex === -1) {
      const first = s.script[0];
      set({
        phaseIndex: 0,
        phaseProgress: 0,
        markCursor: 0,
        running: true,
        n8nActive: first.n8n ?? -1,
      });
      applyEffect(set, get, first.start);
    } else {
      set({ running: true });
    }
    startTimer(get);
  },

  pause: () => {
    stopTimer();
    set({ running: false });
  },

  dismissToast: (id) =>
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

  approve: () => {
    const s = get();
    if (!s.modal) return;
    const isPack = s.modal === 'pack';
    pushEvent(set, get, {
      dept: isPack ? 'Marketing' : 'Global HQ',
      text: isPack
        ? 'Pack design approved ✅ — sign-off recorded'
        : 'HQ approval received ✅ — broadcast to all departments',
      type: 'success',
    });
    set({ modal: null, planeFlying: false });
    advancePhase(set, get);
    if (get().running) startTimer(get);
  },

  reject: () => {
    const s = get();
    if (!s.modal) return;
    const manual = s.mode === 'manual';
    const penalty = manual ? 24 : 0.5;
    pushEvent(set, get, {
      dept: s.modal === 'pack' ? 'Marketing' : 'Global HQ',
      text: `Revision requested ✖ — rework adds ${manual ? '+1 day' : '+30 min'}`,
      type: 'warn',
    });
    set((st) => ({ simHours: st.simHours + penalty }));
    // keep the modal open after logging; approver decides again on revised version
    pushEvent(set, get, {
      dept: 'Agent',
      text: 'Revised version resubmitted for approval',
      type: s.mode === 'agent' ? 'agent' : 'info',
    });
  },

  _tick: () => tick(set, get),
}));

function startTimer(get) {
  stopTimer();
  timer = setInterval(() => get()._tick(), TICK_MS);
}
function stopTimer() {
  if (timer) clearInterval(timer);
  timer = null;
}

function tick(set, get) {
  const s = get();
  if (!s.running || s.modal || s.finished) return;
  const phase = s.script[s.phaseIndex];
  if (!phase) return;

  const frac = (TICK_MS * s.speed) / phase.dur;
  const progress = Math.min(1, s.phaseProgress + frac);
  const dSim = phase.simH * frac;

  set((st) => ({
    phaseProgress: progress,
    simHours: st.simHours + dSim,
    kpi: phase.approvalWait
      ? { ...st.kpi, approvalWaitH: st.kpi.approvalWaitH + dSim }
      : st.kpi,
  }));

  // fire marks crossed this tick
  const marks = phase.marks || [];
  let cursor = get().markCursor;
  while (cursor < marks.length && marks[cursor].at <= progress) {
    applyEffect(set, get, marks[cursor]);
    cursor += 1;
    set({ markCursor: cursor });
  }

  if (progress >= 1) {
    const end = phase.end || {};
    applyEffect(set, get, end);
    if (end.modal) {
      set({ modal: end.modal, running: true });
      stopTimer();
      return;
    }
    advancePhase(set, get);
  }
}

function advancePhase(set, get) {
  const s = get();
  const next = s.phaseIndex + 1;
  if (next >= s.script.length) {
    stopTimer();
    set((st) => ({
      finished: true,
      running: false,
      n8nActive: -1,
      results: {
        ...st.results,
        [st.mode]: {
          simHours: st.simHours,
          kpi: { ...st.kpi },
          distributors: st.distributors.map((d) => ({ ...d })),
          completedAt: Date.now(),
        },
      },
    }));
    return;
  }
  set({ phaseIndex: next, phaseProgress: 0, markCursor: 0 });
  const phase = s.script[next];
  if (phase.n8n !== undefined && phase.n8n !== null) set({ n8nActive: phase.n8n });
  applyEffect(set, get, phase.start);
}

function applyEffect(set, get, fx) {
  if (!fx) return;
  if (fx.steps) {
    set((st) => {
      const steps = st.steps.map((x) => ({ ...x }));
      fx.steps.forEach(({ i, status }) => (steps[i] = { status }));
      return { steps };
    });
  }
  if (fx.events) fx.events.forEach((e) => pushEvent(set, get, e));
  if (fx.toast) {
    const id = ++toastSeq;
    set((st) => ({ toasts: [...st.toasts, { id, ...fx.toast }] }));
  }
  if (fx.kpi) {
    set((st) => ({
      kpi: {
        ...st.kpi,
        touchpoints: st.kpi.touchpoints + (fx.kpi.touchpoints || 0),
        costSaved: st.kpi.costSaved + (fx.kpi.costSaved || 0),
        stepsAutomated: Math.min(6, st.kpi.stepsAutomated + (fx.kpi.stepsAutomated || 0)),
      },
    }));
  }
  if (fx.payment) set({ paymentConfirmed: true });
  if (fx.plane) set({ planeFlying: true });
  if (fx.distributors) {
    if (fx.distributors === 'reveal') {
      set({ distributorsVisible: true, distributors: initDistributors() });
    } else if (fx.distributors === 'clearAll') {
      set((st) => ({
        distributors: st.distributors.map((d) => ({ ...d, status: 'cleared' })),
      }));
    } else if (fx.distributors === 'agentRule') {
      set((st) => ({
        distributors: st.distributors.map((d) => ({
          ...d,
          status: d.stock >= HOLD_THRESHOLD ? 'held' : 'cleared',
        })),
      }));
    } else if (fx.distributors === 'conflict') {
      set((st) => ({
        distributorsVisible: true,
        distributors: st.distributors.map((d) =>
          d.name === 'Chattogram-2' ? { ...d, status: 'conflict' } : d
        ),
      }));
    }
  }
}

function pushEvent(set, get, e) {
  const s = get();
  const stamp = fmtSim(s.mode, s.simHours);
  set((st) => ({
    events: [{ ...e, stamp, id: st.events.length + '-' + Date.now() }, ...st.events].slice(0, 60),
  }));
}
