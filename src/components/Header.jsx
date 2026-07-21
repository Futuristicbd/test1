import React from 'react';
import { Play, Pause, RotateCcw, Bot, User, LayoutDashboard, Workflow } from 'lucide-react';
import { useSim } from '../store.js';
import BrandLogo from './BrandLogo.jsx';

const SPEEDS = [1, 2, 4];

export default function Header() {
  const { mode, setMode, running, run, pause, reset, speed, setSpeed, finished, view, setView } =
    useSim();

  return (
    <header className="bg-[#0F2A43] text-white px-6 py-4 flex flex-wrap items-center gap-4 sticky top-0 z-40 shadow-lg">
      <div className="flex items-center gap-3 mr-auto">
        <BrandLogo slug="n8n" label="n8n" color="EA4B71" size={30} />
        <div>
          <h1 className="text-lg font-bold leading-tight tracking-tight">
            AI Agent FMCG Operating System
          </h1>
          <p className="text-xs text-teal-300 font-medium">
            CP Launch Simulation · n8n-Powered Automation Backbone
          </p>
        </div>
      </div>

      {/* View toggle */}
      <div className="flex rounded-xl bg-white/10 p-1 text-xs font-semibold select-none">
        <button
          onClick={() => setView('sim')}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors ${
            view === 'sim' ? 'bg-teal-400 text-slate-900 shadow' : 'text-slate-300 hover:text-white'
          }`}
        >
          <Workflow size={14} /> Simulation
        </button>
        <button
          onClick={() => setView('dashboard')}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors ${
            view === 'dashboard' ? 'bg-teal-400 text-slate-900 shadow' : 'text-slate-300 hover:text-white'
          }`}
        >
          <LayoutDashboard size={14} /> Control Tower
        </button>
      </div>

      {/* Mode toggle */}
      <div className="flex rounded-xl bg-white/10 p-1 text-sm font-semibold select-none">
        <button
          onClick={() => setMode('manual')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
            mode === 'manual'
              ? 'bg-slate-200 text-slate-900 shadow'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <User size={15} /> MANUAL (AS-IS)
        </button>
        <button
          onClick={() => setMode('agent')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
            mode === 'agent'
              ? 'bg-gradient-to-r from-fuchsia-500 to-violet-500 text-white shadow'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <Bot size={15} /> AI AGENT (TO-BE)
        </button>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2">
        {running && !finished ? (
          <button
            onClick={pause}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 text-slate-900 font-bold text-sm hover:bg-amber-300 transition-colors"
          >
            <Pause size={15} /> Pause
          </button>
        ) : (
          <button
            onClick={run}
            disabled={finished}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-400 text-slate-900 font-bold text-sm hover:bg-emerald-300 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Play size={15} /> Run Simulation
          </button>
        )}
        <button
          onClick={reset}
          className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 font-semibold text-sm hover:bg-white/20 transition-colors"
        >
          <RotateCcw size={15} /> Reset
        </button>
      </div>

      {/* Speed */}
      <div className="flex items-center gap-1 bg-white/10 rounded-xl p-1">
        {SPEEDS.map((x) => (
          <button
            key={x}
            onClick={() => setSpeed(x)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              speed === x ? 'bg-teal-400 text-slate-900' : 'text-slate-300 hover:text-white'
            }`}
          >
            {x}x
          </button>
        ))}
      </div>
    </header>
  );
}
