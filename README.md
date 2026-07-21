# AI Agent FMCG Operating System — CP Launch Simulation

Interactive single-page demo showing how an n8n-powered AI Agent automates the 6-step
Consumer Promotion (CP) Launch SOP for an FMCG company — Marketing, Product/R&D, Finance,
MIS, Supply Chain, and Sales in one synchronized, real-time process.

## Two modes, one workflow

- **MANUAL (AS-IS):** siloed handoffs, invisible approvals, days per step, and a stock
  conflict at distributor *Chattogram-2* discovered only **after** dispatch (recall +
  3-day rework loop).
- **AI AGENT (TO-BE):** the same SOP orchestrated by n8n + multi-AI agents (Image AI,
  Document AI, Analytics AI) — with live cross-department visibility, human approval
  gates (pack sign-off, Global HQ), and the conflict **prevented** before dispatch.

Includes an animated department lane board, an n8n orchestration strip, a live status
feed (fogged in manual mode), a distributor stock-hold grid, human-in-the-loop approval
modals, and a KPI footer (elapsed time, touchpoints eliminated, steps automated,
approval wait, cost saved).

## Run locally

```bash
npm install
npm run dev
```

## Stack

React 18 · Vite · Tailwind CSS 4 · Framer Motion · Zustand · lucide-react ·
simpleicons CDN (with initials-badge fallback). No backend — the simulation is fully
client-side with scripted, timed state transitions.
