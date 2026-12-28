/**
 * Homepage copy, kept out of components so wording changes don't touch layout.
 * Order (falcon's brief, 2026-12-28): hero, bottleneck, proof, five tracks, the people, the close.
 * Client facts live in lib/content/work.ts; nothing here may claim more than that file does.
 */
import type { IllusKey } from '../illus';

export const HERO = {
  place: 'Based in Hyderabad \u00b7 Partnering with businesses everywhere',
  agenda: 'We help people and their businesses grow, even as technology moves this fast.',
  offer:
    'We learn how your business really works, read what its numbers are saying, then build the website, app, AI automation or system that helps it grow.',
  reassurance: 'Reply in 10\u201320 min \u00b7 Fixed scope first \u00b7 You own code & data',
} as const;

/**
 * The words in the hero pill. `slack` is how much narrower each one is than the widest, in em of
 * the pill's serif. The pill closes over that gap with a clip, so nothing on the page moves.
 */
export const HERO_WORDS: readonly { readonly word: string; readonly slack: number }[] = [
  { word: 'business', slack: 1.02 },
  { word: 'production', slack: 0 },
  { word: 'operations', slack: 0.22 },
  { word: 'product', slack: 1.19 },
  { word: 'growth', slack: 1.48 },
];

export interface Bottleneck {
  readonly id: string;
  readonly label: string;
  /** How owners put it. Not a quote from a client, and never shown as one. */
  readonly sounds: string;
  readonly costs: string;
  readonly steps: readonly { readonly title: string; readonly detail: string }[];
  /** What the closing card starts from when the visitor follows this one. */
  readonly goal: string;
  readonly blocker: string;
}

const STEP = {
  plan: 'Diagnose & plan',
  build: 'Build the exact system',
  run: 'Automate & support',
} as const;

export const BOTTLENECKS: readonly Bottleneck[] = [
  {
    id: 'operations',
    label: 'Scattered Operations',
    sounds:
      'Orders are in one notebook, stock is in another, and I\u2019m the only one who knows both.',
    costs: 'Every mistake lands on you, and the business waits whenever you step away.',
    steps: [
      { title: STEP.plan, detail: 'We map how work really moves today, and where it gets stuck.' },
      {
        title: STEP.build,
        detail: 'One system your whole team works from, shaped around that map.',
      },
      {
        title: STEP.run,
        detail: 'Reminders and reports run themselves. We stay to look after it.',
      },
    ],
    goal: 'fix messy operations',
    blocker: 'manual work & slow tech',
  },
  {
    id: 'leads',
    label: 'Lost Leads & Visibility',
    sounds: 'They messaged us on Friday. We saw it on Monday.',
    costs: 'By then they had bought from whoever answered first.',
    steps: [
      {
        title: STEP.plan,
        detail: 'We check where people look for you, and where messages go quiet.',
      },
      {
        title: STEP.build,
        detail: 'A fast site people can find, with every enquiry in one place.',
      },
      {
        title: STEP.run,
        detail: 'First replies go out on their own. Your team takes it from there.',
      },
    ],
    goal: 'automate leads with AI',
    blocker: 'leads slipping away',
  },
  {
    id: 'middlemen',
    label: 'Middlemen Taking Margin',
    sounds: 'We do the work. The app keeps a cut, and the customer.',
    costs: 'You pay commission to reach people who already know your name.',
    steps: [
      {
        title: STEP.plan,
        detail: 'We work out what the middleman really does for you, and what it costs.',
      },
      { title: STEP.build, detail: 'Your own ordering or booking channel, paid to you directly.' },
      { title: STEP.run, detail: 'Customers get updates on WhatsApp, and we keep it all running.' },
    ],
    goal: 'build a website or app',
    blocker: 'middlemen taking margin',
  },
  {
    id: 'broken-tech',
    label: 'Broken Tech Holding You Back',
    sounds: 'The developer left, and now nobody wants to touch it.',
    costs: 'Every small change feels risky, so nothing changes.',
    steps: [
      { title: STEP.plan, detail: 'We review what you have and tell you honestly what to keep.' },
      { title: STEP.build, detail: 'We repair or replace only the parts that hold you back.' },
      {
        title: STEP.run,
        detail: 'Updates, fixes and someone to call, even if we didn\u2019t build it.',
      },
    ],
    goal: 'fix & support existing tech',
    blocker: 'broken legacy software',
  },
];

/** Proof on Home: a label, a title and a two-line outcome. The detail lives on the linked page. */
export interface Pillar {
  readonly id: 'operations' | 'leads' | 'systems';
  readonly label: string;
  readonly name: string;
  readonly outcome: string;
  readonly href: string;
}

export const PILLARS: readonly Pillar[] = [
  {
    id: 'operations',
    label: 'Client work \u00b7 Direct operations',
    name: 'Bangaru Vakili',
    outcome: 'Direct ordering and kitchen operations without aggregator commissions.',
    href: '/work/bangaru-vakili',
  },
  {
    id: 'leads',
    label: 'Our product \u00b7 Live',
    name: 'INSTAAUTO',
    outcome: 'Turns Instagram reel comments into immediate DM conversations.',
    href: '/work/instaauto',
  },
  {
    id: 'systems',
    label: 'Built in-house \u00b7 Architecture',
    name: 'Governed AI & Scaling Systems',
    outcome: 'AI workflows and custom business software built with clear guardrails.',
    href: '/work#projects',
  },
];

/** Bangaru Vakili, step by step. Facts from lib/content/work.ts. */
export const ORDER_FLOW: readonly { readonly name: string; readonly what: string }[] = [
  { name: 'Order', what: 'The customer orders in English or Telugu, and pays online or in cash.' },
  { name: 'Counter', what: 'Staff accept the order, and mark sold-out dishes in one tap.' },
  { name: 'Kitchen', what: 'A ticket prints in the kitchen. The bill prints on a second printer.' },
  { name: 'Rider', what: 'The rider confirms delivery with a code from the customer.' },
  { name: 'Owner', what: 'Menu, prices, hours and settings are run from one place.' },
];

/** INSTAAUTO, acted out. Example messages: never a client\u2019s own. */
export const DM_EXAMPLES: readonly { readonly keyword: string; readonly reply: string }[] = [
  { keyword: 'PRICE', reply: 'Hi! Here\u2019s the full price list. Want help picking one?' },
  { keyword: 'DEMO', reply: 'Here\u2019s the demo video. Shall we book you a live one?' },
  { keyword: 'INFO', reply: 'Here are the details from the reel. Ask me anything.' },
];

export const GUARD_PATHS: readonly {
  readonly name: string;
  readonly nodes: readonly { readonly kind: string; readonly text: string }[];
}[] = [
  {
    name: 'Cited Answer',
    nodes: [
      { kind: 'Query', text: 'Can I return an opened box?' },
      { kind: 'Verified source', text: 'Returns policy, page 2' },
      { kind: 'Reply', text: 'Answered, with the page shown' },
    ],
  },
  {
    name: 'Human Handoff',
    nodes: [
      { kind: 'Query', text: 'Can you change my contract?' },
      { kind: 'Unclear case', text: 'No source covers this' },
      { kind: 'Human escalation', text: 'Your team gets the full chat' },
    ],
  },
];

export const TRACKS: readonly {
  readonly name: string;
  readonly detail: string;
  readonly href: string;
}[] = [
  {
    name: 'Build',
    detail:
      'Fast websites, custom web and mobile apps, and internal operational systems built around how your team actually works.',
    href: '/services#build',
  },
  {
    name: 'Automate',
    detail:
      'Practical AI workflows, governed agents, and WhatsApp and CRM automations where humans approve what matters.',
    href: '/services#automate',
  },
  {
    name: 'Products',
    detail:
      'Clickable validation prototypes and fixed-scope SaaS MVPs engineered cleanly from day one.',
    href: '/services#products',
  },
  {
    name: 'Grow Visibility',
    detail:
      'Search-engineered websites, Google Business Profile and local SEO foundations, and automated social-to-DM funnels.',
    href: '/services#grow-visibility',
  },
  {
    name: 'Support',
    detail:
      'Ongoing technical stewardship, speed and bug fixes, and codebase takeovers, even for systems someone else built.',
    href: '/services#support',
  },
];

/** falcon, 2026-12-28. The photo stays a labelled frame until a real one exists. */
export const FOUNDERS: readonly { readonly name: string; readonly role: string }[] = [
  { name: 'Pavan', role: 'Architecture & AI' },
  { name: 'Manjith', role: 'Design & Strategy' },
  { name: 'Tharun', role: 'Business Research & Ops' },
];

/** Set to '/images/founders.jpg' once the real photo is in public/images. */
export const FOUNDERS_PHOTO: string | null = null;

export const COMMITMENTS: readonly string[] = [
  'Free 30-min diagnosis',
  'Weekly live progress links',
  '100% ownership of code & data',
];

export const COMPOSER = {
  goals: [
    'fix messy operations',
    'build a website or app',
    'automate leads with AI',
    'launch a new product',
    'fix & support existing tech',
  ],
  whos: ['growing business', 'new product idea', 'established team', 'multi-location brand'],
  blockers: [
    'manual work & slow tech',
    'leads slipping away',
    'middlemen taking margin',
    'broken legacy software',
  ],
} as const;

export const TURN = {
  heading: 'What The Fear Brains.',
  meaning: 'That\u2019s what WTFearB stands for.',
  /** The fears struck through beside "Fear" in the name (never the word itself). */
  fears: ['too technical', 'too expensive', 'too risky'],
  paragraphs: [
    'Every business has a what if. What if more people found us? What if this ran by itself? What if the idea actually worked? Too often that question turns into a reason to wait: it\u2019s too technical, too expensive, too risky.',
    'We exist to get past that fear with you. We listen to the problem in your words, show you what\u2019s possible, build it, and stay to keep it working.',
  ],
  promise: 'Together, we push past the limits and make your what if work.',
} as const;

/** REQUIREMENTS 6.1 item 6: "From questions to solutions", with the new Maintain stage. */
export const PROCESS = {
  heading: 'From questions to solutions.',
  intro:
    'We connect and understand your problem, research and plan around your interests, deliver faster, and maintain it.',
  stages: [
    {
      name: 'Discover',
      detail: 'A 30-minute call about your business and what\u2019s slowing it down.',
      gets: 'Clear scope',
      getsDetail: 'You know what you\u2019re getting.',
      illus: 'discover',
    },
    {
      name: 'Plan and scope',
      detail: 'What we\u2019ll build, in what order, and the price, agreed before work starts.',
      gets: 'Visible progress',
      getsDetail: 'You see it working early.',
      illus: 'scope',
    },
    {
      name: 'Build and check',
      detail: 'Working pieces you can try as we go, not one big reveal at the end.',
      gets: 'Checked work',
      getsDetail: 'Tested before it reaches customers.',
      illus: 'build',
    },
    {
      name: 'Launch and hand over',
      detail: 'It goes live, your team is shown how to use it, and you get the keys.',
      gets: 'Handover notes',
      getsDetail: 'Written down, in plain words.',
      illus: 'launch',
    },
    {
      name: 'Maintain and improve',
      detail: 'We keep it running, fix what breaks and improve what\u2019s working.',
      gets: 'Ongoing support',
      getsDetail: 'Someone to call after launch.',
      illus: 'maintain',
      afterLaunch: true,
    },
  ] satisfies readonly {
    name: string;
    detail: string;
    gets: string;
    getsDetail: string;
    illus: IllusKey;
    afterLaunch?: boolean;
  }[],
} as const;

/** REQUIREMENTS 6.1 item 9. falcon (Dec 22): priced per project by scope. No figures. */
export const ENGAGEMENT = {
  heading: 'Support that moves with your ambition.',
  intro:
    'Start small or go end to end. Every project is priced by its scope and agreed on a call, before anything is committed.',
  options: [
    {
      kicker: 'A first look',
      name: 'Advice and planning',
      bestFor:
        'We look at your problem or your current system and tell you what we\u2019d do, in what order. Good when you\u2019re not sure where to start.',
    },
    {
      kicker: 'A focused build',
      name: 'One problem, solved',
      bestFor:
        'One clear piece of work, like online booking, a new website or a single automation, delivered in small steps.',
    },
    {
      kicker: 'A first version',
      name: 'Fixed-scope MVP or prototype',
      bestFor:
        'Your product idea built to the point where real customers can use it, with the scope agreed up front.',
    },
    {
      kicker: 'Looking after it',
      name: 'Maintenance and support',
      bestFor:
        'We keep what you have running, updated and improving, whether we built it or someone else did.',
    },
  ],
  summary: [
    ['First call', '30 minutes'],
    ['Price', 'By scope'],
    ['Agreed', 'Before work starts'],
    ['Support', 'Agreed in the plan'],
  ],
  priceNote:
    'Every project is priced on its own scope. On a call we agree what we will build and the price, and for partnerships the share, before any work starts.',
} as const;

export const HOME_FAQ: readonly { readonly question: string; readonly answer: string }[] = [
  {
    question: 'How much will it cost?',
    answer:
      'Every project is priced by its scope. After a 30-minute call we send a plan and a price, and nothing starts until you agree to it.',
  },
  {
    question: 'Do I need to know anything technical?',
    answer:
      'No. Tell us the problem in your own words. We explain the options in plain language and you decide.',
  },
  {
    question: 'How long does it take?',
    answer:
      'It depends on the size of the job. You\u2019ll get a timeline with the plan, and you\u2019ll see working pieces long before the end.',
  },
  {
    question: 'Who owns the website or software when it\u2019s done?',
    answer:
      'You get a documented handover. Ownership of the code, the data and the accounts is written into each project agreement before work starts.',
  },
  {
    question: 'What happens after launch?',
    answer: 'We stay. We keep it running, fix what breaks and improve it as your business changes.',
  },
  {
    question: 'Can you fix or take over something someone else built?',
    answer:
      'Yes. We\u2019ll look at it first and tell you honestly whether to repair it, improve it or replace it.',
  },
  {
    question: 'Do you only work in Hyderabad?',
    answer:
      'No. We\u2019re based in Hyderabad and work with businesses everywhere, such as a family business in Nalgonda.',
  },
];
