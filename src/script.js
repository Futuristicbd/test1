// Scripted timelines for both modes. Each phase:
// {
//   step: 0-5 | null      -> which SOP step is "active" during the phase
//   dur: ms at 1x speed
//   simH: simulated hours that elapse across the phase
//   n8n: 0-4 | null       -> n8n strip node lit (agent mode)
//   approvalWait: bool    -> phase counts toward "approval wait" KPI
//   start: Effect         -> applied when phase begins
//   marks: [{at: 0..1, ...Effect}] -> applied when progress crosses `at`
//   end: Effect & { modal?: 'pack' | 'hq' }
// }
// Effect: { events: [{dept,text,type}], toast: {..}, steps: [{i,status}],
//           distributors: 'reveal'|'clearAll'|'agentRule'|'conflict',
//           kpi: {touchpoints,costSaved,stepsAutomated}, payment: bool, plane: bool }

const E = (dept, text, type = 'info') => ({ dept, text, type });

export function buildScript(mode) {
  return mode === 'manual' ? manualScript() : agentScript();
}

function manualScript() {
  return [
    {
      step: 0, dur: 6000, simH: 72,
      start: {
        steps: [{ i: 0, status: 'active' }],
        events: [E('Marketing', 'CP brief emailed to design agency…')],
      },
      marks: [
        { at: 0.4, events: [E('Marketing', 'Waiting on agency draft (2 days)…', 'warn')] },
        { at: 0.8, events: [E('Marketing', 'Pack artwork v1 received by email')] },
      ],
      end: { modal: 'pack' },
    },
    {
      step: 1, dur: 5000, simH: 60,
      start: {
        steps: [{ i: 0, status: 'done' }, { i: 1, status: 'active' }],
        events: [E('Product/R&D', 'New SKU request raised on paper form')],
      },
      marks: [
        { at: 0.35, events: [E('Product/R&D', 'Chasing Nutrition inputs by phone…', 'warn')] },
        { at: 0.7, events: [E('Product/R&D', 'Artwork specs re-sent — version mismatch', 'warn')] },
      ],
      end: {
        steps: [{ i: 1, status: 'done' }],
        events: [E('Product/R&D', 'SKU #NP-CP-2026 keyed into ERP manually')],
      },
    },
    {
      step: 2, dur: 4000, simH: 48, approvalWait: true,
      start: {
        steps: [{ i: 2, status: 'active' }],
        events: [E('Finance', 'Price + VAT declaration drafted in Word')],
      },
      marks: [
        { at: 0.6, events: [E('Finance', 'Declaration couriered to regulator', 'info')] },
      ],
      end: {
        events: [E('Finance', 'Sent to Global HQ — no status visibility', 'warn')],
        plane: true,
      },
    },
    {
      step: 2, dur: 5000, simH: 72, approvalWait: true,
      start: { events: [E('Marketing', 'Asking Finance for HQ status — “still waiting”', 'warn')] },
      marks: [
        { at: 0.5, events: [E('Finance', 'Follow-up email #3 to HQ…', 'warn')] },
      ],
      end: { modal: 'hq' },
    },
    {
      step: 3, dur: 3500, simH: 48,
      start: {
        steps: [{ i: 2, status: 'done' }, { i: 3, status: 'active' }],
        events: [E('MIS/IT', 'IT ticket #4412 raised to activate SKU')],
      },
      marks: [{ at: 0.6, events: [E('MIS/IT', 'Ticket in queue behind 12 others…', 'warn')] }],
      end: {
        steps: [{ i: 3, status: 'done' }],
        events: [E('MIS/IT', 'SKU activated in MIS tracking system')],
      },
    },
    {
      step: 4, dur: 3500, simH: 48,
      start: {
        steps: [{ i: 4, status: 'active' }],
        distributors: 'reveal',
        events: [E('Supply Chain', 'Calling distributors for stock figures…')],
      },
      marks: [
        { at: 0.6, events: [E('Supply Chain', 'Spreadsheet snapshot compiled (already stale)', 'warn')] },
      ],
      end: {
        steps: [{ i: 4, status: 'done' }],
        distributors: 'clearAll',
        events: [E('Supply Chain', 'All 10 distributors marked clear — no stock rule applied', 'warn')],
      },
    },
    {
      step: 5, dur: 3000, simH: 36,
      start: {
        steps: [{ i: 5, status: 'active' }],
        events: [E('Sales', 'Targets set in Excel; awaiting payment confirmations')],
      },
      marks: [{ at: 0.5, payment: true, events: [E('Sales', 'Payments confirmed — dispatching to all 10', 'info')] }],
      end: {
        events: [E('Sales', 'Promo stock dispatched to all distributors')],
      },
    },
    {
      step: 4, dur: 5000, simH: 72,
      start: {
        steps: [{ i: 5, status: 'error' }, { i: 4, status: 'error' }],
        distributors: 'conflict',
        toast: {
          type: 'error',
          title: 'Stock conflict discovered AFTER dispatch',
          body: 'Chattogram-2 regular stock at 82% — promo cannibalizes regular sales. Recall + rework: +3 days.',
        },
        events: [E('Supply Chain', '🚨 Chattogram-2 conflict found after dispatch — recall issued', 'error')],
      },
      marks: [
        { at: 0.5, events: [E('Supply Chain', 'Reworking dispatch plan, re-auditing stock…', 'warn')] },
      ],
      end: {
        steps: [{ i: 4, status: 'done' }, { i: 5, status: 'active' }],
        events: [E('Supply Chain', 'Revised plan: Chattogram-2 held back')],
      },
    },
    {
      step: 5, dur: 2500, simH: 24,
      start: { events: [E('Sales', 'Re-dispatching corrected plan…')] },
      end: {
        steps: [{ i: 5, status: 'done' }],
        events: [E('Sales', '🚚 Dispatch executed — campaign live (after rework)', 'success')],
        toast: { type: 'warn', title: 'Campaign live — 20 days elapsed', body: 'Including a 3-day recall/rework loop that better visibility would have prevented.' },
      },
    },
  ];
}

function agentScript() {
  return [
    {
      step: 0, dur: 3500, simH: 1.5, n8n: 0,
      start: {
        steps: [{ i: 0, status: 'active' }],
        events: [E('Agent', 'CP brief ingested — Image AI generating pack mockups', 'agent')],
        kpi: { touchpoints: 4, costSaved: 1800 },
      },
      marks: [
        { at: 0.5, events: [E('Agent', '4 pack concepts + 3 posters posted to approval board', 'agent')] },
      ],
      end: { modal: 'pack' },
    },
    {
      step: 1, dur: 3000, simH: 1, n8n: 1,
      start: {
        steps: [{ i: 0, status: 'done' }, { i: 1, status: 'active' }],
        events: [E('Agent', 'Auto-requested inputs from Nutrition & Artwork 🔔', 'agent')],
        kpi: { touchpoints: 3, costSaved: 1400, stepsAutomated: 1 },
      },
      marks: [
        { at: 0.4, events: [E('Product/R&D', 'Nutrition + Artwork inputs received & validated ✅')] },
        { at: 0.75, events: [E('Agent', 'SKU #NP-CP-2026 created in SAP', 'agent')] },
      ],
      end: {
        steps: [{ i: 1, status: 'done' }],
        kpi: { stepsAutomated: 1 },
      },
    },
    {
      step: 2, dur: 3500, simH: 1.5, n8n: 2, approvalWait: true,
      start: {
        steps: [{ i: 2, status: 'active' }],
        events: [E('Agent', 'Document AI drafted Price + VAT declarations', 'agent')],
        kpi: { touchpoints: 5, costSaved: 2600 },
      },
      marks: [
        { at: 0.35, events: [E('Finance', 'Declarations e-submitted to regulator ✅')], plane: true },
        { at: 0.7, events: [E('Agent', 'Status broadcast to all departments: Pending HQ ⏳', 'agent')] },
      ],
      end: { modal: 'hq' },
    },
    {
      step: 3, dur: 1400, simH: 0.1, n8n: 2,
      start: {
        steps: [{ i: 2, status: 'done' }, { i: 3, status: 'active' }],
        events: [E('Agent', '⚡ Zero-touch: webhook fired the moment HQ approved', 'agent')],
        kpi: { touchpoints: 2, costSaved: 900, stepsAutomated: 1 },
      },
      end: {
        steps: [{ i: 3, status: 'done' }],
        events: [E('MIS/IT', 'SKU live in MIS — 6 minutes after approval', 'success')],
        kpi: { stepsAutomated: 1 },
      },
    },
    {
      step: 4, dur: 4000, simH: 0.5, n8n: 3,
      start: {
        steps: [{ i: 4, status: 'active' }],
        distributors: 'reveal',
        events: [E('Agent', 'Pulling live stock from 10 distributor points…', 'agent')],
        kpi: { touchpoints: 5, costSaved: 3200 },
      },
      marks: [
        { at: 0.55, distributors: 'agentRule', events: [E('Agent', 'Hold rule applied: 7 cleared / 3 held', 'agent')] },
        {
          at: 0.7,
          toast: {
            type: 'success',
            title: 'Conflict prevented ✅',
            body: 'Chattogram-2 regular stock 82% → promo dispatch held automatically. No cannibalization, no recall.',
          },
          events: [E('Agent', '🛡️ Chattogram-2 held pre-dispatch — conflict prevented', 'success')],
        },
      ],
      end: {
        steps: [{ i: 4, status: 'done' }],
        kpi: { stepsAutomated: 1, costSaved: 4200 },
      },
    },
    {
      step: 5, dur: 3800, simH: 1.4, n8n: 4,
      start: {
        steps: [{ i: 5, status: 'active' }],
        events: [E('Agent', 'Analytics AI proposed per-distributor targets from history', 'agent')],
        kpi: { touchpoints: 4, costSaved: 2300 },
      },
      marks: [
        { at: 0.35, payment: true, events: [E('Sales', 'Payment confirmation event received 💳', 'info')] },
        { at: 0.6, events: [E('Agent', 'Dispatch orders fired; WhatsApp + Teams alerts to field teams 📲', 'agent')] },
      ],
      end: {
        steps: [{ i: 5, status: 'done' }],
        events: [E('Sales', '🚚 Dispatch executed — campaign live in under 7 hours', 'success')],
        toast: { type: 'success', title: 'Campaign live — Hour 6', body: 'Manual process took 20 days including a recall. Agent mode: same SOP, same governance, 98% faster.' },
        kpi: { stepsAutomated: 2, touchpoints: 3, costSaved: 2000 },
      },
    },
  ];
}
