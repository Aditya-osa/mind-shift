export const MENTAL_MODELS = [
  {
    id: 'first-principles',
    name: 'First Principles',
    tag: 'Deconstruct',
    accent: '#2563eb',
    summary: 'Strip away assumptions until only verifiable truths remain.',
    prompt: 'If you had to solve this from scratch with zero legacy rules, what is the smallest undeniable truth?',
    reframeTemplate: (input) =>
      `Strip away the inherited expectations around "${input}". Identify the 1 core constraint that is physically or logically real—everything else is optional convention.`,
  },
  {
    id: 'inversion',
    name: 'Inversion',
    tag: 'Reverse',
    accent: '#d97706',
    summary: 'Avoid failure by mapping what guarantees the worst outcome.',
    prompt: 'What would guarantee this goes completely wrong—and how do you eliminate that path first?',
    reframeTemplate: (input) =>
      `Instead of forcing a win on "${input}", list the 3 actions that would guarantee failure. Remove those first; progress becomes the default.`,
  },
  {
    id: 'second-order',
    name: 'Second-Order',
    tag: 'Horizon',
    accent: '#0d9488',
    summary: 'Look past the immediate reaction to the ripple effects.',
    prompt: 'And then what? What does this decision look like 6 months from now?',
    reframeTemplate: (input) =>
      `The immediate friction of "${input}" is temporary. Ask what capability or clarity you gain on the other side 90 days from today.`,
  },
  {
    id: 'ten-x',
    name: '10x Framing',
    tag: 'Scale',
    accent: '#7c3aed',
    summary: 'Big leaps force different architecture than 10% tweaks.',
    prompt: 'If this needed to be 10x simpler or 10x bolder, what would you delete immediately?',
    reframeTemplate: (input) =>
      `Stop optimizing "${input}" by 10%. If you had to deliver 10x the impact in half the steps, which entire layer would you delete right now?`,
  },
  {
    id: 'stoic-control',
    name: 'Circle of Control',
    tag: 'Agency',
    accent: '#e11d48',
    summary: 'Separate what you can direct from noise you only observe.',
    prompt: 'Which 20% of this situation is 100% within your direct action in the next 15 minutes?',
    reframeTemplate: (input) =>
      `Divide "${input}" into two columns: external reactions (release) and your next concrete 15-minute action (execute).`,
  },
]

export const SAMPLE_FRICTIONS = [
  'Too many competing priorities are stalling my momentum today.',
  'This product idea feels too complex to build and explain simply.',
  'I keep delaying a difficult conversation because I want a perfect script.',
  'Our team meetings feel busy, yet key decisions keep slipping.',
]

export const COLLISION_DOMAINS = [
  'Micro-learning ritual',
  'Ambient audio interface',
  'Spatial note canvas',
  'Collaborative sprint board',
  'Habit-forming feedback loop',
  'Zero-UI voice capture',
  'Tactile progress artifact',
  'Async decision ledger',
]

export const COLLISION_CONSTRAINTS = [
  'Must deliver value in under 60 seconds',
  'Works completely offline with zero accounts',
  'Uses only 2 interactive controls',
  'Designed for a single shared screen',
  'Adapts dynamically to energy level',
  'Replaces status meetings with one visual',
  'Rewards consistency over intensity',
  'Built around calm, non-intrusive motion',
]

export const FOCUS_MODES = [
  { id: 'sprint', label: 'Focus Sprint', minutes: 25, description: 'Classic deep-work block' },
  { id: 'deep', label: 'Deep Immersion', minutes: 50, description: 'Extended flow architecture' },
  { id: 'reset', label: '2-Min Reset', minutes: 2, description: 'Quick nervous-system recalibration' },
]
