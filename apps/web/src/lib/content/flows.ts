/**
 * Moving diagrams (falcon, 2026-12-28: "these kind of gifs work better than that image"). Each flow
 * is data; components/live/Flow.tsx draws it wide for a desktop and stacked for a phone.
 */
/** Our own line icons, drawn on a 24-unit square. */
export const ICONS = {
  horn: 'M4 10v4h3l8 5V5l-8 5zM18.5 9a4 4 0 0 1 0 6',
  chat: 'M4 5h16v11h-9l-4 4v-4H4z',
  page: 'M3 5h18v14H3zM3 9.5h18M7 14h6',
  people:
    'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.5 19a5.5 5.5 0 0 1 11 0M16 5.4a3 3 0 0 1 0 5.2M17.5 14a5.5 5.5 0 0 1 3 5',
  bell: 'M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4',
  person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 20a7 7 0 0 1 14 0',
  tick: 'M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0M8.5 12l2.5 2.5 4.5-5',
  print: 'M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7z',
  bill: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
  bike: 'M6 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 16l3-6h6l3 6M13 6h2l1 4',
  purse: 'M4 7h15v12H4zM4 7l11-3v3M15 13h4',
  bolt: 'M13 3L5 14h6l-1 7 8-11h-6z',
  send: 'M3 11l18-7-6 17-4-7zM11 14l10-10',
  cart: 'M3 4h3l2.5 11h9L20 8H7M10 20h.01M17 20h.01',
  file: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
  date: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  office: 'M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3',
  list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  sieve: 'M3 5h18l-7 8v6l-4 2v-8z',
  call: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z',
} as const;

export interface FlowNode {
  readonly id: string;
  /** Column on a wide screen, counted from 1. On a phone every column becomes a row. */
  readonly col: number;
  readonly title: string;
  readonly icon: keyof typeof ICONS;
  readonly items: readonly string[];
  readonly tone?: 'night' | 'hot';
}

export interface Flow {
  readonly alt: string;
  readonly nodes: readonly FlowNode[];
  readonly links: readonly (readonly [string, string])[];
  /** The long way round: from the last step back to an earlier one. */
  readonly back?: readonly [from: string, to: string, label: string];
}

export type FlowId = 'orders' | 'comments' | 'leads' | 'funnel' | 'infra' | 'career';

export const FLOWS: Readonly<Record<FlowId, Flow>> = {
  orders: {
    alt: 'A customer orders in English or Telugu. The counter accepts it, the kitchen ticket and the bill print, a rider confirms with a code and the owner sees the cash settled. WhatsApp updates go back to the customer.',
    nodes: [
      {
        id: 'customer',
        icon: 'person',
        col: 1,
        title: 'Customer',
        items: ['English or Telugu', 'Online or cash'],
        tone: 'hot',
      },
      {
        id: 'counter',
        icon: 'tick',
        col: 2,
        title: 'Counter',
        items: ['Accepts it', 'in one tap'],
      },
      { id: 'kitchen', icon: 'print', col: 3, title: 'Kitchen', items: ['Ticket prints'] },
      { id: 'bill', icon: 'bill', col: 3, title: 'Billing', items: ['Bill prints'] },
      {
        id: 'rider',
        icon: 'bike',
        col: 4,
        title: 'Rider',
        items: ['Confirms by code'],
        tone: 'night',
      },
      {
        id: 'owner',
        icon: 'purse',
        col: 4,
        title: 'Owner',
        items: ['Cash settled'],
        tone: 'night',
      },
    ],
    links: [
      ['customer', 'counter'],
      ['counter', 'kitchen'],
      ['counter', 'bill'],
      ['kitchen', 'rider'],
      ['bill', 'rider'],
      ['rider', 'owner'],
    ],
    back: ['owner', 'customer', 'WhatsApp updates'],
  },
  comments: {
    alt: 'Someone comments a keyword under a reel. Instaauto matches it, replies in public and sends the link by direct message, where they can buy. The owner sees every message.',
    nodes: [
      {
        id: 'comment',
        icon: 'chat',
        col: 1,
        title: 'Comment',
        items: ['\u201cLINK\u201d', 'under a reel'],
      },
      {
        id: 'match',
        icon: 'bolt',
        col: 2,
        title: 'Instaauto',
        items: ['Finds the rule', 'Replies'],
        tone: 'night',
      },
      {
        id: 'dm',
        icon: 'send',
        col: 3,
        title: 'DM sent',
        items: ['In seconds', 'With a button'],
      },
      { id: 'log', icon: 'list', col: 3, title: 'Dashboard', items: ['All logged'] },
      {
        id: 'buy',
        icon: 'cart',
        col: 4,
        title: 'Checkout',
        items: ['Pays right there'],
        tone: 'hot',
      },
    ],
    links: [
      ['comment', 'match'],
      ['match', 'dm'],
      ['match', 'log'],
      ['dm', 'buy'],
    ],
  },
  leads: {
    alt: 'Tenders, events and offices are read into one list without duplicates. Four checks score each lead, and the best are ready to call today. What each source paid back is measured.',
    nodes: [
      { id: 'tenders', icon: 'file', col: 1, title: 'Tenders', items: [] },
      { id: 'events', icon: 'date', col: 1, title: 'Events', items: [] },
      { id: 'offices', icon: 'office', col: 1, title: 'Offices', items: [] },
      {
        id: 'list',
        icon: 'list',
        col: 2,
        title: 'One list',
        items: ['No duplicates'],
        tone: 'night',
      },
      {
        id: 'checks',
        icon: 'sieve',
        col: 3,
        title: 'Four checks',
        items: ['Is it real?', 'Is it near?', 'Does it fit?', 'Worth a call?'],
      },
      {
        id: 'call',
        icon: 'call',
        col: 4,
        title: 'Call today',
        items: ['Draft ready', 'You approve'],
        tone: 'hot',
      },
    ],
    links: [
      ['tenders', 'list'],
      ['events', 'list'],
      ['offices', 'list'],
      ['list', 'checks'],
      ['checks', 'call'],
    ],
    back: ['call', 'list', 'Which source paid'],
  },
  funnel: {
    alt: 'Ads and posts bring people into one inbox for Instagram, WhatsApp and Messenger. From there they go to the website and the CRM, which share data. Follow-ups bring them back to buy again.',
    nodes: [
      {
        id: 'ads',
        icon: 'horn',
        col: 1,
        title: 'Ads & content',
        items: ['Meta ads', 'Reels and posts'],
      },
      {
        id: 'inbox',
        icon: 'chat',
        col: 2,
        title: 'One inbox',
        items: ['Instagram', 'WhatsApp', 'Messenger'],
        tone: 'night',
      },
      { id: 'site', icon: 'page', col: 3, title: 'Website', items: ['Offer page', 'Checkout'] },
      { id: 'crm', icon: 'people', col: 3, title: 'CRM', items: ['One profile', 'All orders'] },
      {
        id: 'follow',
        icon: 'bell',
        col: 4,
        title: 'Follow-up',
        items: ['Reminders', 'Reviews', 'Next offer'],
        tone: 'hot',
      },
    ],
    links: [
      ['ads', 'inbox'],
      ['inbox', 'site'],
      ['inbox', 'crm'],
      ['site', 'crm'],
      ['site', 'follow'],
      ['crm', 'follow'],
    ],
    back: ['follow', 'inbox', 'Repeat sales'],
  },
  infra: {
    alt: 'You ask in plain words. The Planner agent writes the plan and the Security agent checks it. You approve it, the Executor agent builds it, and the Monitor agent keeps watch and reports back to you.',
    nodes: [
      { id: 'ask', icon: 'chat', col: 1, title: 'You ask', items: ['In plain words'], tone: 'hot' },
      { id: 'plan', icon: 'file', col: 2, title: 'Planner', items: ['Writes the plan'] },
      { id: 'check', icon: 'sieve', col: 2, title: 'Security', items: ['Finds the risks'] },
      {
        id: 'yes',
        icon: 'tick',
        col: 3,
        title: 'You approve',
        items: ['Or change it'],
        tone: 'hot',
      },
      { id: 'build', icon: 'bolt', col: 4, title: 'Executor', items: ['Builds it'], tone: 'night' },
      {
        id: 'watch',
        icon: 'bell',
        col: 4,
        title: 'Monitor',
        items: ['Use and cost'],
        tone: 'night',
      },
    ],
    links: [
      ['ask', 'plan'],
      ['plan', 'check'],
      ['check', 'yes'],
      ['yes', 'build'],
      ['build', 'watch'],
    ],
    back: ['watch', 'ask', 'Tells you first'],
  },
  career: {
    alt: 'A person adds a resume. The Planner agent chooses where to look, the Scraper agent collects the jobs, and the Monitor agent scores each one. The person picks a job and gets a resume written for it.',
    nodes: [
      {
        id: 'me',
        icon: 'person',
        col: 1,
        title: 'Profile',
        items: ['Skills', 'Projects'],
        tone: 'hot',
      },
      { id: 'plan', icon: 'list', col: 2, title: 'Planner', items: ['Where to look'] },
      { id: 'find', icon: 'page', col: 2, title: 'Scraper', items: ['Collects jobs'] },
      {
        id: 'score',
        icon: 'sieve',
        col: 3,
        title: 'Monitor',
        items: ['Scores 0 to 100', 'Says why'],
        tone: 'night',
      },
      {
        id: 'cv',
        icon: 'file',
        col: 4,
        title: 'Resume',
        items: ['For that job', 'You apply'],
        tone: 'hot',
      },
    ],
    links: [
      ['me', 'plan'],
      ['plan', 'find'],
      ['find', 'score'],
      ['score', 'cv'],
    ],
  },
};
