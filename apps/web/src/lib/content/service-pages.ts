/**
 * One focused page per main service, written to answer the buyer's question
 * in the first two sentences (docs/REQUIREMENTS.md 8.2).
 *
 * Rules for this file:
 * - Only facts already on the site or confirmed by the founder.
 * - No client names, numbers, testimonials, prices or timelines until they are confirmed.
 * - Our own products are always labelled as our own products, never as client work.
 */

export interface ServiceFaq {
  readonly question: string;
  readonly answer: string;
}

export interface OwnProductExample {
  readonly name: string;
  readonly what: string;
  readonly demoUrl: string;
  readonly projectPath: string;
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
  readonly goodFitHeading: string;
  readonly goodFit: readonly string[];
  readonly whatYouGet: readonly string[];
  readonly ownProducts: readonly OwnProductExample[];
  readonly faq: readonly ServiceFaq[];
}

/** How every project runs. Taken from the delivery cadence already stated on the site. */
export const HOW_WE_WORK: readonly { readonly step: string; readonly detail: string }[] = [
  {
    step: 'Understand',
    detail:
      'A 30-minute call about your what if: the problem, the people it affects and what has to be true for it to work.',
  },
  {
    step: 'Design',
    detail:
      'We map the flow and the system, then agree the milestones and how each one will be accepted before any build starts.',
  },
  {
    step: 'Build',
    detail:
      'You get access to the repository from the start, working demos as each part comes together, and automated checks on the code.',
  },
  {
    step: 'Launch and maintain',
    detail:
      'We deploy, hand over the code with documentation and run notes, and stay on for technical support and improvements.',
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
    'Every WTFearB project is set up for a clean handover: you get the source code, the architecture documentation and the run notes. The ownership terms are written into each project agreement.',
};

const START_FAQ: ServiceFaq = {
  question: 'How do we start?',
  answer:
    'Start with a 30-minute call with WTFearB. We look at the problem, the limits you are working within and a practical way to build it, before any commercial commitment.',
};

export const SERVICE_PAGES: readonly ServicePage[] = [
  {
    updated: '2026-12-21',
    slug: 'ai-agents',
    name: 'AI agent development',
    title: 'AI Agent Development Services',
    metaDescription:
      'WTFearB builds AI agents that handle one clear business task, grounded in your own data, with checks on every answer and a hand-off to a person when it is unsure.',
    h1: 'AI agent development',
    lead: 'WTFearB builds AI agents that take on one clear business task, such as answering customer questions from your own documents or drafting support replies for a person to approve. We work with founders, CTOs and growing businesses, and the first step is a 30-minute call about the task you want the agent to handle.',
    serviceType: 'AI agent development',
    goodFitHeading: 'Tasks we have built agents for',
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
        demoUrl: 'https://castor-chat.vercel.app/',
        projectPath: '/projects/castor-chat',
      },
      {
        name: 'VegaDocs',
        what: 'Answers questions from legal and compliance documents and cites the source page.',
        demoUrl: 'https://vegadocs.vercel.app/',
        projectPath: '/projects/vega-docs',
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
      COST_FAQ,
      TIMELINE_FAQ,
      OWNERSHIP_FAQ,
      START_FAQ,
    ],
  },
  {
    updated: '2026-12-21',
    slug: 'ai-automation',
    name: 'AI automation',
    title: 'AI Automation Services for Business',
    metaDescription:
      'WTFearB automates the repetitive steps between the tools your business already uses, like your CRM, documents and calendar, and adds AI where a step needs reading or writing.',
    h1: 'AI automation for business',
    lead: 'WTFearB automates the repetitive steps between the tools your business already uses, such as your CRM, documents and calendar, and adds AI where a step needs reading, sorting or writing. It suits teams that lose time to copy-and-paste work and manual hand-offs, and the first step is a 30-minute call where you walk us through the process.',
    serviceType: 'Business process automation',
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
        demoUrl: 'https://castor-chat.vercel.app/',
        projectPath: '/projects/castor-chat',
      },
      {
        name: 'NexusAudit',
        what: 'Checks public websites for security headers, speed and SEO gaps and writes up the fixes.',
        demoUrl: 'https://nexusaudit.vercel.app/',
        projectPath: '/projects/nexus-audit',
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
      COST_FAQ,
      TIMELINE_FAQ,
      OWNERSHIP_FAQ,
      START_FAQ,
    ],
  },
  {
    updated: '2026-12-21',
    slug: 'mvp-development',
    name: 'MVP and SaaS development',
    title: 'MVP, Prototype and SaaS Development',
    metaDescription:
      'WTFearB designs and builds MVPs, prototypes and full SaaS products, from the data model and sign-in to the screens your users see, with tests and support after launch.',
    h1: 'MVP, prototype and SaaS development',
    lead: 'WTFearB designs and builds MVPs, prototypes and full SaaS products, from the data model and sign-in to the screens your users see. It is for founders and teams who want a working product in front of real users, and the first step is a 30-minute call about what the first version has to do.',
    serviceType: 'Software product development',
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
        demoUrl: 'https://polaris-erp-wheat.vercel.app/',
        projectPath: '/projects/polaris-erp',
      },
      {
        name: 'AltairCommerce',
        what: 'A multi-vendor marketplace with catalog filters, checkout and vendor commission splits.',
        demoUrl: 'https://altair-commerce.vercel.app/',
        projectPath: '/projects/altair-commerce',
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
    updated: '2026-12-21',
    slug: 'website-development',
    name: 'Website and web app development',
    title: 'Website and Web App Development',
    metaDescription:
      'WTFearB builds fast business websites and web apps with search and AI visibility set up from the start, a clear way to get in touch, and maintenance after launch.',
    h1: 'Website and web app development',
    lead: 'WTFearB builds fast business websites and web apps with search engine and AI visibility set up from the start. It is for businesses that want a site people can find on Google and in AI answers and that makes it easy to get in touch, and the first step is a 30-minute call about who the site needs to reach.',
    serviceType: 'Website development',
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
        name: 'wtfearb.tech',
        what: 'This site. Google PageSpeed Insights scored it 100 for mobile performance on December 21, 2026.',
        demoUrl: 'https://www.wtfearb.tech/',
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
      COST_FAQ,
      TIMELINE_FAQ,
      OWNERSHIP_FAQ,
      START_FAQ,
    ],
  },
];

export const SERVICE_PAGES_BY_SLUG: Readonly<Record<string, ServicePage>> = Object.fromEntries(
  SERVICE_PAGES.map((s) => [s.slug, s])
);
