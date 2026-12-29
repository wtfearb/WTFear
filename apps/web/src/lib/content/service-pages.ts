/**
 * One focused page per main service, written to answer the buyer's question
 * in the first two sentences (docs/REQUIREMENTS.md 8.2).
 *
 * Rules for this file:
 * - Only facts already on the site or confirmed by the founder.
 * - No client names, numbers, testimonials, prices or timelines until they are confirmed.
 * - Our own products are always labelled as our own products, never as client work.
 */

import { SUPPORT_EMAIL } from '@/lib/site-config';
import { demoLink } from './demos';
import type { DiscussDomainId } from './discuss';

export interface ServiceFaq {
  readonly question: string;
  readonly answer: string;
}

export interface OwnProductExample {
  readonly name: string;
  readonly what: string;
  /** Left out while the demo is off the site (lib/content/demos.ts). */
  readonly demoUrl?: string;
  readonly projectPath: string;
}

/** Real client work that shows this service. Approved clients only (CLAUDE.md section 6). */
export interface ClientExample {
  readonly name: string;
  readonly what: string;
  /** The story page on this site. */
  readonly href: string;
}

export interface ServicePage {
  /** Date the page copy last changed (YYYY-MM-DD). Change only with a real edit. */
  readonly updated: string;
  readonly slug: string;
  /** Short name used in lists, schema and llms.txt. */
  readonly name: string;
  /** Meta title, under ~60 characters with the " | WTFearB" suffix. */
  readonly title: string;
  readonly metaDescription: string;
  readonly h1: string;
  /** First two sentences: what it is, who it is for, the first step. */
  readonly lead: string;
  readonly serviceType: string;
  /** The popup domain this page's "Discuss your what if" button pre-selects. */
  readonly domain: DiscussDomainId;
  readonly goodFitHeading: string;
  readonly goodFit: readonly string[];
  readonly whatYouGet: readonly string[];
  readonly clientExample?: ClientExample;
  readonly ownProducts: readonly OwnProductExample[];
  readonly faq: readonly ServiceFaq[];
}

/** How every project runs. Taken from the delivery cadence already stated on the site. */
export const HOW_WE_WORK: readonly { readonly step: string; readonly detail: string }[] = [
  {
    step: 'Discover',
    detail:
      'A free 30-minute call about your what if: the problem, the people it affects and what has to be true for it to work.',
  },
  {
    step: 'Plan',
    detail:
      'We map how it should work, then agree the scope, the price and how each part will be accepted. Nothing is built before that.',
  },
  {
    step: 'Build',
    detail: 'A live link every week, so you can open the work, try it and tell us what to change.',
  },
  {
    step: 'Launch',
    detail:
      'It goes live, your team learns it, and you get the code, the documents and the accounts.',
  },
  {
    step: 'Maintain',
    detail: 'We stay on to keep it running, fix what breaks and improve what works.',
  },
];

const COST_FAQ: ServiceFaq = {
  question: 'How much does it cost?',
  answer:
    'WTFearB prices each project after the first call, once the scope is clear. The work is split into milestones that we agree with you before anything is built, so you know what each stage covers before you commit to it.',
};

const TIMELINE_FAQ: ServiceFaq = {
  question: 'How long does it take?',
  answer:
    'It depends on the scope, so WTFearB agrees the timeline and milestones with you after the first call instead of quoting a number up front.',
};

const OWNERSHIP_FAQ: ServiceFaq = {
  question: 'Who owns the code?',
  answer:
    'You do. The code, the data and the accounts are yours, and the agreement says so before work starts. You also get the documentation and notes on how to run it.',
};

const START_FAQ: ServiceFaq = {
  question: 'How do we start?',
  answer:
    'Start with a 30-minute call with WTFearB. We look at the problem, the limits you are working within and a practical way to build it, before any commercial commitment.',
};

export const SERVICE_PAGES: readonly ServicePage[] = [
  {
    updated: '2026-12-29',
    slug: 'ai-agents',
    name: 'AI agent development',
    title: 'AI Agent and Chatbot Development in India',
    metaDescription:
      'WTFearB builds AI agents and AI chatbots for websites and WhatsApp that answer from your own data and hand over to a person when unsure. Based in Hyderabad.',
    h1: 'AI agent development',
    lead: 'WTFearB builds AI agents that take on one clear business task, such as answering customer questions from your own documents or drafting support replies for a person to approve. We work with founders, CTOs and growing businesses, and the first step is a 30-minute call about the task you want the agent to handle.',
    serviceType: 'AI agent development',
    domain: 'ai-agents',
    goodFitHeading: 'Tasks our own products handle',
    goodFit: [
      'Customer support on WhatsApp and chat, with the agent drafting the first reply and a person taking over when needed.',
      'Answering questions from contracts, policies and other long documents, with the source page shown.',
      'Sorting and routing incoming requests so they reach the right person.',
    ],
    whatYouGet: [
      'An agent designed around one task you choose, not a general chatbot.',
      'Answers grounded in your own documents and data, found with combined meaning-based and keyword search.',
      'Checks on every answer before it reaches a customer: a fixed answer format, confidence thresholds and grounding rules.',
      'A clear hand-off to a person when the agent is not sure.',
      'The source code, architecture documentation and run notes at handover.',
    ],
    ownProducts: [
      {
        name: 'CastorChat',
        what: 'A WhatsApp customer support desk that drafts first replies and lets a person take over.',
        demoUrl: demoLink('https://castor-chat.vercel.app/'),
        projectPath: '/work#castor-chat',
      },
      {
        name: 'VegaDocs',
        what: 'Answers questions from legal and compliance documents and cites the source page.',
        demoUrl: demoLink('https://vegadocs.vercel.app/'),
        projectPath: '/work#vega-docs',
      },
    ],
    faq: [
      {
        question: 'What is the difference between a chatbot and an AI agent?',
        answer:
          'A chatbot answers questions. An AI agent can also take steps, such as looking something up in your systems, updating a record or routing a request, within limits you set.',
      },
      {
        question: 'Will an AI agent make things up?',
        answer:
          'Language models can, so we do not let the agent answer on its own word. It looks up your own data first, each answer is checked against a fixed format and confidence and grounding thresholds, and the question goes to a person when the answer is not well supported.',
      },
      {
        question: 'Can you add an AI chatbot to our website?',
        answer:
          'Yes. We build chat assistants for websites and WhatsApp that answer from your own pages and documents, say when they are not sure, and pass the conversation to a person when needed.',
      },
      COST_FAQ,
      TIMELINE_FAQ,
      OWNERSHIP_FAQ,
      START_FAQ,
    ],
  },
  {
    updated: '2026-12-29',
    slug: 'ai-automation',
    name: 'AI automation',
    title: 'AI Automation Services in Hyderabad',
    metaDescription:
      'WTFearB automates repetitive business work, from WhatsApp order updates to CRM and document steps, and adds AI where a step needs reading or writing.',
    h1: 'AI automation for business',
    lead: 'WTFearB automates the repetitive steps between the tools your business already uses, such as your CRM, documents and calendar, and adds AI where a step needs reading, sorting or writing. It suits teams that lose time to copy-and-paste work and manual hand-offs, and the first step is a 30-minute call where you walk us through the process.',
    serviceType: 'Business process automation',
    domain: 'ai-automation',
    goodFitHeading: 'Work that is worth automating',
    goodFit: [
      'Moving the same information between your CRM, documents and calendar by hand.',
      'Reading, sorting and routing incoming requests, emails or messages.',
      'Putting together the same report every week from several tools.',
    ],
    whatYouGet: [
      'A map of how the process runs today, so we automate the steps that cost the most time.',
      'Automation connected to the tools you already use, so your team does not have to switch software.',
      'AI only in the steps that need it, such as reading a document, sorting a request or drafting a reply.',
      'Approval points where a person signs off before anything important goes out.',
      'Failed steps that are kept and retried instead of lost.',
    ],
    ownProducts: [
      {
        name: 'CastorChat',
        what: 'Takes in WhatsApp messages, drafts replies and keeps the customer record in step.',
        demoUrl: demoLink('https://castor-chat.vercel.app/'),
        projectPath: '/work#castor-chat',
      },
      {
        name: 'NexusAudit',
        what: 'Checks public websites for security headers, speed and SEO gaps and writes up the fixes.',
        demoUrl: demoLink('https://nexusaudit.vercel.app/'),
        projectPath: '/work#nexus-audit',
      },
    ],
    faq: [
      {
        question: 'Do we have to replace the tools we use now?',
        answer:
          'No. We connect the tools you already use wherever they allow it, and only suggest a change when a tool cannot be connected.',
      },
      {
        question: 'Which processes are worth automating first?',
        answer:
          'The ones that happen often, follow the same steps each time and take someone away from more valuable work. On the first call we help you pick the one that gives the clearest return.',
      },
      {
        question: 'Can you automate WhatsApp messages for my business?',
        answer:
          'Yes, through WhatsApp\u2019s official Business API. For example, the ordering system we built for Bangaru Vakili Family Restaurant sends customers WhatsApp updates as their order moves from the kitchen to their door.',
      },
      {
        question: 'Can you automate Instagram comments and DMs?',
        answer:
          'Yes. Our own product, INSTAAUTO, sends a link by DM to everyone who comments a keyword under a reel. It runs on Instagram\u2019s official API with no third-party automation tool, and we set up a private copy for each business.',
      },
      COST_FAQ,
      TIMELINE_FAQ,
      OWNERSHIP_FAQ,
      START_FAQ,
    ],
  },
  {
    updated: '2026-12-29',
    slug: 'whatsapp-automation',
    name: 'WhatsApp automation',
    title: 'WhatsApp Automation for Business in Hyderabad',
    metaDescription:
      'WTFearB sets up WhatsApp automation for businesses in Hyderabad and beyond: order updates, reminders and replies through the official WhatsApp Business API.',
    h1: 'WhatsApp automation for business',
    lead: 'WTFearB sets up WhatsApp automation that sends order updates, reminders and replies for you, through WhatsApp\u2019s official Business API. It is for shops, restaurants, clinics and service businesses whose team types the same messages all day, and the first step is a 30-minute call about the messages you send most.',
    serviceType: 'WhatsApp business automation',
    domain: 'ai-automation',
    goodFitHeading: 'Messages worth automating',
    goodFit: [
      'Order updates: received, being prepared, on the way, delivered.',
      'Appointment and payment reminders, so fewer people forget.',
      'First replies to common questions, such as timings, prices and location.',
      'New enquiries passed to the right person with the details already collected.',
    ],
    whatYouGet: [
      'Setup on WhatsApp\u2019s official Business API, on accounts your business owns.',
      'Message templates written with you and submitted to WhatsApp for approval.',
      'A connection to your ordering system, CRM or calendar, so a message goes out when something really happens.',
      'A clear hand-over to a person when a customer needs one.',
      'Support after launch, including changes to your messages.',
    ],
    clientExample: {
      name: 'Bangaru Vakili Family Restaurant, Nalgonda',
      what: 'We built the restaurant\u2019s own ordering system. Customers get WhatsApp updates on every order automatically, from the kitchen to their door.',
      href: '/work/bangaru-vakili',
    },
    ownProducts: [
      {
        name: 'CastorChat',
        what: 'A WhatsApp customer support desk that drafts first replies and lets a person take over.',
        demoUrl: demoLink('https://castor-chat.vercel.app/'),
        projectPath: '/work#castor-chat',
      },
    ],
    faq: [
      {
        question: 'How much does WhatsApp automation cost for a business?',
        answer:
          'There are two parts. Our work is priced on a call once we know which messages you need and what they connect to. Meta, which owns WhatsApp, also charges for messages sent through the Business API, and the rate depends on the type of message and the country. We go through both with you before you decide.',
      },
      {
        question: 'Can we message anyone on WhatsApp?',
        answer:
          'No. WhatsApp\u2019s rules say people must have given you their number and agreed to hear from you. We build that permission step into your order or enquiry form, and we do not send bulk messages to bought lists.',
      },
      {
        question: 'Do our messages need approval from WhatsApp?',
        answer:
          'Messages your business sends first must use a template that WhatsApp has approved. Once a customer writes to you, you can reply freely for 24 hours after their last message.',
      },
      {
        question: 'Can we keep our current WhatsApp number?',
        answer:
          'Often, yes. It depends on how the number is used today, so we check it on the first call before anything is changed.',
      },
      {
        question: 'Do I need this, or is the free WhatsApp Business app enough?',
        answer:
          'If one person answers a few chats a day, the free app with its quick replies and away messages may be enough, and we will tell you so. Automation makes sense when messages depend on orders, bookings or payments in another system.',
      },
      TIMELINE_FAQ,
      START_FAQ,
    ],
  },
  {
    updated: '2026-12-29',
    slug: 'mvp-development',
    name: 'MVP and SaaS development',
    title: 'MVP and SaaS Development Company in Hyderabad',
    metaDescription:
      'WTFearB builds MVPs, prototypes and SaaS products for founders in Hyderabad and across India, from the data model to the screens, with support after launch.',
    h1: 'MVP, prototype and SaaS development',
    lead: 'WTFearB designs and builds MVPs, prototypes and full SaaS products, from the data model and sign-in to the screens your users see. It is for founders and teams who want a working product in front of real users, and the first step is a 30-minute call about what the first version has to do.',
    serviceType: 'Software product development',
    domain: 'mvp',
    goodFitHeading: 'What we build',
    goodFit: [
      'A clickable prototype to test an idea before building it.',
      'An MVP that real users can sign up for and use.',
      'A full SaaS product or B2B portal, including products sold under your own brand (white-label).',
      'Management systems and internal tools for your own team.',
    ],
    whatYouGet: [
      'The data model, sign-in and role-based access worked out before the screens.',
      'Responsive screens that work on phones and desktops.',
      'Connections to the services your product depends on, such as payments or messaging.',
      'Automated end-to-end tests on the main user journeys.',
      'Repository access from day one, working demos along the way, and support after launch.',
    ],
    ownProducts: [
      {
        name: 'PolarisERP',
        what: 'An ERP and CRM for finance and operations teams, with invoice matching and cash-flow views.',
        demoUrl: demoLink('https://polaris-erp-wheat.vercel.app/'),
        projectPath: '/work#polaris-erp',
      },
      {
        name: 'AltairCommerce',
        what: 'A multi-vendor marketplace with catalog filters, checkout and vendor commission splits.',
        demoUrl: demoLink('https://altair-commerce.vercel.app/'),
        projectPath: '/work#altair-commerce',
      },
    ],
    faq: [
      {
        question: 'What is the difference between a prototype and an MVP?',
        answer:
          'A prototype shows how the product will look and work so you can test the idea. An MVP is a first working version that real users can sign up for and use, with only the features the first version needs.',
      },
      {
        question: 'Can you build a white-label product?',
        answer:
          'Yes. We build products that you can sell under your own brand, and we plan the branding, accounts and access rules for that from the start.',
      },
      COST_FAQ,
      TIMELINE_FAQ,
      OWNERSHIP_FAQ,
      START_FAQ,
    ],
  },
  {
    updated: '2026-12-29',
    slug: 'website-development',
    name: 'Website and web app development',
    title: 'Website Development Company in Hyderabad',
    metaDescription:
      'WTFearB builds fast websites, web apps and online ordering sites for small businesses in Hyderabad and across India, built to be found on Google and AI tools.',
    h1: 'Website and web app development',
    lead: 'WTFearB builds fast business websites and web apps with search engine and AI visibility set up from the start. It is for businesses that want a site people can find on Google and in AI answers and that makes it easy to get in touch, and the first step is a 30-minute call about who the site needs to reach.',
    serviceType: 'Website development',
    domain: 'website',
    goodFitHeading: 'What we build',
    goodFit: [
      'Business websites that explain what you do and bring in enquiries.',
      'Web apps with accounts, dashboards and the data behind them.',
      'Redesigns of sites that look dated, load slowly or are hard to find.',
    ],
    whatYouGet: [
      'A site built for phones first, then desktops.',
      'Search and AI visibility set up from the start: page titles, structured data, a sitemap and an llms.txt file.',
      'A clear way to get in touch on every page, such as a form, WhatsApp or a booking link.',
      'Visitor analytics, so you can see which pages bring people in.',
      'Maintenance and improvements after launch.',
    ],
    ownProducts: [
      {
        name: 'wtfearb.com',
        what: 'This site: designed, built and run by us, on Next.js and Vercel.',
        demoUrl: 'https://www.wtfearb.com/',
        projectPath: '/',
      },
    ],
    faq: [
      {
        question: 'Will my website show up in AI answers like ChatGPT and Google AI Overviews?',
        answer:
          'No one can promise that, because each AI tool chooses its own sources. We build the site so AI tools can read and describe it correctly: clear answers on each page, structured data, and AI crawlers allowed. Being listed on directories and review sites matters too, and we can help with that.',
      },
      {
        question: 'Can you redesign the website we already have?',
        answer:
          'Yes. We start from what your current site does well, keep the addresses that already bring in visitors or redirect them, and rebuild the rest.',
      },
      {
        question: 'How much does a website cost in India?',
        answer:
          'It depends on what the site has to do: how many pages, whether it takes orders or payments, and which languages it needs. We agree the price on a call once the scope is clear, so you pay for what you need.',
      },
      {
        question: 'Can you build an online ordering website for a restaurant?',
        answer:
          'Yes. For Bangaru Vakili Family Restaurant in Nalgonda we built order.bangaruvakili.in, where customers order directly in English or Telugu and pay online or on delivery, with separate screens for the counter, kitchen and riders.',
      },
      COST_FAQ,
      TIMELINE_FAQ,
      OWNERSHIP_FAQ,
      START_FAQ,
    ],
  },
  {
    updated: '2026-12-29',
    slug: 'management-systems',
    name: 'Management systems and CRMs',
    title: 'Custom CRM and Management Software Development',
    metaDescription:
      'WTFearB builds custom CRMs, management software and internal tools for businesses in India, so orders, customers, stock and billing live in one place.',
    h1: 'Management systems and CRMs',
    lead: 'WTFearB builds management systems, CRMs and internal tools shaped around how your business already works, so orders, customers, stock, staff and billing live in one place instead of in spreadsheets. It is for businesses that have outgrown spreadsheets, paper or tools that do not talk to each other, and the first step is a 30-minute call where we map how work moves through your business today.',
    serviceType: 'Custom business software development',
    domain: 'internal-tool',
    goodFitHeading: 'What we build',
    goodFit: [
      'CRMs that keep every customer, enquiry and follow-up in one place.',
      'Order, stock and billing systems, including counter and kitchen screens for restaurants.',
      'Internal tools and dashboards for your own team.',
      'Connections to the tools you already use, such as WhatsApp, payments and printers.',
    ],
    whatYouGet: [
      'A map of how work moves through your business, before we suggest what to build.',
      'Screens for each role, such as owner, counter staff or sales, with the right access for each.',
      'Your existing records brought over from spreadsheets where they can be.',
      'Training for your team and documentation at handover.',
      'Support and improvements after launch.',
    ],
    ownProducts: [
      {
        name: 'PolarisERP',
        what: 'An ERP and CRM for finance and operations teams, with invoice matching and cash-flow views.',
        demoUrl: demoLink('https://polaris-erp-wheat.vercel.app/'),
        projectPath: '/work#polaris-erp',
      },
      {
        name: 'AntaresERP',
        what: 'Point of sale and stock across several warehouses, including offline checkout.',
        demoUrl: demoLink('https://antares-erp.vercel.app/'),
        projectPath: '/work#antares-erp',
      },
    ],
    faq: [
      {
        question: 'Should I buy an off-the-shelf CRM or have one built?',
        answer:
          'If a ready-made tool fits how you work, it is often the simpler choice, and we will tell you so. A custom system makes sense when your process is what sets you apart, when you are paying for several tools that do not talk to each other, or when your team keeps working around the tool instead of with it.',
      },
      {
        question: 'Can it work with WhatsApp, payments or printers?',
        answer:
          'Yes. The ordering system we built for Bangaru Vakili Family Restaurant sends customers WhatsApp updates on their orders, takes online payments through Cashfree and prints kitchen tickets and bills on two printers at the counter.',
      },
      COST_FAQ,
      TIMELINE_FAQ,
      OWNERSHIP_FAQ,
      START_FAQ,
    ],
  },
  {
    updated: '2026-12-29',
    slug: 'seo-and-ai-visibility',
    name: 'Search and AI visibility',
    title: 'SEO Services in Hyderabad and AI Search Visibility',
    metaDescription:
      'WTFearB does local SEO, Google Business Profile setup and AI search visibility, so businesses get found on Google and described correctly in ChatGPT and Gemini.',
    h1: 'Search and AI visibility',
    lead: 'WTFearB helps businesses get found on Google and described correctly in AI answers such as ChatGPT, Gemini and Google AI Overviews, by fixing the site, the business facts and the listings those tools read. It is for businesses that people cannot find online, or that AI tools leave out or describe wrongly, and the first step is a 30-minute call where we look at what search and AI tools show about you today.',
    serviceType: 'Search engine optimization',
    domain: 'visibility',
    goodFitHeading: 'When this helps',
    goodFit: [
      'Your site does not show up for the searches your buyers make.',
      'AI answers recommend other businesses, or get your details wrong.',
      'Your name, address and services read differently on your site, on maps and in directories.',
    ],
    whatYouGet: [
      'A plain review of what Google and AI tools show about you today.',
      'Pages that each answer one question your buyers actually ask.',
      'The technical setup search and AI tools rely on: page titles, structured data, a sitemap, an llms.txt file and AI crawlers allowed.',
      'One consistent set of business facts across your site, your Google Business Profile and directories.',
      'A plan for reviews and listings that point back to you, since AI tools often quote directories and review sites.',
    ],
    ownProducts: [],
    faq: [
      {
        question: 'Can you guarantee a top Google ranking or a mention in ChatGPT?',
        answer:
          'No one honestly can. Google and each AI tool choose their own sources. What we can do is remove the reasons they skip you: missing or unclear pages, mixed-up business facts, a site they cannot read, and too few trusted listings and reviews.',
      },
      {
        question: 'What is AI search visibility?',
        answer:
          'It is how often, and how correctly, AI tools such as ChatGPT, Gemini and Google AI Overviews mention your business when someone asks them a question you can answer. It is sometimes called GEO, generative engine optimisation.',
      },
      {
        question: 'Do I need a new website?',
        answer:
          'Not always. Many fixes work on the site you already have: clearer pages, structured data and consistent business facts. If the site itself is holding you back, we will say so and explain why.',
      },
      {
        question: 'Can you set up our Google Business Profile?',
        answer:
          'Yes. We set up or fix the profile with your services, hours, photos and website, and help you ask customers for reviews. Google chooses how to confirm the business, and you complete that step with Google yourself.',
      },
      COST_FAQ,
      START_FAQ,
    ],
  },
  {
    updated: '2026-12-29',
    slug: 'technical-support-and-maintenance',
    name: 'Technical support and maintenance',
    title: 'Website Maintenance and Technical Support',
    metaDescription:
      'WTFearB keeps websites, apps and automations running after launch: fixes, updates, security and small improvements, whether we built them or someone else did.',
    h1: 'Technical support and maintenance',
    lead: 'WTFearB keeps websites, apps and automations running after launch: we fix what breaks, keep software and security up to date, and improve what you have as your business changes. It is for businesses with something already live, whether we built it or someone else did, and the first step is a 30-minute call about what you have and what it runs on.',
    serviceType: 'Software maintenance and support',
    domain: 'support',
    goodFitHeading: 'When this helps',
    goodFit: [
      'Something is broken or slow and nobody on your side knows why.',
      'The person or agency who built it has moved on.',
      'It works today, but nobody looks after updates, security or backups.',
      'You want small improvements without starting a new project.',
    ],
    whatYouGet: [
      'A look at what you have, how it is hosted and where the risks are, before we change anything.',
      'Fixes, each with a plain note of what went wrong and what we changed.',
      'Updates to software, packages and security settings.',
      'Small improvements agreed with you, one at a time.',
      `A support inbox, ${SUPPORT_EMAIL}, alongside WhatsApp.`,
    ],
    ownProducts: [],
    faq: [
      {
        question: 'Can you support a site or app that another team built?',
        answer:
          'Yes. We start by reviewing how it is built and hosted, so we understand it before we change anything, and we tell you plainly what we find.',
      },
      {
        question: 'How do I ask for help?',
        answer: `Write to ${SUPPORT_EMAIL}, or press \u201cDiscuss your what if\u201d on this page and leave your number. Tell us what is going wrong and since when.`,
      },
      COST_FAQ,
      START_FAQ,
    ],
  },
  {
    updated: '2026-12-29',
    slug: 'white-label-development',
    name: 'White-label development for agencies',
    title: 'White-Label Web Development Agency in India',
    metaDescription:
      'WTFearB is a white-label web and app development partner for agencies in India and overseas: websites, apps and AI automations delivered under your brand.',
    h1: 'White-label development for agencies',
    lead: 'WTFearB builds websites, apps and AI automations that agencies deliver to their own clients under the agency\u2019s brand. It is for design, marketing and digital agencies in India and overseas that need a development partner, and the first step is a 30-minute call about the work you sell and how you want to deliver it.',
    serviceType: 'White-label software development',
    domain: 'saas',
    goodFitHeading: 'When this helps',
    goodFit: [
      'You sell websites or apps but have no developers in-house.',
      'Your clients ask for AI automation or AI agents and you want to offer it.',
      'Your team is full and you need a partner for the extra work.',
    ],
    whatYouGet: [
      'Work delivered under your brand, with you as the face of the project.',
      'Websites, web and mobile apps, MVPs, management systems and AI automations.',
      'Milestones agreed with you before any work starts.',
      'Code and documentation handed over in the way you and your client agree.',
      'Support and maintenance after launch, under your brand if you want it.',
    ],
    ownProducts: [],
    faq: [
      {
        question: 'What does white-label development mean?',
        answer:
          'We build the work and you deliver it to your client under your own brand. Your client deals with you; we work behind the scenes as your development team.',
      },
      {
        question: 'How are the price and the partnership share set?',
        answer:
          'Each project is priced on its own scope. For an ongoing partnership, we agree the share on a call before any work starts.',
      },
      {
        question: 'Do you work with agencies outside India?',
        answer:
          'Yes. We are based in Hyderabad, India, and work with agencies and clients in India and overseas.',
      },
      START_FAQ,
    ],
  },
];

export const SERVICE_PAGES_BY_SLUG: Readonly<Record<string, ServicePage>> = Object.fromEntries(
  SERVICE_PAGES.map((s) => [s.slug, s])
);
