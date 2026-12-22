/**
 * Homepage copy, kept out of components so wording changes don't touch layout.
 * Section order and the quoted headings follow docs/REQUIREMENTS.md section 6.1.
 * Nothing here is a client claim: proof lives in lib/content/work.ts.
 */
import type { DiscussDomainId } from './discuss';

export const HERO = {
  headline: 'Make \u2018what\u00a0if\u2019 work.',
  agenda: 'An agenda to grow people and their business in this era of fast-growing technology.',
  secondaryLabel: 'Explore our engineering',
  secondaryHref: '/work',
} as const;

/** REQUIREMENTS 6.1 starter set (falcon to edit, plan item D1 default: keep). */
export const HERO_QUESTIONS: readonly string[] = [
  'What if customers could find us on Google?',
  'What if AI answered our leads at 2 a.m.?',
  'What if my team stopped copying data between tools?',
  'What if I could test my idea before hiring a full team?',
  'What if ChatGPT recommended my business?',
  'What if someone kept my app running after launch?',
];

export const TURN = {
  heading: 'What The Fear Brains.',
  paragraphs: [
    'Every business has a what if. What if we automated this? What if we built that? What if people could actually find us? Too often the question turns into a reason to wait.',
    'WTFearB exists to push past that fear. You bring the idea and the problem, we bring the brains, and together we push the limits until your what if works.',
    'We help businesses grow with digital services and workflow automation that keeps them running smoothly.',
  ],
} as const;

export interface ProblemTile {
  readonly title: string;
  readonly frustration: string;
  readonly solution: string;
  readonly href: string;
}

export const PROBLEMS = {
  heading: 'From frustrated problems to structured solutions.',
  intro: 'Most people who reach out are stuck on one of these. Find yours.',
  tiles: [
    {
      title: 'Digital visibility',
      frustration:
        '\u201cWe are good at what we do, but nobody finds us on Google or in ChatGPT.\u201d',
      solution:
        'A fast site, clear pages for the questions buyers ask, and listings that search and AI tools trust.',
      href: '/services#grow-visibility',
    },
    {
      title: 'Easier workflow',
      frustration:
        '\u201cMy team spends hours copying data between sheets, email and WhatsApp.\u201d',
      solution:
        'Automations and AI agents that move the data, send the follow-ups and leave the decisions to people.',
      href: '/services#automate',
    },
    {
      title: 'Internal tools',
      frustration:
        '\u201cWe run the business on spreadsheets that break when two people edit them.\u201d',
      solution:
        'A management system built around how you actually work: orders, stock, staff, billing.',
      href: '/services#build',
    },
    {
      title: 'Custom SaaS MVPs',
      frustration: '\u201cI have a product idea and no team to build the first version.\u201d',
      solution:
        'A focused first version with the core features, ready for real users and built to grow.',
      href: '/services#build',
    },
    {
      title: 'Prototypes',
      frustration:
        '\u201cI need to show investors or my boss how it would work before anyone commits.\u201d',
      solution:
        'A clickable prototype that people can try, so the decision is made on something real.',
      href: '/services#build',
    },
    {
      title: 'Personal required projects',
      frustration:
        '\u201cI am not a company. I just need a website or an app for something of my own.\u201d',
      solution:
        'The same care for individuals: personal sites, portfolios, booking pages and small apps.',
      href: '/services#build',
    },
  ] satisfies readonly ProblemTile[],
} as const;

export interface Capability {
  readonly name: string;
  readonly what: string;
  readonly forWho: string;
  readonly example: string;
  readonly firstStep: string;
  readonly domain: DiscussDomainId;
}

/** REQUIREMENTS 6.1 item 4: the six names kept (plan D2 default), buyer wording. */
export const CAPABILITIES = {
  heading: 'Six Engineering Capabilities. One Practical Mindset.',
  subline: 'Your vision, our execution, with one practical mindset.',
  items: [
    {
      name: 'AI engineering and agents',
      what: 'Assistants that answer, sort and act inside the tools you already use, with a person approving what matters.',
      forWho: 'Teams drowning in repeat questions, tickets or leads.',
      example:
        'A WhatsApp assistant that answers common questions and hands the rest to your staff.',
      firstStep: 'A short call to pick one task worth automating first.',
      domain: 'ai-agents',
    },
    {
      name: 'Custom software development',
      what: 'Software shaped around your business instead of forcing your business into a template.',
      forWho: 'Businesses that have outgrown spreadsheets and off-the-shelf apps.',
      example: 'An ordering system with counter, kitchen and rider screens for a restaurant.',
      firstStep: 'We map your workflow before suggesting what to build.',
      domain: 'internal-tool',
    },
    {
      name: 'SaaS and B2B applications',
      what: 'Products other businesses pay for: accounts, billing, dashboards and admin, built to scale.',
      forWho: 'Founders turning an idea or a service into a product.',
      example: 'A first version with sign-up, payments and the one feature customers pay for.',
      firstStep: 'Agree the smallest version that proves the idea.',
      domain: 'saas',
    },
    {
      name: 'Backend and data systems',
      what: 'The parts users never see: databases, APIs, payments and integrations that keep working under load.',
      forWho: 'Apps that are slow, fragile or hard to change.',
      example: 'Payments, printing and WhatsApp updates tied into one reliable order flow.',
      firstStep: 'A review of what you have and where it breaks.',
      domain: 'app',
    },
    {
      name: 'Workflow automation and integrations',
      what: 'Your tools talking to each other, so data moves on its own and nothing falls through the cracks.',
      forWho: 'Teams doing the same copy-paste work every day.',
      example: 'An Instagram comment that turns into a DM and a checkout link within seconds.',
      firstStep: 'List the three tasks your team repeats most.',
      domain: 'ai-automation',
    },
    {
      name: 'Technical consulting and architecture',
      what: 'A second opinion before you spend: what to build, what to buy and what to leave alone.',
      forWho: 'Owners and founders who want a plan before they commit money.',
      example:
        'A written plan that compares building, buying and waiting, with the trade-offs in plain words.',
      firstStep: 'One call to understand the decision in front of you.',
      domain: 'other',
    },
  ] satisfies readonly Capability[],
} as const;

/** REQUIREMENTS 6.1 item 5: replaces "our engineering principles". */
export const APPROACH = {
  heading: 'Our approach',
  intro: 'Four commitments, in the order you will feel them.',
  steps: [
    {
      title: 'We connect and understand your problem.',
      detail: 'We listen first: your business, your customers and where it hurts today.',
    },
    {
      title: 'We research and plan around your interests.',
      detail: 'Options, costs and trade-offs in plain words, so you decide with full information.',
    },
    {
      title: 'We deliver faster.',
      detail:
        'Small, working pieces early and often, so you see progress instead of waiting for a big reveal.',
    },
    {
      title: 'We maintain it.',
      detail: 'Launch is not the end. We keep it running, fix what breaks and improve what works.',
    },
  ],
} as const;

/** REQUIREMENTS 6.1 item 6: "From questions to solutions", with the new Maintain stage. */
export const PROCESS = {
  heading: 'From questions to solutions',
  intro:
    'One path from your first message to a system that keeps working. Nothing is built until you have agreed the scope.',
  stages: [
    {
      name: 'Discover and diagnose',
      gets: 'Clear scope',
      detail: 'We map the problem, the people involved and what success looks like.',
    },
    {
      name: 'Plan and scope',
      gets: 'A plan you agree to',
      detail: 'What we will build, in what order, how long it takes and what it costs.',
    },
    {
      name: 'Build and verify',
      gets: 'Visible progress',
      detail: 'Regular demos, access to the work as it grows, and testing before anything ships.',
    },
    {
      name: 'Launch and hand over',
      gets: 'Documented handover',
      detail: 'We deploy, train your team and hand over the code and the documentation.',
    },
    {
      name: 'Maintain and improve',
      gets: 'Ongoing support',
      detail: 'Updates, fixes and improvements after launch, so it keeps up with your business.',
    },
  ],
} as const;

/** REQUIREMENTS 6.1 item 9. falcon (Dec 22): priced per project by scope; partnership share agreed on a call. No figures. */
export const ENGAGEMENT = {
  heading: 'Engineering That Moves With Your Ambition.',
  intro: 'Start where it makes sense for you. No commitment until the scope is agreed.',
  options: [
    {
      name: 'Architecture review',
      bestFor: 'You have a system or an idea and want a second opinion before spending.',
      youGet: 'A written review with what to keep, fix or build next.',
    },
    {
      name: 'Focused sprint',
      bestFor: 'One clear problem: an automation, an integration or a fix.',
      youGet: 'A working result in a short, fixed block of time.',
    },
    {
      name: 'Fixed-scope MVP',
      bestFor: 'A new product or internal tool with a clear first version.',
      youGet: 'A launched first version, documented and handed over.',
    },
    {
      name: 'Ongoing support and maintenance',
      bestFor: 'Something already live that needs care, updates and improvements.',
      youGet: 'A team that keeps it running and keeps improving it.',
    },
  ],
  priceNote:
    'Every project is priced on its own scope. On a call we agree what we will build, the price and, for partnerships, the share, before any work starts.',
} as const;

export const HOME_FAQ: readonly { readonly question: string; readonly answer: string }[] = [
  {
    question: 'What does WTFearB do?',
    answer:
      'We help businesses grow with digital services and workflow automation that keeps them running smoothly. We build AI automations, AI agents, websites, web and mobile apps, MVPs, prototypes and management systems, and we keep them running after launch with technical support and maintenance.',
  },
  {
    question: 'Who do you work with?',
    answer:
      'Business owners, startup founders and individuals with a tech problem, most of whom are not engineers. We are based in Hyderabad, India.',
  },
  {
    question: 'I am not technical. Can I still work with you?',
    answer:
      'Yes. Most of our conversations start with a business problem, not a specification. We explain options in plain words and you decide.',
  },
  {
    question: 'How do we start?',
    answer:
      'Tap \u201cDiscuss your what if\u201d, pick what it is about and send it on WhatsApp or by email. You can also book a 30-minute call. There is no commitment until we have agreed the scope together.',
  },
  {
    question: 'Do you support the product after launch?',
    answer:
      'Yes. Maintenance and improvement is a stage of every project, and you can also bring us something already live that needs support.',
  },
  {
    question: 'Who owns the code and the data?',
    answer:
      'You get a documented handover. Ownership terms are written into each project agreement before work starts.',
  },
  {
    question: 'How much does a project cost?',
    answer:
      'Each project is priced on its scope. We talk through what you need and what we can build on a call, then agree the price and, for a partnership, the share before any work starts.',
  },
];

export const FINAL_CALL = {
  heading: 'Have a complex problem worth solving?',
} as const;
