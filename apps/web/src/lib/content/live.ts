/**
 * Copy for the live Home (falcon, 2026-12-28: the pace and structure of zgendigital.com with our
 * own information). Real facts come from lib/content/work.ts. Anything invented to fill a space
 * carries `sample: true`: it is marked on the page and never shown in production.
 */
import type { LookId } from './looks';

export const HERO_LABEL =
  'Business understanding, business growth & business solutions in Hyderabad';

const OWN = '/work/products';
const PHOTO = '/work/photos';

/** The small browser at the top of Home: our websites and systems, one after another. */
export const HERO_SITES: readonly { readonly name: string; readonly src: string }[] = [
  { name: 'WTFearB CRM', src: `${OWN}/crm-today.webp` },
  { name: 'PolarisERP', src: `${OWN}/polaris-screen.webp` },
  { name: 'DM Growth Funnel', src: `${OWN}/funnel-inbox.webp` },
  { name: 'CapellaBI', src: `${OWN}/capella-screen.webp` },
  { name: 'FoodLeads', src: `${OWN}/foodleads-desk.webp` },
];

/** Close-ups of systems we have built: Bangaru Vakili, Instaauto and CastorChat. */
export const HERO_BADGES: readonly string[] = [
  `${OWN}/badge-bvr.webp`,
  `${OWN}/badge-reel.webp`,
  `${OWN}/badge-send.webp`,
];

/** The questions owners arrive with. Not quotes from clients. */
export const WHAT_IFS: readonly { readonly ask: string; readonly area: string }[] = [
  { ask: 'What if no lead was forgotten?', area: 'CRM' },
  { ask: 'What if orders came straight to us?', area: 'Direct sales' },
  { ask: 'What if every comment got a reply?', area: 'Instagram automation' },
  { ask: 'What if stock counted itself?', area: 'Management system' },
  { ask: 'What if people could find us?', area: 'Search & AI visibility' },
  { ask: 'What if my idea had a working demo?', area: 'Prototype' },
  { ask: 'What if WhatsApp answered at 2 am?', area: 'AI agent' },
  { ask: 'What if someone fixed our old site?', area: 'Tech support' },
];

/** The two crossing bands: what the business gets, over what we build it with. */
export const BAND_BUSINESS: readonly string[] = [
  'Business understanding',
  'Business growth',
  'Business solutions',
  'More enquiries',
  'Faster replies',
  'Less manual work',
  'Clear numbers',
  'Repeat customers',
];
export const BAND_TECH: readonly string[] = [
  'Websites',
  'AI agents',
  'WhatsApp automation',
  'Custom apps',
  'MVPs',
  'Online ordering',
  'Management systems',
  'Google visibility',
  'Tech support',
];

export interface Showcase {
  /** Which phone-hero group it sits in. */
  readonly stage: 'design' | 'running';
  readonly kind: string;
  readonly tag: string;
  readonly name: string;
  readonly text: string;
  readonly points: readonly string[];
  readonly tools: readonly string[];
  readonly address: string;
  readonly href: string;
  readonly external?: boolean;
  readonly cta: string;
  readonly note?: string;
  /** Its colours and moving picture (lib/content/looks.ts). */
  readonly look: LookId;
}

export const SHOWCASE: readonly Showcase[] = [
  {
    stage: 'design',
    kind: 'Our product \u00b7 In design',
    tag: 'Client CRM',
    name: 'WTFearB CRM',
    look: 'crm',
    text: 'From finding a client to getting paid, in one place. Every morning it tells the owner who needs a reply, what needs approval and who still owes money.',
    points: ['No lead forgotten', 'AI drafts, a person approves', 'No invoice left unchased'],
    tools: ['Next.js', 'TypeScript', 'Postgres'],
    address: 'crm \u00b7 sample data',
    href: '/work/wtfearb-crm',
    cta: 'See the design',
    note: 'Our design with sample data',
  },
  {
    stage: 'running',
    kind: 'Client work \u00b7 Direct sales channel',
    tag: 'Live, taking orders',
    name: 'Bangaru Vakili',
    look: 'orders',
    text: 'A family business in Nalgonda now sells straight to its own customers. Orders, printing, riders and payments run in one system, with no commission to a middleman.',
    points: [
      'Customers, counter, kitchen, riders, owner',
      'Works in English and Telugu',
      'Online payment or cash, matched daily',
    ],
    tools: ['React', 'Fastify', 'Postgres', 'Go'],
    address: 'order flow \u00b7 illustration',
    href: 'https://order.bangaruvakili.in',
    external: true,
    cta: 'Visit live',
    note: 'Illustration of the order flow',
  },
  {
    stage: 'design',
    kind: 'Our product \u00b7 In design',
    tag: 'Ads to repeat sales',
    name: 'DM Growth Funnel',
    look: 'funnel',
    text: 'Ads and reels open a chat, one inbox answers it, the website and the CRM share what they know, and follow-ups bring people back to buy again.',
    points: [
      'Every channel in one inbox',
      'Each sale traced to its ad',
      'Nobody goes quiet unnoticed',
    ],
    tools: ['Instagram API', 'WhatsApp API', 'CRM'],
    address: 'growth funnel \u00b7 illustration',
    href: '/work/dm-growth-funnel',
    cta: 'See the design',
    note: 'Our design with sample data',
  },
  {
    stage: 'running',
    kind: 'Our product \u00b7 Instagram automation',
    tag: 'Live for a client',
    name: 'Instaauto',
    look: 'comments',
    text: 'Someone comments a keyword under a reel, and the link reaches their DMs within seconds. Built straight on Instagram\u2019s official API, one private copy per business.',
    points: ['Comment-to-DM rules', 'No third-party tool fee', 'Checkout inside the funnel'],
    tools: ['Next.js', 'Supabase', 'Instagram API'],
    address: 'instaauto \u00b7 private setup',
    href: '/work/instaauto',
    cta: 'Read the story',
    note: 'Illustration of the flow',
  },
  {
    stage: 'design',
    kind: 'Our product \u00b7 In design',
    tag: 'Lead finding',
    name: 'FoodLeads',
    look: 'leads',
    text: 'Reads tenders, events and office lists, removes the duplicates and scores what is left, so the day starts with the few buyers worth calling.',
    points: ['Finds buyers in many places', 'Four checks before a call', 'Shows which source pays'],
    tools: ['Python', 'Postgres', 'Redis'],
    address: 'foodleads \u00b7 sample data',
    href: '/work/foodleads',
    cta: 'See the design',
    note: 'Our design with sample data',
  },
];

export const ALSO_BUILT: readonly (readonly [string, string, string])[] = [
  [
    'PolarisERP',
    'ERP + CRM \u00b7 Orders, stock, sales and the ledger together',
    `${PHOTO}/polaris-erp.webp`,
  ],
  [
    'CastorChat',
    'Service desk \u00b7 WhatsApp, web chat and email in one inbox',
    `${PHOTO}/castor-chat.webp`,
  ],
  [
    'SiriusIQ',
    'AI task runner \u00b7 Every step checked before anything changes',
    `${PHOTO}/sirius-iq.webp`,
  ],
  ['NexusAudit', 'Website checker \u00b7 Security, speed and search', `${PHOTO}/nexus-audit.webp`],
];

/** Lit word by word as the visitor scrolls. *Marked* words get the highlighter. */
export const MANIFESTO =
  'Every business has a *what if.* Too often it turns into a reason to *wait:* too technical, too expensive, too risky. We learn how yours really works, *read the numbers,* build what moves them, and stay to keep it *working.*';

export const GLANCE = {
  about:
    'WTFearB, short for What The Fear Brains, is a business development partner in Hyderabad. We learn how a business works, read what its numbers say, then build the website, app, automation or system that helps it grow, and look after it.',
  facts: [
    ['Based in', 'Hyderabad, India'],
    ['Founders', 'Pavan, Manjith and Tharun'],
    ['We build', 'Websites, apps, MVPs, AI agents and management systems'],
    ['We look after', 'Updates, fixes and support, even for systems someone else built'],
    ['Tech we use', 'Next.js, React, TypeScript, Python, PostgreSQL'],
    ['Client work', 'Bangaru Vakili Family Restaurant'],
    ['Works with', 'Businesses everywhere'],
  ],
  services: [
    ['Websites', 'Fast pages people can find and act on', 'Next.js, React'],
    ['Apps & MVPs', 'A first version real customers can use', 'React, TypeScript'],
    ['AI agents', 'Replies and research, with a person in charge', 'Python, FastAPI'],
    ['Automation', 'WhatsApp, Instagram and follow-ups that run themselves', 'Official APIs'],
    ['Management systems', 'Orders, stock, billing and staff in one place', 'PostgreSQL, Redis'],
    ['Visibility', 'Google, Maps and AI search basics done properly', 'Schema, local SEO'],
  ],
  start: [
    ['Discover.', 'Tell us your what if, then talk with us for 30 minutes. Free.'],
    ['Plan.', 'You see what we will build and the price before any work.'],
    ['Build.', 'A live link every week, so you watch it take shape.'],
    ['Launch.', 'It goes live, and the code and data are yours.'],
    ['Maintain.', 'We keep it running and improve what works.'],
  ],
} as const;

export const AI_CARDS: readonly {
  readonly name: string;
  readonly line: string;
  readonly points: readonly string[];
}[] = [
  {
    name: 'Answer',
    line: 'Replies that go out while you sleep.',
    points: [
      'WhatsApp and web chat',
      'Instagram comment-to-DM',
      'Answers from your documents',
      'Hand over to a person',
    ],
  },
  {
    name: 'Run',
    line: 'The daily work, without the notebook.',
    points: [
      'Orders and billing',
      'Stock and staff',
      'Reminders and follow-ups',
      'Reports that write themselves',
    ],
  },
  {
    name: 'Grow',
    line: 'Be found, then be chosen.',
    points: ['Websites that load fast', 'Google and Maps', 'AI search visibility', 'Lead capture'],
  },
];

export interface ServiceTab {
  readonly name: string;
  readonly text: string;
  readonly points: readonly string[];
  readonly tools: readonly string[];
  readonly href: string;
}

export const SERVICE_TABS: readonly ServiceTab[] = [
  {
    name: 'Build',
    text: 'Websites, web and mobile apps, and the internal systems your team works from every day.',
    points: [
      'Business websites',
      'Online ordering',
      'Booking pages',
      'Web & mobile apps',
      'Internal tools',
      'Management systems',
    ],
    tools: ['Next.js', 'React', 'TypeScript', 'Postgres'],
    href: '/services#build',
  },
  {
    name: 'Automate',
    text: 'AI agents and automations where people approve what matters and the rest runs itself.',
    points: [
      'WhatsApp automation',
      'Instagram DMs',
      'AI agents',
      'CRM follow-ups',
      'Document search',
      'Alerts & reports',
    ],
    tools: ['Python', 'FastAPI', 'WhatsApp API', 'Redis'],
    href: '/services#automate',
  },
  {
    name: 'Products',
    text: 'From an idea to something people can click, then to a first version they can pay for.',
    points: [
      'Clickable prototypes',
      'Fixed-scope MVPs',
      'Custom SaaS',
      'White-label products',
      'Payments',
      'Admin panels',
    ],
    tools: ['Next.js', 'Drizzle', 'Cashfree', 'Razorpay'],
    href: '/services#products',
  },
  {
    name: 'Grow visibility',
    text: 'So people find you on Google, on Maps and in AI answers when they need what you sell.',
    points: [
      'Search-ready websites',
      'Google Business Profile',
      'Local SEO',
      'AI search',
      'Site speed',
      'Social-to-DM funnels',
    ],
    tools: ['Schema', 'Search Console', 'Core Web Vitals'],
    href: '/services#grow-visibility',
  },
  {
    name: 'Support',
    text: 'Someone to call after launch, whether we built it or someone else did.',
    points: [
      'Fixes & updates',
      'Speed repairs',
      'Hosting & domains',
      'Takeovers',
      'Monitoring',
      'Small improvements',
    ],
    tools: ['Vercel', 'Cloudflare', 'AWS'],
    href: '/services#support',
  },
];

export const WHO_FOR: readonly string[] = [
  'Agencies & studios',
  'Shops & retail',
  'Coaches & creators',
  'Clinics',
  'Education',
  'Real estate',
  'Startups',
  'Local services',
  'One person with an idea',
];

export const TERMINAL: readonly string[] = [
  '$ wtfearb start "what if orders came to us?"',
  '> listening to the problem ......... done',
  '> scope and price agreed ........... done',
  '> weekly link sent ................. live',
  '> code and data owned by ........... you',
];

export const STACK: readonly { readonly name: string; readonly items: readonly string[] }[] = [
  {
    name: 'Front',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Vite', 'Web apps', 'Figma', 'Motion'],
  },
  {
    name: 'Back',
    items: ['Node.js', 'Fastify', 'Python', 'FastAPI', 'Go', 'Redis', 'pg-boss', 'Zod'],
  },
  {
    name: 'Data',
    items: ['PostgreSQL', 'Drizzle', 'Supabase', 'Neon', 'DuckDB', 'pgvector', 'ParadeDB', 'Arrow'],
  },
  {
    name: 'Connect',
    items: [
      'WhatsApp',
      'Instagram',
      'Cashfree',
      'Razorpay',
      'Resend',
      'HubSpot',
      'Calendly',
      'Cloudinary',
    ],
  },
  {
    name: 'Run',
    items: [
      'Vercel',
      'Cloudflare',
      'AWS',
      'GitHub',
      'Playwright',
      'Vitest',
      'Lighthouse',
      'Search Console',
    ],
  },
];

export const STAGES: readonly {
  readonly name: string;
  readonly when: string;
  readonly text: string;
}[] = [
  {
    name: 'Discover',
    when: '30-min call',
    text: 'We sit with you and find what is really slowing the business down.',
  },
  {
    name: 'Plan',
    when: 'Fixed scope',
    text: 'What we will build, in what order, and the price. Agreed before work starts.',
  },
  {
    name: 'Build',
    when: 'Weekly links',
    text: 'Working pieces you can open and try as we go, not one big reveal.',
  },
  {
    name: 'Launch',
    when: 'Handover',
    text: 'It goes live, your team learns it, and you get the keys.',
  },
  {
    name: 'Maintain',
    when: 'Ongoing',
    text: 'We keep it running, fix what breaks and improve what works.',
  },
];

export const LIBRARY: readonly {
  readonly name: string;
  readonly what: string;
  readonly tag: string;
  readonly facts: readonly (readonly [string, string])[];
  readonly image: string;
}[] = [
  {
    name: 'SiriusIQ',
    what: 'AI task runner',
    tag: 'AI',
    facts: [
      ['Runs', 'Tasks'],
      ['Checks', 'Steps'],
      ['For', 'Teams'],
    ],
    image: `${PHOTO}/sirius-iq.webp`,
  },
  {
    name: 'CastorChat',
    what: 'Service desk',
    tag: 'WhatsApp',
    facts: [
      ['Joins', 'Chats'],
      ['Drafts', 'Replies'],
      ['For', 'Support'],
    ],
    image: `${PHOTO}/castor-chat.webp`,
  },
  {
    name: 'PolarisERP',
    what: 'CRM + ERP',
    tag: 'Operations',
    facts: [
      ['Tracks', 'Orders'],
      ['Matches', 'Bills'],
      ['For', 'Owners'],
    ],
    image: `${PHOTO}/polaris-erp.webp`,
  },
  {
    name: 'NexusAudit',
    what: 'Site checker',
    tag: 'Visibility',
    facts: [
      ['Checks', 'Speed'],
      ['Lists', 'Fixes'],
      ['For', 'Websites'],
    ],
    image: `${PHOTO}/nexus-audit.webp`,
  },
  {
    name: 'CapellaBI',
    what: 'Dashboards',
    tag: 'Reports',
    facts: [
      ['Runs', 'Browser'],
      ['Reads', 'SQL'],
      ['For', 'Managers'],
    ],
    image: `${PHOTO}/capella-bi.webp`,
  },
  {
    name: 'AntaresERP',
    what: 'Shop + stock',
    tag: 'Retail',
    facts: [
      ['Counts', 'Stock'],
      ['Bills', 'POS'],
      ['For', 'Shops'],
    ],
    image: `${PHOTO}/antares-erp.webp`,
  },
  {
    name: 'AltairCommerce',
    what: 'Online store',
    tag: 'Selling',
    facts: [
      ['Sells', 'Online'],
      ['Pays', 'Vendors'],
      ['For', 'Brands'],
    ],
    image: `${PHOTO}/altair-commerce.webp`,
  },
  {
    name: 'VegaDocs',
    what: 'Document answers',
    tag: 'AI',
    facts: [
      ['Reads', 'Files'],
      ['Cites', 'Pages'],
      ['For', 'Offices'],
    ],
    image: `${PHOTO}/vega-docs.webp`,
  },
  {
    name: 'NexusVoice',
    what: 'Voice AI',
    tag: 'Calls',
    facts: [
      ['Hears', 'Speech'],
      ['Speaks', 'Back'],
      ['For', 'Phones'],
    ],
    image: `${PHOTO}/nexus-voice.webp`,
  },
  {
    name: 'NexusPersona',
    what: 'Simulation',
    tag: 'Research',
    facts: [
      ['Plays', 'Roles'],
      ['Tests', 'Ideas'],
      ['For', 'Teams'],
    ],
    image: `${PHOTO}/nexus-persona.webp`,
  },
];

/** One client, told as a business result. */
export const DIRECT = {
  count: 5,
  title: 'teams on one system. No middleman.',
  text: 'Bangaru Vakili, a family business in Nalgonda, takes orders straight from its own customers. The counter, the kitchen, the riders and the owner all work from the same system.',
  points: [
    'No commission on every order',
    'The customer list belongs to the business',
    'WhatsApp updates at every step',
    'Cash matched rider by rider',
  ],
} as const;

/** Pick a symptom: what we look at, what the numbers show, what we build. Numbers are examples. */
export const LEAKS: readonly {
  readonly name: string;
  /** Where the facts live today, before anything is built. */
  readonly from: readonly string[];
  readonly signs: readonly string[];
  readonly ask: string;
  readonly chart: string;
  readonly bars: readonly (readonly [string, number])[];
  /** What the bars add up to. */
  readonly gap: readonly [number, string];
  readonly found: string;
  readonly build: string;
  readonly parts: readonly string[];
  readonly href: string;
  readonly screen: string;
}[] = [
  {
    name: 'Leads go quiet',
    from: ['WhatsApp', 'Email', 'A notebook'],
    signs: ['Enquiries sit in three apps and a notebook', 'Nobody owns the next reply'],
    ask: 'Who replies first, and how soon?',
    chart: 'Of every 100 enquiries',
    bars: [
      ['Replied to', 62],
      ['Met', 31],
      ['Won', 12],
    ],
    gap: [38, 'never hear back'],
    found: 'Most are lost before the first reply, not at the price.',
    build: 'One inbox and a CRM that says who to call today.',
    parts: ['WhatsApp + email inbox', 'Follow-up reminders', 'Deals board'],
    href: '/services/management-systems',
    screen: `${OWN}/crm-deals.webp`,
  },
  {
    name: 'Money comes late',
    from: ['Bill book', 'Bank app', 'Memory'],
    signs: ['Bills go out when someone remembers', 'Chasing feels awkward, so it waits'],
    ask: 'When does a bill leave after the work is done?',
    chart: 'Of every 100 bills',
    bars: [
      ['Paid on time', 46],
      ['Paid late', 38],
      ['Still open', 16],
    ],
    gap: [54, 'are late or still open'],
    found: 'Bills sent on day one get paid. Bills sent on day nine wait.',
    build: 'Bills that send themselves, with polite reminders.',
    parts: ['Automatic invoices', 'Payment links', 'Reminders you approve'],
    href: '/services/ai-automation',
    screen: `${OWN}/crm-money.webp`,
  },
  {
    name: 'Work repeats itself',
    from: ['Sheet 1', 'Sheet 2', 'Sheet 2 final'],
    signs: ['The same details typed into four sheets', 'Two people, two different totals'],
    ask: 'How many times is one order typed?',
    chart: 'A 40-hour week, by task',
    bars: [
      ['Real work', 23],
      ['Copying data', 11],
      ['Finding things', 6],
    ],
    gap: [17, 'hours go to copying and searching'],
    found: 'More than a day a week goes into copying.',
    build: 'One system where each fact is entered once.',
    parts: ['Orders, stock and staff', 'Reports that write themselves', 'A login per person'],
    href: '/services/management-systems',
    screen: `${OWN}/polaris-screen.webp`,
  },
  {
    name: 'Nobody finds us',
    from: ['Old website', 'Word of mouth', 'A map pin'],
    signs: ['Business comes only from people who know you', 'The website is slow or silent'],
    ask: 'What would a stranger type to find you?',
    chart: 'Where new customers come from, of 100',
    bars: [
      ['People we know', 81],
      ['Google', 12],
      ['AI search', 7],
    ],
    gap: [81, 'depend on who you already know'],
    found: 'People search for what you sell, and meet someone else first.',
    build: 'A fast website that answers what buyers ask.',
    parts: ['A page per question', 'Google Business Profile', 'Enquiry tracking'],
    href: '/services/seo-and-ai-visibility',
    screen: `${OWN}/nexus-screen.webp`,
  },
];

/** The INSTAAUTO dashboard, acted out with made-up example numbers and labelled as such. */
export const REPORTS: readonly {
  readonly keyword: string;
  readonly reel: string;
  readonly comments: number;
  readonly dms: number;
  readonly clicks: number;
  readonly orders: number;
  readonly curve: readonly number[];
  readonly reply: string;
}[] = [
  {
    keyword: 'PRICE',
    reel: 'New arrivals reel',
    comments: 184,
    dms: 181,
    clicks: 96,
    orders: 14,
    curve: [8, 22, 41, 88, 142, 184],
    reply: 'Hi! Here\u2019s the full price list. Want help picking one?',
  },
  {
    keyword: 'LINK',
    reel: 'Product demo reel',
    comments: 312,
    dms: 309,
    clicks: 201,
    orders: 27,
    curve: [12, 58, 120, 205, 271, 312],
    reply: 'Here\u2019s your link. It opens right to the product.',
  },
  {
    keyword: 'QUOTE',
    reel: 'Before and after',
    comments: 97,
    dms: 96,
    clicks: 71,
    orders: 19,
    curve: [4, 12, 30, 52, 79, 97],
    reply: 'Thanks! Tell us the size and you\u2019ll have a quote today.',
  },
  {
    keyword: 'DEMO',
    reel: 'How it works',
    comments: 58,
    dms: 58,
    clicks: 34,
    orders: 6,
    curve: [3, 9, 17, 31, 46, 58],
    reply: 'Here\u2019s the demo video. Shall we book you a live one?',
  },
  {
    keyword: 'JOIN',
    reel: 'Workshop invite',
    comments: 126,
    dms: 124,
    clicks: 83,
    orders: 22,
    curve: [6, 19, 44, 71, 103, 126],
    reply: 'Your seat link is here. See you on Saturday!',
  },
];

/** Counted from lib/content/work.ts and our published promises. No results are claimed. */
export const COUNTS: readonly {
  readonly value: number;
  readonly suffix: string;
  readonly label: string;
}[] = [
  { value: 12, suffix: '', label: 'Systems built' },
  { value: 5, suffix: '', label: 'Portals in one client system' },
  { value: 30, suffix: ' min', label: 'Free first call' },
  { value: 100, suffix: '%', label: 'Code & data you own' },
];

export interface KindWord {
  readonly text: string;
  readonly name: string;
  readonly role: string;
  readonly sample: boolean;
}

/** All samples until falcon sends real, approved quotes. Production hides every sample. */
export const KIND_WORDS: readonly KindWord[] = [
  {
    text: 'Sample quote. A client says here what changed after launch, in two or three short lines.',
    name: 'Client name',
    role: 'Owner, business name',
    sample: true,
  },
  {
    text: 'Sample quote. The problem they had before, and how it feels to work now.',
    name: 'Client name',
    role: 'Manager, business name',
    sample: true,
  },
  {
    text: 'Sample quote. What it was like to work with Pavan, Manjith and Tharun.',
    name: 'Client name',
    role: 'Founder, business name',
    sample: true,
  },
  {
    text: 'Sample quote. One real number they are happy to share in public.',
    name: 'Client name',
    role: 'Owner, business name',
    sample: true,
  },
];

export const showSamples = (env: string | undefined = process.env.VERCEL_ENV): boolean =>
  env !== 'production';

export const visibleKindWords = (env?: string): readonly KindWord[] =>
  KIND_WORDS.filter((k) => !k.sample || showSamples(env));

/** The question behind each solution page. */
export const SERVICE_WHAT_IF: Readonly<Record<string, string>> = {
  'ai-agents': 'What if someone answered every customer, even at 2 am?',
  'ai-automation': 'What if the boring work finished itself overnight?',
  'whatsapp-automation': 'What if every WhatsApp got a reply before the customer moved on?',
  'mvp-development': 'What if your idea had something people could try?',
  'website-development': 'What if your website brought enquiries, not just visitors?',
  'management-systems': 'What if you could see the whole business on one screen?',
  'seo-and-ai-visibility': 'What if buyers found you before they found anyone else?',
  'technical-support-and-maintenance': 'What if something broke and someone was already on it?',
  'white-label-development': 'What if you could say yes to work your team can\u2019t build?',
};
