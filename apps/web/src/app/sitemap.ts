import { COMPARISON_LIST, PLAYBOOKS_LIST } from '@/lib/content/aeo-catalog';
import { SERVICE_PAGES } from '@/lib/content/service-pages';
import { STORY_PROJECTS } from '@/lib/content/work';
import { SITE_URL } from '@/lib/site-config';
import { BLUEPRINT_CATALOG } from '@/lib/state/blueprints-machine';
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  // Every page changed in the live redesign. Move this date on after a change to all pages; pages
  // with their own `updated` date use that when it is later.
  const rebuilt = '2026-12-29';
  const latest = (updated: string) =>
    new Date(`${updated > rebuilt ? updated : rebuilt}T00:00:00.000Z`);
  const lastModified = latest(rebuilt);

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified, changeFrequency: 'weekly', priority: 1.0 },
    {
      url: `${baseUrl}/services`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/process`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blueprints`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    { url: `${baseUrl}/work`, lastModified, changeFrequency: 'weekly', priority: 0.95 },
    {
      url: `${baseUrl}/about`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/compare`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/insights`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    { url: `${baseUrl}/terms`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    {
      url: `${baseUrl}/cookies`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const servicePageRoutes: MetadataRoute.Sitemap = SERVICE_PAGES.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: latest(s.updated),
    changeFrequency: 'monthly',
    priority: 0.95,
  }));

  const comparisonRoutes: MetadataRoute.Sitemap = COMPARISON_LIST.map((item) => ({
    url: `${baseUrl}/compare/${item.slug}`,
    lastModified: latest(item.updated),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const playbookRoutes: MetadataRoute.Sitemap = PLAYBOOKS_LIST.map((pb) => ({
    url: `${baseUrl}/insights/${pb.slug}`,
    lastModified: latest(pb.updated),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const blueprintRoutes: MetadataRoute.Sitemap = BLUEPRINT_CATALOG.map((bp) => ({
    url: `${baseUrl}/blueprints/${bp.id}`,
    lastModified: latest(bp.updated),
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  const projectRoutes: MetadataRoute.Sitemap = STORY_PROJECTS.map((p) => ({
    url: `${baseUrl}/work/${p.slug}`,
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
