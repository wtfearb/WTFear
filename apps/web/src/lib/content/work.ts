/**
 * Everything shown on /work and /work/[slug] (docs/REQUIREMENTS.md sections 6.3, 6.4, 9).
 *
 * Rules (CLAUDE.md section 1):
 * - `ownership: 'client'` only for work falcon confirmed as client work.
 * - `outcome` and `result` hold only what falcon confirmed. Facts still owed
 *   are listed in `placeholders` as notes for the team; they are not shown.
 * - The Instaauto, CRM Funnel and FoodLeads clients are never named.
 */

import { demoLink } from './demos';
import type { FlowId } from './flows';
import type { LookId } from './looks';
import type { Ownership } from './ownership';

export type { Ownership } from './ownership';

export interface WorkImage {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly caption: string;
}

export interface WorkProject {
  readonly slug: string;
  readonly name: string;
  readonly ownership: Ownership;
  /** Extra label shown beside the ownership tag, for example "Live for a client". */
  readonly status?: string;
  readonly headline: string;
  readonly purpose: string;
  /** Search description, 160 characters at most. */
  readonly metaDescription: string;
  readonly whatIf: string;
  readonly problem: string;
  readonly problemPoints: readonly string[];
  readonly solution: string;
  readonly built: readonly { readonly title: string; readonly detail: string }[];
  readonly engineering: readonly { readonly title: string; readonly detail: string }[];
  readonly result: readonly string[];
  readonly outcome?: string;
  readonly languages: readonly string[];
  readonly tools: readonly string[];
  readonly links: { readonly live?: string; readonly repo?: string };
  readonly services: readonly string[];
  readonly images: readonly WorkImage[];
  /** A moving diagram that opens the story (lib/content/flows.ts). */
  readonly flow?: FlowId;
  /** Its colours and moving picture (lib/content/looks.ts). */
  readonly look?: LookId;
  /** Facts still owed by falcon. Notes only: never rendered. */
  readonly placeholders: readonly string[];
}

const BANGARU_VAKILI: WorkProject = {
  slug: 'bangaru-vakili',
  look: 'orders',
  flow: 'orders',
  name: 'Bangaru Vakili Family Restaurant',
  ownership: 'client',
  status: 'Live and taking orders',
  headline: 'Their own ordering and delivery system, in English and Telugu.',
  purpose:
    'Online ordering, kitchen printing, riders and payments for a family restaurant in Nalgonda, Telangana.',
  metaDescription:
    'How WTFearB built Bangaru Vakili Family Restaurant its own ordering and delivery system in English and Telugu, with kitchen printing and online payments.',
  whatIf:
    'What if the restaurant could take delivery orders straight from its own customers, cook them in its own kitchen and send its own riders, without paying an aggregator\u2019s commission on every order?',
  problem:
    'Every order through a food delivery app cost the restaurant a commission, and the customer relationship belonged to the app.',
  problemPoints: [
    'Every order through a food delivery app costs a commission, and the customer belongs to the app.',
    'The menu is large: 236 dishes in 19 categories, many with two portion sizes and prices.',
    'Customers and staff are more comfortable in Telugu than in English.',
    'The kitchen already runs a POS system, so the new system could not interfere with it.',
    'Orders had to reach the kitchen in seconds, and cash on delivery had to be tracked rider by rider.',
  ],
  solution:
    'One system with five portals, each made for the person using it: customers, counter staff, the kitchen, riders and the owner.',
  built: [
    {
      title: 'Customer ordering app',
      detail:
        'A fast, mobile-first web app with search, filters, 19 menu categories, portion choice, veg, non-veg and egg markers, online payment or cash on delivery, and a My Orders page. One tap switches the whole menu between English and Telugu.',
    },
    {
      title: 'Counter portal',
      detail: 'Staff see and accept new orders and mark items out of stock in one tap.',
    },
    {
      title: 'Kitchen',
      detail:
        'Each accepted order prints as a kitchen ticket on a thermal printer, and the bill prints on a second printer. A kitchen display mode is ready to switch on from the admin panel.',
    },
    {
      title: 'Rider portal',
      detail:
        'Riders get assigned orders, confirm delivery with a code from the customer and settle cash at the end of each shift.',
    },
    {
      title: 'Admin portal',
      detail: 'Menu, prices, opening hours, kitchen mode and settings in one place.',
    },
  ],
  engineering: [
    {
      title: 'Every order follows strict rules',
      detail:
        'Linked state machines control orders, payments, kitchen tickets, riders and refunds, so an order can never skip a step.',
    },
    {
      title: 'Money is exact',
      detail:
        'Prices, GST, fees and cash limits are calculated in whole paise, never rounded decimals.',
    },
    {
      title: 'The existing POS keeps working',
      detail:
        'A small print agent sends tickets straight to the printers over the local network, so the restaurant\u2019s POS is never touched.',
    },
    {
      title: 'Tested before launch',
      detail: 'Automated tests cover the order rules, payments and printing.',
    },
  ],
  result: [
    'The restaurant runs its own delivery channel and is taking orders (December 2026).',
    'Orders come straight to the restaurant, so it keeps the customer relationship and avoids the aggregator markup.',
    'Delivered and running end to end: WhatsApp messages that update customers on every order automatically, a counter PC set up with two printers (one for kitchen tickets, one for bills), and Cashfree for online payments.',
  ],
  outcome:
    'Own ordering channel live, with WhatsApp updates, two-printer kitchen setup and Cashfree payments.',
  languages: ['TypeScript', 'Go', 'SQL'],
  tools: [
    'React 19',
    'Vite',
    'Tailwind CSS',
    'Fastify',
    'PostgreSQL 16',
    'pg-boss',
    'Zod',
    'Cashfree',
    'WhatsApp Business API',
    'Cloudinary',
    'Cloudflare',
    'AWS',
  ],
  links: { live: 'https://order.bangaruvakili.in' },
  services: ['Web app', 'Management system', 'AI automation', 'Payments'],
  images: [
    {
      src: '/work/bangaru-vakili/live-en.webp',
      alt: 'Bangaru Vakili ordering site on a desktop, showing the biryani section of the menu with portion choices and Add buttons.',
      width: 1280,
      height: 853,
      caption: 'The menu on desktop, in English.',
    },
    {
      src: '/work/bangaru-vakili/phone-en.webp',
      alt: 'Bangaru Vakili ordering site on a phone, showing search, filters and the menu.',
      width: 500,
      height: 1082,
      caption: 'The same menu on a phone.',
    },
    {
      src: '/work/bangaru-vakili/phone-te.webp',
      alt: 'The same Bangaru Vakili menu on a phone, switched to Telugu.',
      width: 500,
      height: 1082,
      caption: 'One tap, and it is in Telugu.',
    },
  ],
  placeholders: ['[to confirm: a one or two line quote from the owner]'],
};

const INSTAAUTO: WorkProject = {
  slug: 'instaauto',
  look: 'comments',
  flow: 'comments',
  name: 'Instaauto',
  ownership: 'own',
  status: 'Live for a client',
  headline: 'Instagram comments that turn into conversations and sales, within seconds.',
  purpose:
    'Instagram automation for company pages, built straight on Instagram\u2019s official API with no third-party automation tool in between.',
  metaDescription:
    'Instaauto turns Instagram comments into DMs and sales, built on Instagram\u2019s official API with no third-party automation tool, set up privately for each business.',
  whatIf:
    'What if every person who comments \u201cLINK\u201d under a reel got the link in their DMs within seconds, and could buy right there, without anyone typing a single reply?',
  problem:
    'Businesses ask followers to comment a keyword, then answer each one by hand. Replies come hours late and leads go cold.',
  problemPoints: [
    'Replying to keyword comments by hand is slow, so leads go cold.',
    'Off-the-shelf tools charge a monthly fee per account and keep the customer data.',
    'Instagram\u2019s real-time notifications can be missed, so a simple bot silently drops comments when a post takes off.',
  ],
  solution:
    'A private automation for each business, connected directly to Instagram\u2019s official API, so there is no extra tool fee and the business keeps its own data.',
  built: [
    {
      title: 'Comment-to-DM rules',
      detail:
        'Match a comment by keyword on one post or all posts, then send a private DM and a public reply. Public replies rotate between versions so they don\u2019t look copied.',
    },
    {
      title: 'Quick replies and DM tracking',
      detail:
        'Buttons in the DM, and tracking of each conversation and Instagram\u2019s 24-hour messaging window.',
    },
    {
      title: 'A dashboard for the owner',
      detail:
        'Connect the account, build rules, test a rule without sending anything, and see every message and event.',
    },
    {
      title: 'Funnel version',
      detail:
        'Product pages and checkout with Razorpay or Cashfree, so the DM can lead straight to a sale.',
    },
    {
      title: 'One copy per client',
      detail: 'Each business gets its own app and database, so its data stays its own.',
    },
  ],
  engineering: [
    {
      title: 'Nothing gets lost',
      detail:
        'Real-time notifications plus a regular check, both feeding one queue, so a missed notification is picked up.',
    },
    {
      title: 'Nobody gets two DMs',
      detail: 'Every event is checked against what has already been handled.',
    },
    {
      title: 'Safe by default',
      detail:
        'Every incoming request is verified with Meta\u2019s signature, and failed sends retry with a delay.',
    },
  ],
  result: [
    'Live on a client\u2019s company Instagram page since December 13, 2026. The client stays anonymous.',
    'Offered as a per-client setup: WTFearB builds and runs a private copy for each business, on its own Instagram page.',
  ],
  languages: ['TypeScript', 'SQL'],
  tools: [
    'Next.js 15',
    'React 19',
    'Tailwind CSS',
    'Supabase Postgres',
    'Instagram Graph API',
    'Resend',
    'Razorpay',
    'Cashfree',
    'Vercel',
  ],
  links: {},
  services: ['AI automation', 'Custom SaaS', 'Digital visibility'],
  images: [],
  placeholders: ['[to confirm: comments handled, DMs sent and sales made since launch]'],
};

const CRM: WorkProject = {
  slug: 'crm-funnel',
  look: 'crm',
  name: 'CRM Funnel',
  ownership: 'client',
  status: 'Live for a client',
  headline: 'Every client, from the first lead to closing, in one place.',
  purpose:
    'Client management from lead to closing: every enquiry, follow-up, proposal and payment in one place.',
  metaDescription:
    'CRM Funnel, client work by WTFearB: client management from lead to closing, with every enquiry, follow-up, proposal and payment in one place.',
  whatIf:
    'What if no lead was forgotten, every follow-up went out on time, and the owner could see each deal move towards closing?',
  problem: 'Leads, follow-ups and payments were spread across chats, sheets and memory.',
  problemPoints: [
    'Enquiries arrive on WhatsApp, email and calls, and nobody sees them all.',
    'Follow-ups depend on someone remembering.',
    'Proposals, contracts and invoices live in different tools.',
    'The owner finds out what is stuck only by asking.',
  ],
  solution:
    'One funnel from the first enquiry to a closed deal. The owner opens one screen every morning. It says who needs a reply, what needs approval and which deals are close. AI sorts, drafts and summarises. A person decides prices and approves messages.',
  built: [
    { title: 'Today', detail: 'Approvals, replies, calls and overdue bills in one short list.' },
    {
      title: 'Leads and inbox',
      detail: 'WhatsApp, email and form enquiries in one line, each with a next step.',
    },
    {
      title: 'The funnel',
      detail: 'Every client from first hello to signed, with the reason a deal was won or lost.',
    },
    {
      title: 'Proposals and contracts',
      detail: 'Drafted from the brief, approved by a person, then signed online.',
    },
    { title: 'Closing', detail: 'Deposits, payments due and polite reminders, client by client.' },
  ],
  engineering: [
    {
      title: 'One app, one database',
      detail: 'TypeScript and Next.js on PostgreSQL, so every screen reads the same facts.',
    },
    {
      title: 'Events link the stages',
      detail: 'A signed contract asks for the deposit. A confirmed payment closes the deal.',
    },
    {
      title: 'People stay in charge',
      detail: 'AI never sets a price, moves money or sends a message nobody approved.',
    },
  ],
  result: [
    'Live, and in use by a client. The client is not named here.',
    'The screens on this page are our drawings with sample data, so nothing of the client\u2019s is shown.',
  ],
  outcome: 'Live and in use by a client, who is not named.',
  languages: ['TypeScript', 'SQL'],
  tools: ['Next.js', 'PostgreSQL'],
  links: {},
  services: ['Management system', 'AI automation'],
  images: [
    {
      src: '/work/products/crm-today.webp',
      alt: 'Sample of the Today screen: approvals, replies, calls, overdue bills and what to do next',
      width: 1600,
      height: 953,
      caption: 'Today: what needs you this morning. Sample data.',
    },
    {
      src: '/work/products/crm-deals.webp',
      alt: 'Sample of the funnel board, from qualified to won',
      width: 1600,
      height: 953,
      caption: 'The funnel, from hello to paid. Sample data.',
    },
    {
      src: '/work/products/crm-money.webp',
      alt: 'Sample of the money screen with payments due, overdue and profit by client',
      width: 1600,
      height: 953,
      caption: 'Closing: what is due, what is late. Sample data.',
    },
  ],
  placeholders: [
    '[to confirm: may the client be named, start date, numbers since launch, tools used]',
  ],
};

const FOODLEADS: WorkProject = {
  slug: 'foodleads',
  look: 'leads',
  flow: 'leads',
  name: 'FoodLeads',
  ownership: 'client',
  status: 'Live for a client',
  headline: 'Finds the buyers worth calling, and says why.',
  purpose:
    'Finds business buyers for a food business in tenders, events and office lists, scores them and says who to contact today.',
  metaDescription:
    'FoodLeads, client work by WTFearB: it finds business buyers in tenders, events and office lists, scores them and says who to contact today.',
  whatIf: 'What if the right buyers were already on a list each morning, with the reason to call?',
  problem: 'Good contracts are public, but spread over many places and gone in days.',
  problemPoints: [
    'Tenders, events and new offices are announced in dozens of different places.',
    'The same buyer appears several times under different names.',
    'Hours go into leads that were never a fit.',
    'Nobody can say which source brought the business.',
  ],
  solution:
    'The system reads the sources, joins the duplicates and checks each lead in steps: is it real, is it near, does it fit, is it worth a call. Only the best reach a person, with a draft ready to approve.',
  built: [
    { title: 'Finder', detail: 'Collects tenders, events, offices and referrals in one list.' },
    { title: 'Scoring', detail: 'Four checks turn a long list into the few worth a call.' },
    { title: 'Tender desk', detail: 'Deadlines, papers needed and one choice: pursue or skip.' },
    { title: 'Outreach', detail: 'Drafts for allowed channels only. A person approves each one.' },
    { title: 'Clients and bookings', detail: 'One timeline for leads, quotes and repeat orders.' },
  ],
  engineering: [
    {
      title: 'Collectors kept apart',
      detail: 'What is gathered passes a gate before it reaches the business records.',
    },
    {
      title: 'Jobs that survive a restart',
      detail: 'PostgreSQL keeps every job; Redis hands them out.',
    },
    {
      title: 'Cost per lead',
      detail: 'Every source shows what it cost and what it brought in.',
    },
  ],
  result: [
    'Live, and in use by a client, a food business. The client is not named here.',
    'The screens on this page are our drawings with sample data, so nothing of the client\u2019s is shown.',
    'The same engine can fit any business that sells to other businesses.',
  ],
  outcome: 'Live and in use by a client, a food business that is not named.',
  languages: ['Python', 'SQL'],
  tools: ['PostgreSQL', 'Redis'],
  links: {},
  services: ['AI automation', 'Management system'],
  images: [
    {
      src: '/work/products/foodleads-desk.webp',
      alt: 'Sample of the FoodLeads desk: buyers found, scored and ready to contact today',
      width: 1600,
      height: 953,
      caption: 'Who to contact today, and why. Sample data.',
    },
    {
      src: '/work/products/foodleads-tenders.webp',
      alt: 'Sample of the FoodLeads tender desk with deadlines and checks',
      width: 1600,
      height: 953,
      caption: 'The tender desk. Sample data.',
    },
  ],
  placeholders: ['[to confirm: numbers since launch, tools used]'],
};

interface OwnBuild {
  readonly slug: string;
  readonly name: string;
  readonly purpose: string;
  readonly languages: readonly string[];
  readonly tools: readonly string[];
  readonly live?: string;
  readonly repo: string;
  readonly services: readonly string[];
}

/**
 * WTFearB's in-house builds (lib/seed-data.ts). Labelled "Our product":
 * no client, no results, no "case study" wording.
 */
const OWN_BUILDS: readonly OwnBuild[] = [
  {
    slug: 'polaris-erp',
    name: 'PolarisERP',
    purpose: 'CRM and ERP for invoices, reconciliation and day-to-day operations.',
    languages: ['TypeScript', 'SQL'],
    tools: ['Next.js 15', 'PostgreSQL 16', 'Drizzle ORM'],
    live: 'https://polaris-erp-wheat.vercel.app/',
    repo: 'https://github.com/wtfear/PolarisERP',
    services: ['Management system'],
  },
  {
    slug: 'vega-docs',
    name: 'VegaDocs',
    purpose: 'Private search and answers across contracts and filings, with page-level sources.',
    languages: ['TypeScript', 'Python'],
    tools: ['Next.js 15', 'pgvector', 'ParadeDB', 'Pydantic'],
    live: 'https://vegadocs.vercel.app/',
    repo: 'https://github.com/wtfear/VegaDocs',
    services: ['AI agents'],
  },
  {
    slug: 'castor-chat',
    name: 'CastorChat',
    purpose: 'A WhatsApp customer service desk where a person can take over any chat.',
    languages: ['TypeScript'],
    tools: ['Next.js 15', 'WhatsApp Business API', 'Redis Streams', 'PostgreSQL'],
    live: 'https://castor-chat.vercel.app/',
    repo: 'https://github.com/wtfear/CastorChat',
    services: ['AI agents', 'AI automation'],
  },
  {
    slug: 'nexus-audit',
    name: 'NexusAudit',
    purpose: 'Checks a website\u2019s security, speed and search setup, and lists what to fix.',
    languages: ['TypeScript'],
    tools: ['Next.js 15', 'Playwright'],
    live: 'https://nexusaudit.vercel.app/',
    repo: 'https://github.com/wtfear/NexusAudit',
    services: ['Digital visibility'],
  },
  {
    slug: 'capella-bi',
    name: 'CapellaBI',
    purpose:
      'Business dashboards that run analysis in the browser, with no data warehouse to pay for.',
    languages: ['TypeScript', 'SQL'],
    tools: ['DuckDB-WASM', 'React 19', 'Apache Arrow'],
    live: 'https://capellabi.vercel.app/',
    repo: 'https://github.com/wtfear/CapellaBI',
    services: ['Internal tool'],
  },
  {
    slug: 'altair-commerce',
    name: 'AltairCommerce',
    purpose: 'An online store and multi-vendor marketplace with checkout and vendor payouts.',
    languages: ['TypeScript', 'SQL'],
    tools: ['Next.js 15', 'React 19', 'Tailwind CSS v4', 'PostgreSQL'],
    live: 'https://altair-commerce.vercel.app/',
    repo: 'https://github.com/wtfear/AltairCommerce',
    services: ['Web app'],
  },
  {
    slug: 'antares-erp',
    name: 'AntaresERP',
    purpose: 'Point of sale and stock across several warehouses, including offline checkout.',
    languages: ['TypeScript', 'SQL'],
    tools: ['Next.js 15', 'IndexedDB', 'PostgreSQL'],
    live: 'https://antares-erp.vercel.app/',
    repo: 'https://github.com/wtfear/AntaresERP',
    services: ['Management system'],
  },
  {
    slug: 'sirius-iq',
    name: 'SiriusIQ',
    purpose: 'Runs multi-step AI tasks with checks before anything changes in your systems.',
    languages: ['TypeScript'],
    tools: ['Next.js 15', 'Zod', 'OpenTelemetry'],
    live: 'https://sirius-iq.vercel.app/',
    repo: 'https://github.com/wtfear/SiriusIQ',
    services: ['AI agents'],
  },
  {
    slug: 'nexus-voice',
    name: 'NexusVoice',
    purpose: 'A voice AI that answers and routes phone calls.',
    languages: ['Python'],
    tools: ['FastAPI', 'WebRTC', 'SIP'],
    repo: 'https://github.com/wtfear/NexusVoice',
    services: ['AI agents'],
  },
  {
    slug: 'nexus-persona',
    name: 'NexusPersona',
    purpose: 'Simulates groups of users and reviewers to test ideas before you build them.',
    languages: ['Python', 'SQL'],
    tools: ['FastAPI', 'Pydantic', 'PostgreSQL'],
    repo: 'https://github.com/wtfear/NexusPersona',
    services: ['AI agents', 'Prototype'],
  },
];

function ownBuildToProject(b: OwnBuild): WorkProject {
  const live = demoLink(b.live);
  return {
    slug: b.slug,
    name: b.name,
    ownership: 'own',
    status: live ? 'Live demo' : undefined,
    headline: b.purpose,
    purpose: b.purpose,
    metaDescription: `${b.name}, a product by WTFearB: ${b.purpose}`,
    whatIf: '',
    problem: b.purpose,
    problemPoints: [],
    solution: b.purpose,
    built: [],
    engineering: [],
    result: [],
    languages: b.languages,
    tools: b.tools,
    links: { live, repo: b.repo },
    services: b.services,
    images: [],
    placeholders: [],
  };
}

/** Business (client work) in falcon's order, then Tech (our own products). */
export const WORK_PROJECTS: readonly WorkProject[] = [
  CRM,
  FOODLEADS,
  BANGARU_VAKILI,
  INSTAAUTO,
  ...OWN_BUILDS.map(ownBuildToProject),
];

/** Everything listed is built. Never list a project that is not. */
export const BUILT_COUNT = WORK_PROJECTS.length;

/** Projects with a full story page. The rest link out to their demo or code. */
export const STORY_PROJECTS: readonly WorkProject[] = [CRM, FOODLEADS, BANGARU_VAKILI, INSTAAUTO];

export function getWorkProject(slug: string): WorkProject | undefined {
  return STORY_PROJECTS.find((p) => p.slug === slug);
}

export { GROUP_LABEL, OWNERSHIP_LABEL } from './ownership';

/** REQUIREMENTS 6.3 item 1: how we work, before what we built. */
export const WORK_METHOD: readonly { readonly title: string; readonly detail: string }[] = [
  {
    title: 'Discover',
    detail: 'Who is stuck, where it hurts and what it costs them today.',
  },
  {
    title: 'Plan',
    detail: 'The smallest system that removes the pain, agreed with you before we build.',
  },
  { title: 'Build', detail: 'Working pieces early, tested as we go, with you seeing progress.' },
  { title: 'Launch', detail: 'It goes live, your team learns it, and you get the keys.' },
  {
    title: 'Maintain',
    detail: 'Keep it running after launch and improve it as the business grows.',
  },
];
