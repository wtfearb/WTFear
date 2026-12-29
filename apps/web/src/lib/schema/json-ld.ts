/**
 * @file Linked @graph Schema.org JSON-LD Generator for www.wtfearb.com
 * @version 3.1.0
 */

import {
  BRAND_ALTERNATE_NAMES,
  BRAND_FULL_NAME,
  BRAND_NAME,
  BRAND_SAME_AS,
  BRAND_SERVICES,
  BRAND_SUMMARY,
  BRAND_TAGLINE,
} from '@/lib/brand';
import { FOUNDERS } from '@/lib/content/home';
import { SERVICE_PAGES, type ServicePage } from '@/lib/content/service-pages';
import { SERVICE_GROUPS } from '@/lib/content/services-catalog';
import { shareImage } from '@/lib/og/og-registry';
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
  readonly areaServed: readonly (string | Record<string, unknown>)[];
  readonly contactPoint: ContactPointJsonLd | readonly ContactPointJsonLd[];
}

/**
 * The one Organization node for the whole site. Only facts that are on the site or
 * confirmed by the founders. Legal name, founding date, street address and prices are
 * added once they are confirmed (docs/IMPLEMENTATION_PLAN.md questionnaire B and C).
 */
const AREA_SERVED = [
  { '@type': 'City', name: 'Hyderabad', containedInPlace: { '@type': 'State', name: 'Telangana' } },
  { '@type': 'State', name: 'Telangana' },
  { '@type': 'Country', name: 'India' },
  { '@type': 'Place', name: 'Worldwide' },
];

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
    founder: FOUNDERS.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.role })),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    },
    areaServed: AREA_SERVED,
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
    areaServed: AREA_SERVED,
  };
}

/**
 * WebPage node for Home. primaryImageOfPage points search engines at the share card,
 * so they stop picking a product photo as the result thumbnail.
 */
export function generateHomePageJsonLd(): Record<string, unknown> {
  const baseUrl = SITE_URL;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${baseUrl}/#webpage`,
    url: `${baseUrl}/`,
    isPartOf: { '@id': `${baseUrl}/#website` },
    publisher: { '@id': `${baseUrl}/#organization` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: `${baseUrl}${shareImage('home')}`,
      width: 1200,
      height: 630,
    },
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
  readonly published: string;
  readonly updated: string;
}): Record<string, unknown> {
  const baseUrl = SITE_URL;
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${baseUrl}/blueprints/${params.id}#article`,
    headline: params.title,
    description: params.summary,
    url: `${baseUrl}/blueprints/${params.id}`,
    image: `${baseUrl}${shareImage(params.id)}`,
    datePublished: params.published,
    dateModified: params.updated,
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
          'Reference designs from WTFearB for AI agents, multi-tenant business portals and event-driven backends, with boundaries, failure modes and test targets written down. Own work, not client projects.',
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
  const services = SERVICE_GROUPS.flatMap((g) => g.services.map((svc) => ({ group: g, svc })));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${baseUrl}/services#webpage`,
        url: `${baseUrl}/services`,
        name: 'Services: look into your what if | WTFearB',
        description:
          'Websites, apps, MVPs, prototypes, management systems, AI automation, AI agents, white-label and SaaS products, search and AI visibility, and technical support and maintenance.',
        isPartOf: {
          '@id': `${baseUrl}/#website`,
        },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Services', item: `${baseUrl}/services` },
          ],
        },
      },
      {
        '@type': 'ItemList',
        '@id': `${baseUrl}/services#list`,
        name: 'WTFearB services',
        itemListElement: services.map(({ group, svc }, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'Service',
            name: svc.name,
            url: svc.page ? `${baseUrl}${svc.page}` : `${baseUrl}/services#${group.id}`,
            description: svc.whatYouGet,
            provider: { '@id': `${baseUrl}/#organization` },
          },
        })),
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
        name: 'About WTFearB (What The Fear Brains)',
        description: BRAND_SUMMARY,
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

/** Pass only questions the page shows: Google asks for the two to match. */
export function generateFaqJsonLd(
  items: readonly { readonly question: string; readonly answer: string }[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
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
  /** Section the article sits in, as its visible breadcrumb shows it. */
  readonly section?: { readonly name: string; readonly path: string };
  /** Label of the article in its visible breadcrumb. */
  readonly breadcrumbName?: string;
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
      ...(input.section
        ? {
            breadcrumb: {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: input.section.name,
                  item: `${baseUrl}${input.section.path}`,
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: input.breadcrumbName ?? input.headline,
                  item: articleUrl,
                },
              ],
            },
          }
        : {}),
    },
    image: `${baseUrl}/WTFB-light-512x512.png`,
    datePublished: input.datePublished ?? '2026-03-01',
    dateModified: input.dateModified ?? '2026-03-20',
    proficiencyLevel: input.proficiencyLevel ?? 'Expert',
    ...(input.keywords && input.keywords.length > 0 ? { keywords: input.keywords.join(', ') } : {}),
    author: {
      '@type': 'Organization',
      '@id': `${baseUrl}/#organization`,
      name: 'WTFearB',
      url: baseUrl,
    },
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
  };
}
