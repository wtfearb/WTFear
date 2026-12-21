import { COMPARISON_LIST, PLAYBOOKS_LIST } from '@/lib/content/aeo-catalog';
import { SERVICE_PAGES } from '@/lib/content/service-pages';
import { SEED_PORTFOLIO_PROJECTS } from '@/lib/seed-data';
import { SITE_URL } from '@/lib/site-config';
import { BLUEPRINT_CATALOG } from '@/lib/state/blueprints-machine';
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const lastModified = new Date('2026-11-28T00:00:00.000Z');

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/services`, lastModified, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/blueprints`, lastModified, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/projects`, lastModified, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/about`, lastModified, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/contact`, lastModified, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/audit`, lastModified, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/compare`, lastModified, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/playbooks`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
  ];

  const servicePageRoutes: MetadataRoute.Sitemap = SERVICE_PAGES.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date('2026-12-21T00:00:00.000Z'),
    changeFrequency: 'monthly',
    priority: 0.95,
  }));

  const comparisonRoutes: MetadataRoute.Sitemap = COMPARISON_LIST.map((item) => ({
    url: `${baseUrl}/compare/${item.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const playbookRoutes: MetadataRoute.Sitemap = PLAYBOOKS_LIST.map((pb) => ({
    url: `${baseUrl}/playbooks/${pb.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const blueprintRoutes: MetadataRoute.Sitemap = BLUEPRINT_CATALOG.map((bp) => ({
    url: `${baseUrl}/blueprints/${bp.id}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  const projectRoutes: MetadataRoute.Sitemap = SEED_PORTFOLIO_PROJECTS.map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [
    ...coreRoutes,
    ...servicePageRoutes,
    ...comparisonRoutes,
    ...playbookRoutes,
    ...blueprintRoutes,
    ...projectRoutes,
  ];
}
