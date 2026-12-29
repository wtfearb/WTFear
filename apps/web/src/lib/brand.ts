/**
 * One set of brand facts, used by the Organization schema, FAQ schema,
 * llms.txt and llms-full.txt so every surface says the same thing.
 *
 * Only facts that are already on the site or confirmed by the founder belong here.
 * Company legal name, founder, founding year, address and prices are left out
 * until they are confirmed (see docs/IMPLEMENTATION_PLAN.md, questionnaire B and C).
 */
import {
  LINKEDIN_URL,
  SITE_URL,
  STUDIO_EMAIL,
  SUPPORT_EMAIL,
  WHATSAPP_NUMBER_DISPLAY,
  X_URL,
} from '@/lib/site-config';

export const BRAND_NAME = 'WTFearB';
export const BRAND_FULL_NAME = 'What The Fear Brains';
export const BRAND_TAGLINE = 'Make your what if work.';

/** City only: the street address is not public. */
export const BRAND_LOCATION = 'Based in Hyderabad, working with businesses everywhere';

/** Home and the footer speak to every business, wherever it is (falcon, 2026-12-29). */
export const BRAND_REACH = 'Working with businesses worldwide';

export const BRAND_MEANING =
  'WTFearB stands for "What The Fear Brains". "What if" is the question that stops people from starting and scaling; WTFearB works with clients to push the limits and make their what if work.';

export const BRAND_SUMMARY =
  'WTFearB (What The Fear Brains) is a business development partner that helps businesses grow by solving their problems with technology, from digital services to workflow automation that keeps them running smoothly. It builds AI agents, AI automation, MVPs and prototypes, websites, web apps and management systems, and offers technical support and maintenance after launch.';

export const BRAND_ALTERNATE_NAMES: readonly string[] = [BRAND_FULL_NAME];

export const BRAND_SAME_AS: readonly string[] = [
  'https://github.com/wtfearb',
  'https://github.com/wtfear',
  LINKEDIN_URL,
  X_URL,
  'https://dev.to/wtfearb',
];

export const BRAND_SERVICES: readonly string[] = [
  'AI agents and chatbots',
  'AI automation and workflow integrations',
  'MVP, prototype and SaaS development',
  'Website and web app development',
  'Management systems, CRMs and internal tools',
  'White-label development for agencies',
  'Search, AI and digital visibility',
  'Technical support and maintenance',
];

export const BRAND_CONTACT = {
  website: SITE_URL,
  email: STUDIO_EMAIL,
  supportEmail: SUPPORT_EMAIL,
  whatsapp: WHATSAPP_NUMBER_DISPLAY,
  contactPage: `${SITE_URL}/contact`,
} as const;

/** Shown with the questions on /services. */
export const BRAND_NAME_FAQ = {
  question: 'What does WTFearB stand for?',
  answer: BRAND_MEANING,
} as const;
