import { COMPARISON_LIST, PLAYBOOKS_LIST } from '@/lib/content/aeo-catalog';
import { SERVICE_PAGES } from '@/lib/content/service-pages';
import { STORY_PROJECTS } from '@/lib/content/work';
import { SITE_URL } from '@/lib/site-config';
import { BLUEPRINT_CATALOG } from '@/lib/state/blueprints-machine';
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const lastModified = new Date('2026-11-28T00:00:00.000Z');
  const redesigned = new Date('2026-12-22T00:00:00.000Z');
  const rebuilt = new Date('2026-12-28T00:00:00.000Z');

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: rebuilt, changeFrequency: 'weekly', priority: 1.0 },
    {
      url: `${baseUrl}/services`,
      lastModified: redesigned,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/process`,
      lastModified: rebuilt,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blueprints`,
      lastModified: redesigned,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    { url: `${baseUrl}/work`, lastModified: redesigned, changeFrequency: 'weekly', priority: 0.95 },
    {
      url: `${baseUrl}/about`,
      lastModified: redesigned,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: redesigned,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/compare`,
      lastModified: redesigned,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/insights`,
      lastModified: redesigned,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: redesigned,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    { url: `${baseUrl}/terms`, lastModified: redesigned, changeFrequency: 'yearly', priority: 0.3 },
    {
      url: `${baseUrl}/cookies`,
      lastModified: redesigned,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const servicePageRoutes: MetadataRoute.Sitemap = SERVICE_PAGES.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date(`${s.updated}T00:00:00.000Z`),
    changeFrequency: 'monthly',
    priority: 0.95,
  }));

  const comparisonRoutes: MetadataRoute.Sitemap = COMPARISON_LIST.map((item) => ({
    url: `${baseUrl}/compare/${item.slug}`,
    lastModified: new Date(`${item.updated}T00:00:00.000Z`),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const playbookRoutes: MetadataRoute.Sitemap = PLAYBOOKS_LIST.map((pb) => ({
    url: `${baseUrl}/insights/${pb.slug}`,
    lastModified: new Date(`${pb.updated}T00:00:00.000Z`),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const blueprintRoutes: MetadataRoute.Sitemap = BLUEPRINT_CATALOG.map((bp) => ({
    url: `${baseUrl}/blueprints/${bp.id}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  const projectRoutes: MetadataRoute.Sitemap = STORY_PROJECTS.map((p) => ({
    url: `${baseUrl}/work/${p.slug}`,
    lastModified: redesigned,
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
