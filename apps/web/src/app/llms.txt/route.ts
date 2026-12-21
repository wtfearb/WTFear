import { BRAND_MEANING, BRAND_NAME, BRAND_SUMMARY, BRAND_TAGLINE } from '@/lib/brand';
import { COMPARISON_LIST, PLAYBOOKS_LIST } from '@/lib/content/aeo-catalog';
import { SERVICE_PAGES } from '@/lib/content/service-pages';
import { SEED_PORTFOLIO_PROJECTS } from '@/lib/seed-data';
import {
  LINKEDIN_URL,
  SITE_URL,
  STUDIO_EMAIL,
  SUPPORT_EMAIL,
  WHATSAPP_NUMBER_DISPLAY,
  X_URL,
} from '@/lib/site-config';

export async function GET(): Promise<Response> {
  const comparisonLines = COMPARISON_LIST.map(
    (c) => `- [${c.title}](${SITE_URL}/compare/${c.slug}): ${c.summary}`
  ).join('\n');

  const playbookLines = PLAYBOOKS_LIST.map(
    (pb) => `- [${pb.title}](${SITE_URL}/playbooks/${pb.slug}): ${pb.summary}`
  ).join('\n');

  const servicePageLines = SERVICE_PAGES.map(
    (s) => `- [${s.h1}](${SITE_URL}/services/${s.slug}): ${s.lead}`
  ).join('\n');

  const ownProductLines = SEED_PORTFOLIO_PROJECTS.map(
    (p) =>
      `- [${p.title.split(' — ')[0]}](${SITE_URL}/projects/${p.slug}): ${p.category}. Link: ${p.liveUrl}`
  ).join('\n');

  const content = `# ${BRAND_NAME}

> ${BRAND_SUMMARY}

${BRAND_MEANING}

Tagline: "${BRAND_TAGLINE}" Based in India (Hyderabad) and working with clients in India and worldwide.

## Services

${servicePageLines}
- [All services](${SITE_URL}/services): The full list of what WTFearB builds and supports.

## How a project runs

1. Understand: a 15-minute call about the problem and what has to be true for it to work.
2. Design: map the flow and the system, and agree milestones and acceptance criteria before building.
3. Build: repository access from the start, working demos along the way and automated checks on the code.
4. Launch and maintain: deploy, hand over the code with documentation and run notes, then technical support and improvements.

Pricing and timelines are agreed per project after the first call.

## Our own products

These are products WTFearB built and runs itself. They are not client projects and have no client results attached.

${ownProductLines}

## Guides and comparisons

${comparisonLines}
${playbookLines}

## Contact

- Website: ${SITE_URL}
- Contact page: ${SITE_URL}/contact
- New projects: ${STUDIO_EMAIL}
- Support: ${SUPPORT_EMAIL}
- WhatsApp: ${WHATSAPP_NUMBER_DISPLAY}
- LinkedIn: ${LINKEDIN_URL}
- X: ${X_URL}
- GitHub: https://github.com/wtfearb

## Optional

- [Full reference (llms-full.txt)](${SITE_URL}/llms-full.txt): Services, own products, guides and engineering blueprints in one file.
- [Engineering blueprints](${SITE_URL}/blueprints): Architecture notes for the systems we build.
`;

  return new Response(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      'X-Robots-Tag': 'all',
    },
  });
}
