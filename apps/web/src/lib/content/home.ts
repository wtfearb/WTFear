/**
 * Homepage copy, kept out of components so wording changes don't touch layout.
 * Section order follows the story falcon approved on 2026-12-22 (design/PLAN-old-look-new-flow.md):
 * question → turn → problems → proof → capabilities → process → engagement → FAQ → invitation.
 * Nothing here is a client claim: proof lives in lib/content/work.ts.
 */
import type { IllusKey } from '../illus';
import { DISCUSS_REPLY_TIME, type DiscussDomainId } from './discuss';

export const HERO = {
  headline: 'Make \u2018What If\u2019 Work.',
  agenda: 'We help people and their businesses grow, even as technology moves this fast.',
  lede: 'Bring us the question that\u2019s holding you back, in your own words.',
  secondaryLabel: 'See our work',
  secondaryHref: '/work',
  /** The plain offer under the headline: what we do, for whom, where. */
  offer: 'Websites, automations and custom software for businesses in Hyderabad.',
  reply: `We usually reply within ${DISCUSS_REPLY_TIME}. Priced by scope, agreed on a 30-minute call.`,
} as const;

/**
 * The hero's "Questions we hear". Each answer says what WTFearB would build, in plain words,
 * and links to where that is explained. Only the restaurant answer points at delivered work.
 */
export const HERO_QUESTIONS: readonly {
  readonly who: string;
  readonly question: string;
  readonly answer: string;
  readonly href: string;
  readonly linkLabel: string;
  readonly highlight?: boolean;
}[] = [
  {
    who: 'A clinic owner',
    question: 'What if customers could find us on Google',
    answer:
      'A fast website and a Google listing kept up to date, so people nearby find you, trust you and book.',
    href: '/services#grow-visibility',
    linkLabel: 'How we do it',
  },
  {
    who: 'A restaurant',
    question: 'What if we took orders without paying commission',
    answer:
      'Done for a family restaurant in Nalgonda: its own ordering site, WhatsApp updates and kitchen printing, with no aggregator in between.',
    href: '/work/bangaru-vakili',
    linkLabel: 'Read the story',
    highlight: true,
  },
  {
    who: 'A startup founder',
    question: 'What if I could test my idea before hiring a full team',
    answer:
      'A clickable prototype or a first version real people can use, scoped and priced before any work starts.',
    href: '/services#products',
    linkLabel: 'How we do it',
  },
  {
    who: 'A shop with a busy team',
    question: 'What if my team stopped copying data between tools',
    answer:
      'An automation that moves the data between your tools by itself, so your team stops typing the same thing twice.',
    href: '/services#automate',
    linkLabel: 'How we do it',
  },
  {
    who: 'A salon owner',
    question: 'What if bookings and reminders ran on their own',
    answer:
      'Online booking with WhatsApp reminders and follow-ups, so fewer people forget and more of them come back.',
    href: '/services/ai-automation',
    linkLabel: 'How we do it',
  },
  {
    who: 'An owner with a live website',
    question: 'What if someone looked after my website after launch',
    answer:
      'Fixes, updates and small improvements on a plan agreed with you, so the site keeps working as your business changes.',
    href: '/services/technical-support-and-maintenance',
    linkLabel: 'How we do it',
  },
];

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

/**
 * The founder line under the promise. It stays hidden until falcon supplies at
 * least the name (CLAUDE.md section 8); no placeholder text is shown.
 */
export const FOUNDER: {
  readonly name?: string;
  readonly role: string;
  readonly line?: string;
  readonly photo?: string;
} = {
  role: 'founder of WTFearB',
};

export interface ProblemTile {
  readonly title: string;
  readonly kind: string;
  readonly frustration: string;
  readonly solution: string;
  readonly href: string;
  readonly illus: IllusKey;
}

export const PROBLEMS = {
  heading: 'From frustrating problems to structured solutions.',
  intro:
    'Six problems owners bring us, in their own words. Find yours: the next section shows one of them, solved and running.',
  tiles: [
    {
      title: 'Digital visibility',
      kind: 'Websites, Google, AI search',
      frustration: 'People search for what we do and find our competitors.',
      solution:
        'A fast site, a Google listing kept up to date, and pages that answer what customers ask, written so Google and AI assistants can understand them.',
      href: '/services#grow-visibility',
      illus: 'search',
    },
    {
      title: 'Easier workflow',
      kind: 'Automation',
      frustration: 'We do the same five steps by hand, every single order.',
      solution:
        'The repeated steps run by themselves: confirmations, reminders, follow-ups and updates between your tools.',
      href: '/services#automate',
      illus: 'workflow',
    },
    {
      title: 'Internal tools',
      kind: 'Management systems',
      frustration: 'Orders, stock and billing live in three notebooks and a spreadsheet.',
      solution:
        'One system built around how you work, so the counter, the kitchen and the office see the same thing.',
      href: '/services#build',
      illus: 'tool',
    },
    {
      title: 'Custom SaaS MVPs',
      kind: 'Products to sell',
      frustration: 'I have a product idea, but no tech team to build it.',
      solution:
        'The first version people can sign up for and pay for, built so it can grow when they do.',
      href: '/services#products',
      illus: 'saas',
    },
    {
      title: 'Prototypes',
      kind: 'Test before you invest',
      frustration: 'I want to show investors or customers before I spend on the full thing.',
      solution:
        'A clickable prototype you can put in front of real people, so you learn what works before the big spend.',
      href: '/services#build',
      illus: 'prototype',
    },
    {
      title: 'Projects for individuals',
      kind: 'Personal builds',
      frustration: 'It\u2019s just me, and I need something built that no app does.',
      solution:
        'A tool, site or automation made for one person\u2019s need. Small projects get the same care as big ones.',
      href: '/services#build',
      illus: 'person',
    },
  ] satisfies readonly ProblemTile[],
} as const;

export const PROOF = {
  heading: 'Work That Speaks Through Execution.',
  intro:
    'Client work first, then products we built and run ourselves, each labelled. After the proof, the full range of what we can build.',
  thread:
    'A restaurant asked us: what if we took orders without paying commission? Here\u2019s how it turned out.',
} as const;

export interface Capability {
  readonly label: string;
  readonly title: string;
  readonly what: string;
  readonly forWho: string;
  readonly example: string;
  readonly tags: readonly string[];
  readonly domain: DiscussDomainId;
  readonly href: string;
  readonly illus: IllusKey;
}

/** REQUIREMENTS 6.1 item 4: the six capabilities in buyer wording. */
export const CAPABILITIES = {
  heading: 'Six ways we can help.',
  headingAccent: 'One practical mindset.',
  subline:
    'Your vision, our execution, with one practical mindset. You\u2019ve seen one of these running; here is the whole range, in plain words.',
  scope: [
    {
      title: 'Built to last',
      detail: 'Made to keep working as your business grows.',
      illus: 'layers',
    },
    {
      title: 'Yours to keep',
      detail: 'Your code, your data and your accounts belong to you.',
      illus: 'owned',
    },
    {
      title: 'Looked after',
      detail: 'We stay after launch to fix, update and improve it.',
      illus: 'maintain',
    },
  ] satisfies readonly { title: string; detail: string; illus: IllusKey }[],
  items: [
    {
      label: 'AI agents and automation',
      title: 'AI that answers and acts for you',
      what: 'Assistants that reply to customers, sort enquiries and handle documents, with a person kept in charge.',
      forWho: 'Businesses drowning in the same questions and paperwork.',
      example: 'A WhatsApp assistant that answers menu and timing questions at 2 a.m.',
      tags: ['Chat assistants', 'Document handling', 'Lead replies'],
      domain: 'ai-agents',
      href: '/services/ai-agents',
      illus: 'ai',
    },
    {
      label: 'Custom software',
      title: 'Software built around how you work',
      what: 'Websites and web apps made for your business, connected to the tools your team already uses.',
      forWho: 'Owners whose work doesn\u2019t fit an off-the-shelf app.',
      example: 'A restaurant\u2019s own ordering site with kitchen printing.',
      tags: ['Websites', 'Web apps', 'Online ordering'],
      domain: 'internal-tool',
      href: '/services/website-development',
      illus: 'code',
    },
    {
      label: 'SaaS and B2B products',
      title: 'Products other businesses pay for',
      what: 'Customer portals and subscription products, from a first version to one you can grow and sell.',
      forWho: 'Founders with an idea and businesses turning a process into a product.',
      example: 'A booking tool one salon uses, then sells to others.',
      tags: ['MVPs', 'Client portals', 'White-label'],
      domain: 'saas',
      href: '/services/mvp-development',
      illus: 'layers',
    },
    {
      label: 'Backend and data',
      title: 'Systems that keep everything in step',
      what: 'The parts customers never see: orders, payments, records and reports that stay correct and safe.',
      forWho: 'Businesses whose data is scattered or keeps going out of date.',
      example: 'Online payments and GST invoices that match every order.',
      tags: ['Payments', 'Records', 'Reports'],
      domain: 'app',
      href: '/services/management-systems',
      illus: 'api',
    },
    {
      label: 'Workflow automation',
      title: 'Fewer manual steps, fewer mistakes',
      what: 'Booking, reminders, follow-ups and review requests that go out on time without anyone remembering.',
      forWho: 'Teams losing hours to copy-paste and reminders.',
      example: 'A clinic whose patients get a reminder the evening before.',
      tags: ['Online booking', 'WhatsApp updates', 'Google reviews'],
      domain: 'ai-automation',
      href: '/services/ai-automation',
      illus: 'cog',
    },
    {
      label: 'Advice and planning',
      title: 'A clear plan before you spend',
      what: 'We look at the problem, the options and the trade-offs, and give you a plan in plain words.',
      forWho: 'Anyone unsure what to build first, or stuck with a system someone else built.',
      example: 'Deciding between a website, an app and a simple automation.',
      tags: ['Second opinion', 'Rescue projects', 'Planning'],
      domain: 'other',
      href: '/services/technical-support-and-maintenance',
      illus: 'plan',
    },
  ] satisfies readonly Capability[],
} as const;

/** REQUIREMENTS 6.1 item 6: "From questions to solutions", with the new Maintain stage. */
export const PROCESS = {
  heading: 'From questions to solutions.',
  intro:
    'This is how your what if becomes the next one on this page. We connect and understand your problem, research and plan around your interests, deliver faster, and maintain it.',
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
      'We\u2019re based in and serve Hyderabad, and we work with businesses elsewhere too, such as a restaurant in Nalgonda.',
  },
];

export const FINAL_CALL = {
  heading: 'Have a complex problem worth solving?',
  body: 'Tell us your what if in a sentence. We\u2019ll tell you honestly what it takes, what it costs and whether we\u2019re the right people for it.',
  steps: [
    'Tell us your what if, on WhatsApp, by email or in the form.',
    'A 30-minute call about your business and what\u2019s slowing it down.',
    'A plan and a price, agreed before any work starts.',
  ],
} as const;
