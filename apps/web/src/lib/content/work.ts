/**
 * Everything shown on /work and /work/[slug] (docs/REQUIREMENTS.md sections 6.3, 6.4, 9).
 *
 * Rules (CLAUDE.md section 1):
 * - `ownership: 'client'` only for work falcon confirmed as client work, `'open'` for open-source
 *   tools we set up but did not make.
 * - `outcome` and `result` hold only what falcon confirmed. Facts still owed
 *   are listed in `placeholders` as notes for the team; they are not shown.
 * - The Instaauto, CRM Funnel and FoodLeads clients are never named.
 */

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
  links: { live: 'https://instaauto.wtfearb.com' },
  services: ['AI automation', 'Custom SaaS', 'Digital visibility'],
  images: [],
  placeholders: ['[to confirm: comments handled, DMs sent and sales made since launch]'],
};

const FUNNEL: WorkProject = {
  slug: 'dm-growth-funnel',
  look: 'funnel',
  name: 'DM Growth Funnel',
  ownership: 'own',
  flow: 'funnel',
  headline: 'From an ad or a reel to a sale, and then the next sale.',
  purpose:
    'Joins ads, Instagram, WhatsApp and Messenger, the website and the CRM, so every chat can become a sale and a repeat sale.',
  metaDescription:
    'DM Growth Funnel by WTFearB: ads, Instagram, WhatsApp, website and CRM joined in one flow, from the first message to the repeat sale.',
  whatIf: 'What if every message from an ad or a reel was answered, followed up and remembered?',
  problem:
    'People ask in the DMs, then get lost between the inbox, the website and the order book.',
  problemPoints: [
    'Ads bring messages, but nobody knows which ad brought the sale.',
    'Instagram, WhatsApp and Messenger are three inboxes on three phones.',
    'People who ask for a price and go quiet are never asked again.',
    'A past customer looks the same as a stranger.',
  ],
  solution:
    'Four stages joined in one loop. Ads and posts open a chat, one inbox answers it, the website and the CRM share what they know, and follow-ups bring people back. A person takes over whenever a question needs one.',
  built: [
    {
      title: 'Ads and content',
      detail:
        'Click-to-chat ads, comment keywords on reels, and tracking that ties each sale to the ad or post behind it.',
    },
    {
      title: 'One inbox',
      detail:
        'Instagram, WhatsApp and Messenger together. A greeting within seconds asks what they need, then hands over to a person.',
    },
    {
      title: 'Website and CRM',
      detail:
        'Fast offer pages with checkout. Orders and unfinished carts flow into one profile per person.',
    },
    {
      title: 'Follow-up',
      detail:
        'A nudge after an hour, a day and three days, order updates, review requests and the next offer.',
    },
  ],
  engineering: [
    {
      title: 'Only official channels',
      detail: 'Meta\u2019s own APIs for Instagram, WhatsApp and Messenger. No risky workarounds.',
    },
    {
      title: 'Permission first',
      detail:
        'WhatsApp opt-in is recorded, approved templates are used after 24 hours, and STOP always works.',
    },
    {
      title: 'Numbers that matter',
      detail: 'Cost per chat, chats that become sales, and sales from people who came back.',
    },
  ],
  result: [
    'In use by a business, which is not named here.',
    'Four stages in one loop: ads and content, one inbox, website and CRM, follow-up.',
    'The first stage, comment to DM, is the same engine as Instaauto.',
    'The screens on this page are our drawings with sample data.',
  ],
  languages: ['TypeScript', 'SQL'],
  tools: ['Instagram API', 'WhatsApp Cloud API', 'Meta Conversions API'],
  links: {},
  services: ['AI automation', 'Digital visibility'],
  images: [
    {
      src: '/work/products/funnel-inbox.webp',
      alt: 'Sample of the funnel inbox: Instagram, WhatsApp and Messenger chats in one list, with stages from new lead to repeat customer',
      width: 1600,
      height: 953,
      caption: 'One inbox, five stages. Sample data.',
    },
  ],
  placeholders: ['[to confirm: may the business be named, start date, numbers]'],
};

const INFRAGENIE: WorkProject = {
  slug: 'infragenie',
  look: 'infra',
  flow: 'infra',
  name: 'InfraGenie',
  ownership: 'own',
  headline: 'Ask for a server in plain words. Agents build it, after you say yes.',
  purpose:
    'Five AI agents that plan, check, build and watch cloud servers from a plain request, with a person approving.',
  metaDescription:
    'InfraGenie by WTFearB: five AI agents that plan, check, build and watch cloud servers from a plain request. Nothing is built before a person approves.',
  whatIf:
    'What if you could ask for what you need in one sentence, and get it built safely, without waiting for a cloud specialist?',
  problem:
    'Small changes to servers wait for the one person who knows how, or go wrong without them.',
  problemPoints: [
    'A simple request waits days for the one person who knows the cloud.',
    'Changes made by hand are never written down.',
    'A wrong setting can leave private files open to everyone.',
    'The bill grows, and nobody notices until the end of the month.',
  ],
  solution:
    'One agent listens and four do the work. The Planner writes the plan, Security checks it, the Executor builds it and the Monitor keeps watch. You see the plan first, and new things are built only after you approve.',
  built: [
    {
      title: 'Orchestrator',
      detail: 'Reads the request, decides who does what and when to ask you.',
    },
    {
      title: 'Planner',
      detail: 'Turns plain English into a Terraform plan, using past work as a guide.',
    },
    {
      title: 'Security',
      detail: 'Reads every plan for open doors and risky settings. A bad plan stops here.',
    },
    {
      title: 'Executor',
      detail: 'Builds the approved plan. If a step fails, it corrects it and tries again.',
    },
    { title: 'Monitor', detail: 'Watches use and cost, and points out what looks wrong.' },
  ],
  engineering: [
    {
      title: 'Four levels of thinking',
      detail:
        'Fixed rules answer first, then past work, then the full AI model. The fourth level is always a person.',
    },
    {
      title: 'Limits the agents cannot cross',
      detail:
        'Budget, allowed regions and required labels are rules in code. Production changes and deletions always need a person.',
    },
    {
      title: 'Everything is written down',
      detail:
        'Requests, decisions and results go into a log, and progress shows live on the screen.',
    },
  ],
  result: [
    'It works from end to end in our own tests: a request, a plan, the checks, a yes, and the build on AWS.',
    'It can be set up on your own cloud account, with your own limits.',
    'The screens on this page are our drawings with sample data.',
  ],
  languages: ['Python', 'JavaScript'],
  tools: ['FastAPI', 'Google Gemini', 'ChromaDB', 'Terraform', 'AWS', 'React', 'SQLite'],
  links: {},
  services: ['AI agents', 'AI automation'],
  images: [
    {
      src: '/work/products/infra-screen.webp',
      alt: 'Sample of the InfraGenie request screen: the plan is written, security has passed, and it waits for a person to approve',
      width: 1600,
      height: 953,
      caption: 'One request, waiting for a yes. Sample data.',
    },
  ],
  placeholders: ['[to confirm: who built it, first business using it, public link]'],
};

const CAREER_GUIDE: WorkProject = {
  slug: 'career-guide',
  look: 'career',
  flow: 'career',
  name: 'CareerGuide',
  ownership: 'own',
  headline: 'Three agents look for the right job, so people only read the good ones.',
  purpose:
    'A team of AI agents that searches job boards, scores each job against a person\u2019s skills and prepares the resume.',
  metaDescription:
    'CareerGuide by WTFearB: AI agents that search job boards, score each job against your skills and prepare a resume for it. You choose where to apply.',
  whatIf: 'What if the right jobs came to you each morning, with the reason they fit?',
  problem: 'Job seekers read hundreds of posts to find the few that fit.',
  problemPoints: [
    'The same job is posted on five boards under five names.',
    'Most posts are not a fit, and it takes a minute each to find out.',
    'One resume goes to every company, so it fits none of them.',
    'Good posts close before anyone sees them.',
  ],
  solution:
    'The agents work one after another. The Planner decides where to look, the Scraper collects the jobs, and the Monitor scores every one from 0 to 100 against the person\u2019s profile. The best come first, and the person decides.',
  built: [
    { title: 'Profile', detail: 'Upload a resume, and it reads the skills, roles and projects.' },
    {
      title: 'Planner',
      detail: 'Picks the job boards, company pages and search words for this person.',
    },
    { title: 'Scraper', detail: 'Collects jobs from many places and removes the repeats.' },
    { title: 'Monitor', detail: 'Scores each job, says why it fits and keeps the best.' },
    {
      title: 'Resume',
      detail: 'Writes a version of the resume for the chosen job, ready as a PDF.',
    },
  ],
  engineering: [
    {
      title: 'Agents in a fixed order',
      detail:
        'A LangGraph pipeline passes one shared record from agent to agent, so each step can be checked.',
    },
    {
      title: 'Keeps working without the AI',
      detail: 'If the model is busy or slow, plain rules plan the search and score the jobs.',
    },
    {
      title: 'A person applies',
      detail: 'It finds, scores and prepares. It never sends an application by itself.',
    },
  ],
  result: [
    'The search, the scoring and the resume work together in one app.',
    'Some job boards block automatic reading, so it also searches the open web.',
    'The same three steps can look for tenders, suppliers or buyers.',
    'The screens on this page are our drawings with sample data.',
  ],
  languages: ['Python', 'JavaScript'],
  tools: ['LangGraph', 'LangChain', 'Google Gemini', 'FastAPI', 'ChromaDB', 'React', 'Docker'],
  links: {},
  services: ['AI agents', 'Web app'],
  images: [
    {
      src: '/work/products/career-screen.webp',
      alt: 'Sample of the CareerGuide jobs screen: three good matches with scores and the reason for the best one',
      width: 1600,
      height: 953,
      caption: 'The best match first, with the reason. Sample data.',
    },
  ],
  placeholders: ['[to confirm: who built it, number of users, public link]'],
};

const CRM: WorkProject = {
  slug: 'crm-funnel',
  look: 'crm',
  name: 'CRM Funnel',
  ownership: 'client',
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

interface OpenTool {
  readonly slug: string;
  readonly name: string;
  readonly purpose: string;
  readonly languages: readonly string[];
  readonly tools: readonly string[];
  readonly repo: string;
  readonly services: readonly string[];
}

/**
 * Open-source tools we set up and shape for a business, shown under our own names (falcon,
 * 2026-12-29). Never write that we made or invented them, and never count them as systems we built.
 * Each code repository keeps its licence file. A tool without one does not belong on this list.
 */
const OPEN_TOOLS: readonly OpenTool[] = [
  {
    slug: 'polaris-erp',
    name: 'PolarisERP',
    purpose: 'Customers, sales, orders and invoices in one system for the whole team.',
    languages: ['TypeScript', 'SQL'],
    tools: ['Next.js', 'PostgreSQL'],
    repo: 'https://github.com/wtfear/PolarisERP',
    services: ['Management system'],
  },
  {
    slug: 'castor-chat',
    name: 'CastorChat',
    purpose: 'One inbox for WhatsApp and website chats, where a person can take over at any time.',
    languages: ['Ruby', 'JavaScript'],
    tools: ['Ruby on Rails', 'Vue.js', 'PostgreSQL', 'Redis'],
    repo: 'https://github.com/wtfear/CastorChat',
    services: ['AI automation'],
  },
  {
    slug: 'vega-docs',
    name: 'VegaDocs',
    purpose: 'Ask your own documents a question and get the answer with its source.',
    languages: ['JavaScript'],
    tools: ['Node.js', 'React'],
    repo: 'https://github.com/wtfear/VegaDocs',
    services: ['AI agents'],
  },
  {
    slug: 'sirius-iq',
    name: 'SiriusIQ',
    purpose:
      'An AI assistant that works from a company\u2019s own files and apps, with a person in charge.',
    languages: ['Python', 'TypeScript'],
    tools: ['FastAPI', 'Next.js', 'PostgreSQL'],
    repo: 'https://github.com/wtfear/SiriusIQ',
    services: ['AI agents'],
  },
  {
    slug: 'altair-commerce',
    name: 'AltairCommerce',
    purpose: 'An online shop with a catalogue, cart and checkout.',
    languages: ['PHP', 'JavaScript'],
    tools: ['Laravel', 'MySQL'],
    repo: 'https://github.com/wtfear/AltairCommerce',
    services: ['Web app'],
  },
  {
    slug: 'antares-erp',
    name: 'AntaresERP',
    purpose: 'Stock, sales, purchases and accounts for shops and warehouses.',
    languages: ['PHP'],
    tools: ['Laravel', 'Filament'],
    repo: 'https://github.com/wtfear/AntaresERP',
    services: ['Management system'],
  },
  {
    slug: 'nexus-audit',
    name: 'NexusAudit',
    purpose: 'Checks a website\u2019s security, speed and search setup, and lists what to fix.',
    languages: ['JavaScript'],
    tools: ['React', 'Node.js'],
    repo: 'https://github.com/wtfear/NexusAudit',
    services: ['Digital visibility'],
  },
  {
    slug: 'nexus-voice',
    name: 'NexusVoice',
    purpose: 'A starting point for an AI that talks with callers.',
    languages: ['Python'],
    tools: ['LiveKit'],
    repo: 'https://github.com/wtfear/NexusVoice',
    services: ['AI agents'],
  },
];

function toolToProject(t: OpenTool): WorkProject {
  return {
    slug: t.slug,
    name: t.name,
    ownership: 'open',
    headline: t.purpose,
    purpose: t.purpose,
    metaDescription: `${t.name}, an open-source tool WTFearB sets up for you: ${t.purpose}`,
    whatIf: '',
    problem: t.purpose,
    problemPoints: [],
    solution: t.purpose,
    built: [],
    engineering: [],
    result: [],
    languages: t.languages,
    tools: t.tools,
    links: { repo: t.repo },
    services: t.services,
    images: [],
    placeholders: [],
  };
}

/** Projects with a full story page: Business in falcon's order, then Tech with the agents first. */
export const STORY_PROJECTS: readonly WorkProject[] = [
  CRM,
  FOODLEADS,
  BANGARU_VAKILI,
  INFRAGENIE,
  CAREER_GUIDE,
  FUNNEL,
  INSTAAUTO,
];

export const OPEN_SOURCE: readonly WorkProject[] = OPEN_TOOLS.map(toolToProject);

export const WORK_PROJECTS: readonly WorkProject[] = [...STORY_PROJECTS, ...OPEN_SOURCE];

/** What we built ourselves. Open-source tools are not counted. */
export const BUILT_COUNT = STORY_PROJECTS.length;

export function getWorkProject(slug: string): WorkProject | undefined {
  return STORY_PROJECTS.find((p) => p.slug === slug);
}

export { GROUP_LABEL } from './ownership';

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
