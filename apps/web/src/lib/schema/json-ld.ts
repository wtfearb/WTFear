/**
 * @file Linked @graph Schema.org JSON-LD Generator for www.wtfearb.tech
 * @version 3.1.0
 */

import {
  BRAND_ALTERNATE_NAMES,
  BRAND_FULL_NAME,
  BRAND_NAME,
  BRAND_NAME_FAQ,
  BRAND_SAME_AS,
  BRAND_SERVICES,
  BRAND_SUMMARY,
  BRAND_TAGLINE,
} from '@/lib/brand';
import { SERVICE_PAGES, type ServicePage } from '@/lib/content/service-pages';
import { SITE_URL, STUDIO_EMAIL, SUPPORT_EMAIL, WHATSAPP_NUMBER_E164 } from '@/lib/site-config';

export interface ContactPointJsonLd {
  readonly '@type': 'ContactPoint';
  readonly email?: string;
  readonly telephone?: string;
  readonly contactType: string;
}

export interface OrganizationJsonLd {
  readonly '@type': 'Organization';
  readonly '@id': string;
  readonly name: string;
  readonly alternateName: readonly string[];
  readonly url: string;
  readonly email?: string;
  readonly telephone?: string;
  readonly logo: string;
  readonly slogan?: string;
  readonly description: string;
  readonly sameAs: readonly string[];
  readonly knowsAbout?: readonly string[];
  readonly areaServed: readonly string[];
  readonly contactPoint: ContactPointJsonLd | readonly ContactPointJsonLd[];
}

/**
 * The one Organization node for the whole site. Only facts that are on the site or
 * confirmed by the founder. Legal name, founder, founding date, address and prices are
 * added once they are confirmed (docs/IMPLEMENTATION_PLAN.md questionnaire B and C).
 */
export function organizationNode(): Record<string, unknown> {
  const baseUrl = SITE_URL;
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${baseUrl}/#organization`,
    name: BRAND_NAME,
    alternateName: BRAND_ALTERNATE_NAMES,
    url: baseUrl,
    logo: `${baseUrl}/WTFB-light-512x512.png`,
    image: `${baseUrl}/WTFB-light-512x512.png`,
    slogan: BRAND_TAGLINE,
    description: BRAND_SUMMARY,
    sameAs: BRAND_SAME_AS,
    knowsAbout: BRAND_SERVICES,
    areaServed: ['India', 'Worldwide'],
    email: STUDIO_EMAIL,
    telephone: WHATSAPP_NUMBER_E164,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        email: STUDIO_EMAIL,
        telephone: WHATSAPP_NUMBER_E164,
        contactType: 'sales',
        availableLanguage: ['English'],
      },
      {
        '@type': 'ContactPoint',
        email: SUPPORT_EMAIL,
        telephone: WHATSAPP_NUMBER_E164,
        contactType: 'customer support',
        availableLanguage: ['English'],
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${BRAND_NAME} services`,
      itemListElement: SERVICE_PAGES.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@id': `${baseUrl}/services/${s.slug}#service` },
      })),
    },
  };
}

export function serviceNode(page: ServicePage): Record<string, unknown> {
  const baseUrl = SITE_URL;
  return {
    '@type': 'Service',
    '@id': `${baseUrl}/services/${page.slug}#service`,
    name: page.name,
    serviceType: page.serviceType,
    url: `${baseUrl}/services/${page.slug}`,
    description: page.lead,
    provider: { '@id': `${baseUrl}/#organization` },
    areaServed: ['India', 'Worldwide'],
  };
}

/** Linked graph for one service page: WebPage, Breadcrumb, Service and FAQPage. */
export function generateServicePageJsonLd(page: ServicePage): Record<string, unknown> {
  const baseUrl = SITE_URL;
  const url = `${baseUrl}/services/${page.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.title,
        description: page.metaDescription,
        isPartOf: { '@id': `${baseUrl}/#website` },
        about: { '@id': `${url}#service` },
        dateModified: page.updated,
        publisher: { '@id': `${baseUrl}/#organization` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${baseUrl}/services` },
          { '@type': 'ListItem', position: 3, name: page.h1, item: url },
        ],
      },
      serviceNode(page),
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: page.faq.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };
}

export function generateRootJsonLd(): Record<string, unknown> {
  const baseUrl = SITE_URL;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode(),
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        url: baseUrl,
        name: BRAND_NAME,
        alternateName: BRAND_FULL_NAME,
        publisher: {
          '@id': `${baseUrl}/#organization`,
        },
      },
      ...SERVICE_PAGES.map((s) => serviceNode(s)),
    ],
  };
}

export function generateBlueprintJsonLd(params: {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly stack: readonly string[];
}): Record<string, unknown> {
  const baseUrl = SITE_URL;
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${baseUrl}/blueprints/${params.id}#article`,
    headline: params.title,
    description: params.summary,
    url: `${baseUrl}/blueprints/${params.id}`,
    author: {
      '@id': `${baseUrl}/#organization`,
    },
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
    keywords: params.stack.join(', '),
  };
}

export function generateBlueprintsCatalogJsonLd(): Record<string, unknown> {
  const baseUrl = SITE_URL;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${baseUrl}/blueprints#webpage`,
        url: `${baseUrl}/blueprints`,
        name: 'Engineering Blueprints | WTFearB',
        description:
          'Production-tested system blueprints for governed AI agents, multi-tenant B2B portals, and event-driven backends—documented with clear boundaries, failure modes, and evaluation gates.',
        isPartOf: {
          '@id': `${baseUrl}/#website`,
        },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${baseUrl}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Engineering Blueprints',
              item: `${baseUrl}/blueprints`,
            },
          ],
        },
      },
    ],
  };
}

export function generateServicesJsonLd(): Record<string, unknown> {
  const baseUrl = SITE_URL;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${baseUrl}/services#webpage`,
        url: `${baseUrl}/services`,
        name: 'Disciplines We Own & Deliver | WTFearB',
        description:
          'Software, AI and systems engineering shaped around real business problems. Disciplines: Governed AI, Custom Software, SaaS Portals, Distributed Systems, Workflow Automation, and Technical Strategy.',
        isPartOf: {
          '@id': `${baseUrl}/#website`,
        },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${baseUrl}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Services',
              item: `${baseUrl}/services`,
            },
          ],
        },
      },
      {
        '@type': 'ItemList',
        '@id': `${baseUrl}/services#disciplines`,
        name: 'Engineering Disciplines We Own & Deliver',
        itemListElement: [
          {
            '@type': 'Service',
            position: 1,
            name: 'Governed AI Engineering & RAG Systems',
            url: `${baseUrl}/services#ai-engineering`,
            description:
              'AI agents, retrieval and knowledge workflows designed around useful business tasks, evidence and appropriate human oversight.',
          },
          {
            '@type': 'Service',
            position: 2,
            name: 'Custom Software & Systems Engineering',
            url: `${baseUrl}/services#custom-software`,
            description:
              'Purpose-built applications and internal systems shaped around the way teams actually work.',
          },
          {
            '@type': 'Service',
            position: 3,
            name: 'SaaS & Enterprise B2B Portals',
            url: `${baseUrl}/services#saas-b2b`,
            description:
              'Customer-facing products and portals with thoughtful access boundaries and maintainable foundations.',
          },
          {
            '@type': 'Service',
            position: 4,
            name: 'Backend & Distributed Event Pipelines',
            url: `${baseUrl}/services#backend-distributed`,
            description:
              'Backend services, event flows and integrations that keep connected applications working together.',
          },
          {
            '@type': 'Service',
            position: 5,
            name: 'Workflow Automation & System Integrations',
            url: `${baseUrl}/services#workflow-automation`,
            description:
              'Connect repetitive processes and reduce manual handoffs across the tools a business already uses.',
          },
          {
            '@type': 'Service',
            position: 6,
            name: 'Architecture & Technical Consulting',
            url: `${baseUrl}/services#architecture-consulting`,
            description: 'Make informed technical decisions before committing to a build.',
          },
        ],
      },
    ],
  };
}

export function generateAboutJsonLd(): Record<string, unknown> {
  const baseUrl = SITE_URL;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${baseUrl}/about#webpage`,
        url: `${baseUrl}/about`,
        name: 'About WTFearB — Studio Monograph & Operating Architecture',
        description:
          'WTFearB is a principal-led Product and AI Engineering Studio built for teams solving complex operational and technical problems—without agency bloat or fragile AI wrappers.',
        isPartOf: {
          '@id': `${baseUrl}/#website`,
        },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: baseUrl,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'About',
              item: `${baseUrl}/about`,
            },
          ],
        },
        about: {
          '@id': `${baseUrl}/#organization`,
        },
      },
      organizationNode(),
    ],
  };
}

export function generateFaqJsonLd(
  items: readonly { readonly question: string; readonly answer: string }[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: BRAND_NAME_FAQ.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: BRAND_NAME_FAQ.answer,
        },
      },
      ...items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    ],
  };
}

export interface TechArticleJsonLdInput {
  readonly headline: string;
  readonly description: string;
  readonly path: string;
  readonly datePublished?: string;
  readonly dateModified?: string;
  readonly proficiencyLevel?: string;
  readonly keywords?: readonly string[];
}

export function generateTechArticleJsonLd(input: TechArticleJsonLdInput): Record<string, unknown> {
  const baseUrl = SITE_URL;
  const normalizedPath = input.path.startsWith('/') ? input.path : `/${input.path}`;
  const articleUrl = `${baseUrl}${normalizedPath}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${articleUrl}#article`,
    headline: input.headline,
    description: input.description,
    url: articleUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    image: `${baseUrl}/WTFB-light-512x512.png`,
    datePublished: input.datePublished ?? '2026-03-01',
    dateModified: input.dateModified ?? '2026-03-20',
    proficiencyLevel: input.proficiencyLevel ?? 'Expert',
    ...(input.keywords && input.keywords.length > 0 ? { keywords: input.keywords.join(', ') } : {}),
    author: {
      '@type': 'Organization',
      '@id': `${baseUrl}/#organization`,
      name: 'WTFearB Principal Engineering Desk',
      url: baseUrl,
    },
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
  };
}
