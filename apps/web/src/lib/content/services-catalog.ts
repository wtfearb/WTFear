/**
 * The services hub "Look into your what if" (docs/REQUIREMENTS.md section 6.2).
 * Each service maps to a popup domain so its button pre-selects it.
 * `page` links to a dedicated service page where one exists (lib/content/service-pages.ts).
 */
import type { DiscussDomainId } from './discuss';

export interface CatalogService {
  readonly name: string;
  readonly problem: string;
  readonly whatYouGet: string;
  readonly firstStep: string;
  readonly domain: DiscussDomainId;
  readonly page?: string;
}

export interface ServiceGroup {
  readonly id: string;
  readonly name: string;
  readonly summary: string;
  readonly services: readonly CatalogService[];
}

export const SERVICE_GROUPS: readonly ServiceGroup[] = [
  {
    id: 'build',
    name: 'Build',
    summary:
      'Websites, apps and systems, from a first prototype to software your business runs on.',
    services: [
      {
        name: 'Websites',
        problem: 'Your site looks dated, loads slowly or does not bring in enquiries.',
        whatYouGet:
          'A fast, clear business website that explains what you do and makes it easy to contact you.',
        firstStep: 'Share your current site (if any) and three sites you like.',
        domain: 'website',
        page: '/services/website-development',
      },
      {
        name: 'Web and mobile apps',
        problem:
          'Customers or staff need to do something on their phone that today takes a call or a form.',
        whatYouGet:
          'An app that works on phones and desktops, with accounts, payments and notifications where needed.',
        firstStep: 'Describe the one thing users must be able to do.',
        domain: 'app',
      },
      {
        name: 'MVPs',
        problem: 'You have a product idea and need a first version real users can try.',
        whatYouGet:
          'A focused first version with the core feature, sign-up and payments, ready to grow.',
        firstStep: 'Agree the smallest version that proves the idea.',
        domain: 'mvp',
        page: '/services/mvp-development',
      },
      {
        name: 'Prototypes',
        problem: 'You need to show how something would work before anyone commits money.',
        whatYouGet:
          'A clickable prototype people can try, so the decision is made on something real.',
        firstStep: 'Walk us through the idea in a short call.',
        domain: 'mvp',
      },
      {
        name: 'Management systems, CRMs and internal tools',
        problem:
          'The business runs on spreadsheets, paper or tools that do not talk to each other.',
        whatYouGet:
          'A system shaped around your work: orders, stock, staff, billing and reports in one place.',
        firstStep: 'We map how work moves through your business today.',
        domain: 'internal-tool',
        page: '/services/management-systems',
      },
    ],
  },
  {
    id: 'automate',
    name: 'Automate',
    summary:
      'Hand repetitive work to systems that run on their own, with people approving what matters.',
    services: [
      {
        name: 'AI automation',
        problem: 'Your team copies data, chases follow-ups and builds the same reports by hand.',
        whatYouGet:
          'Automations that move data between your tools, process documents and send follow-ups on time.',
        firstStep: 'List the three tasks your team repeats most.',
        domain: 'ai-automation',
        page: '/services/ai-automation',
      },
      {
        name: 'WhatsApp automation',
        problem: 'Someone types the same order updates, reminders and replies on WhatsApp all day.',
        whatYouGet:
          'Updates and replies sent through WhatsApp\u2019s official Business API, with a person stepping in when needed.',
        firstStep: 'List the messages your team sends most often.',
        domain: 'ai-automation',
        page: '/services/whatsapp-automation',
      },
      {
        name: 'AI agents and chatbots',
        problem: 'Leads and questions arrive at all hours and wait until someone is free.',
        whatYouGet:
          'Assistants on your website or WhatsApp that answer, sort and hand over to a person when needed.',
        firstStep: 'Pick the questions you answer most often.',
        domain: 'ai-agents',
        page: '/services/ai-agents',
      },
      {
        name: 'Workflow integrations',
        problem: 'Your CRM, payments, messaging and sheets each hold part of the picture.',
        whatYouGet: 'Your tools connected so one action updates everything it should.',
        firstStep: 'Name the tools you use and where data gets stuck.',
        domain: 'ai-automation',
      },
    ],
  },
  {
    id: 'products',
    name: 'Products',
    summary: 'Development you can sell under your own brand, and our own products set up for you.',
    services: [
      {
        name: 'White-label development for agencies',
        problem:
          'Your agency sells websites, apps or automation, but you have no developers or your team is full.',
        whatYouGet: 'Work built by us and delivered to your clients under your brand.',
        firstStep: 'Tell us what you sell and how you want to deliver it.',
        domain: 'saas',
        page: '/services/white-label-development',
      },
      {
        name: 'Our custom SaaS products',
        problem:
          'A common need, like Instagram automation, that you want solved without a monthly tool fee.',
        whatYouGet: 'A private copy of a WTFearB product, set up per client on your own accounts.',
        firstStep: 'See our products on the Work page, then tell us which fits.',
        domain: 'saas',
      },
    ],
  },
  {
    id: 'grow-visibility',
    name: 'Grow visibility',
    summary: 'Be found on Google, in AI answers and wherever your buyers look.',
    services: [
      {
        name: 'Digital visibility',
        problem: 'People who need you cannot find you, or find old and conflicting information.',
        whatYouGet:
          'One consistent picture of your business across your site, maps and directories.',
        firstStep: 'We check what people and search tools see today.',
        domain: 'visibility',
        page: '/services/seo-and-ai-visibility',
      },
      {
        name: 'Search engine visibility (SEO)',
        problem: 'Your site does not show up for the searches your buyers make.',
        whatYouGet:
          'Pages that answer real buyer questions, a sound technical setup and a plan to grow.',
        firstStep: 'A review of your site and the searches worth winning.',
        domain: 'visibility',
        page: '/services/seo-and-ai-visibility',
      },
      {
        name: 'AI search visibility (GEO)',
        problem: 'ChatGPT, Gemini and Google AI answers recommend others, not you.',
        whatYouGet: 'Clear facts and pages that AI tools can read, quote and recommend.',
        firstStep: 'We check which AI answers mention you today.',
        domain: 'visibility',
        page: '/services/seo-and-ai-visibility',
      },
      {
        name: 'Media visibility',
        problem: 'Your work is good but nobody outside your circle hears about it.',
        whatYouGet: 'A plan for listings, reviews, articles and profiles that point back to you.',
        firstStep: 'Share where you are listed today.',
        domain: 'visibility',
      },
    ],
  },
  {
    id: 'support',
    name: 'Support',
    summary: 'Keep what you have running, safe and improving after launch.',
    services: [
      {
        name: 'Technical support',
        problem: 'Something is broken or slow and nobody on your side knows how to fix it.',
        whatYouGet: 'A team that finds the cause, fixes it and explains what happened.',
        firstStep: 'Describe what is going wrong and since when.',
        domain: 'support',
        page: '/services/technical-support-and-maintenance',
      },
      {
        name: 'Maintenance and improvements',
        problem:
          'Your site or app works today but nobody looks after updates, security or new needs.',
        whatYouGet:
          'Regular updates, monitoring and small improvements, so it keeps up with your business.',
        firstStep: 'Tell us what you have and what it runs on.',
        domain: 'support',
        page: '/services/technical-support-and-maintenance',
      },
    ],
  },
];

// REQUIREMENTS Q3: "other important categories" are for falcon to name.
