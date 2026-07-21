// Static definitions: departments, SOP steps, distributors, AI chips, brand logos.

export const DEPTS = [
  { id: 'marketing', name: 'Marketing', color: '#7C3AED', icon: 'Palette' },
  { id: 'product', name: 'Product / R&D', color: '#4F46E5', icon: 'Database' },
  { id: 'finance', name: 'Finance', color: '#059669', icon: 'Landmark' },
  { id: 'mis', name: 'MIS / IT', color: '#0284C7', icon: 'MonitorCheck' },
  { id: 'supply', name: 'Supply Chain', color: '#D97706', icon: 'Warehouse' },
  { id: 'sales', name: 'Sales', color: '#E11D48', icon: 'TrendingUp' },
];

export const STEPS = [
  {
    id: 0,
    dept: 'marketing',
    title: 'Marketing & Pack Design',
    manualAction: 'CP offer added to pack design via agency emails; posters drafted over days.',
    agentAction: 'Image AI generates promo pack mockups + posters; one-click approval board.',
    output: '🎨 Promo Pack Design v1',
    aiChips: [
      { slug: 'openai', label: 'DALL·E · Image AI', color: '412991' },
      { slug: 'googlegemini', label: 'Gemini · Image AI', color: '8E75B2' },
    ],
  },
  {
    id: 1,
    dept: 'product',
    title: 'New SKU & Master Data',
    manualAction: 'Chasing Nutrition & Artwork inputs by phone; manual ERP entry.',
    agentAction: 'Agent auto-requests inputs, validates completeness, creates SKU in SAP.',
    output: '🏷️ SKU #NP-CP-2026 Created',
    aiChips: [{ slug: 'anthropic', label: 'Claude · Text AI', color: 'D97757' }],
    systems: [{ slug: 'sap', label: 'SAP', color: '0FAAFF' }],
  },
  {
    id: 2,
    dept: 'finance',
    title: 'Price & VAT Declaration',
    manualAction: 'Declarations drafted manually; HQ approval chased by email, status invisible.',
    agentAction: 'Document AI drafts declarations; agent tracks regulator + Global HQ live.',
    output: '📄 Price + VAT Declaration Approved',
    aiChips: [{ slug: 'anthropic', label: 'Claude · Document AI', color: 'D97757' }],
    hq: true,
  },
  {
    id: 3,
    dept: 'mis',
    title: 'MIS Integration',
    manualAction: 'IT ticket raised; SKU activated in MIS after queue wait.',
    agentAction: 'Zero-touch: n8n webhook activates SKU the instant Finance approval lands.',
    output: '⚡ SKU Live in MIS',
    aiChips: [{ slug: 'n8n', label: 'n8n Webhook', color: 'EA4B71' }],
    zeroTouch: true,
  },
  {
    id: 4,
    dept: 'supply',
    title: 'Inventory Audit & Stock Logic',
    manualAction: 'Distributor stock checked by phone — spreadsheet snapshot, easily stale.',
    agentAction: 'Agent pulls live distributor stock, runs hold-rule per distributor.',
    output: '📦 Dispatch Plan: 7 cleared / 3 held',
    manualOutput: '📦 Dispatch Plan: 10 cleared / 0 held',
    aiChips: [{ slug: 'openai', label: 'Data / Analytics AI', color: '412991' }],
  },
  {
    id: 5,
    dept: 'sales',
    title: 'Sales Ops & Dispatch',
    manualAction: 'Targets set in Excel; payment confirmations tracked manually; dispatch faxed.',
    agentAction: 'Analytics AI proposes targets; payment events auto-trigger dispatch + alerts.',
    output: '🚚 Dispatch Executed — Campaign Live',
    aiChips: [{ slug: 'googlegemini', label: 'Analytics AI', color: '8E75B2' }],
    channels: [
      { slug: 'whatsapp', label: 'WhatsApp', color: '25D366' },
      { slug: null, label: 'Teams', initials: 'MT', bg: '#5059C9' },
    ],
  },
];

export const DISTRIBUTORS = [
  { name: 'Dhaka-1', stock: 34 },
  { name: 'Dhaka-2', stock: 41 },
  { name: 'Chattogram-1', stock: 28 },
  { name: 'Chattogram-2', stock: 82 },
  { name: 'Sylhet-1', stock: 37 },
  { name: 'Khulna-1', stock: 76 },
  { name: 'Rajshahi-1', stock: 44 },
  { name: 'Barishal-1', stock: 31 },
  { name: 'Rangpur-1', stock: 71 },
  { name: 'Cumilla-1', stock: 26 },
];

export const HOLD_THRESHOLD = 70;

export const N8N_NODES = ['Trigger', 'Transform', 'Route', 'Approve', 'Notify'];

export const INPUT_SYSTEMS = [
  { slug: 'sap', label: 'SAP', color: '0FAAFF' },
  { slug: 'oracle', label: 'Oracle', color: 'F80000' },
  { slug: 'salesforce', label: 'Salesforce', color: '00A1E0' },
  { slug: 'hubspot', label: 'HubSpot', color: 'FF7A59' },
  { slug: 'zoho', label: 'Zoho', color: 'E42527' },
];

export const OUTPUT_CHANNELS = [
  { slug: 'slack', label: 'Slack', color: '4A154B' },
  { slug: 'googledrive', label: 'Drive', color: '4285F4' },
  { slug: 'whatsapp', label: 'WhatsApp', color: '25D366' },
  { slug: null, label: 'Teams', initials: 'MT', bg: '#5059C9' },
  { slug: null, label: 'Email', initials: '@', bg: '#0F2A43' },
];

// Expected end-state numbers per mode, used by the Control Tower dashboard as
// "projected" values until a real run of that mode completes.
export const BASELINES = {
  manual: {
    simHours: 480, // 20 days incl. 3-day recall/rework loop
    approvalWaitH: 120,
    touchpoints: 0,
    stepsAutomated: 0,
    costSaved: 0,
    conflict: 'Found AFTER dispatch — recall + 3-day rework',
    held: 0,
  },
  agent: {
    simHours: 6,
    approvalWaitH: 1.5,
    touchpoints: 26,
    stepsAutomated: 6,
    costSaved: 18400,
    conflict: 'Prevented pre-dispatch — Chattogram-2 auto-held',
    held: 3,
  },
};

export function fmtSim(mode, simHours) {
  if (mode === 'manual') {
    const day = Math.floor(simHours / 24) + 1;
    const hour = Math.floor(simHours % 24);
    return `Day ${day}, Hour ${hour}`;
  }
  const h = Math.floor(simHours);
  const m = Math.floor((simHours - h) * 60);
  return h > 0 ? `Hour ${h}, Min ${m}` : `Min ${m}`;
}
