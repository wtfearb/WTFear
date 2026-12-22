import { BRAND_MEANING, BRAND_NAME, BRAND_SUMMARY, BRAND_TAGLINE } from '@/lib/brand';
import { COMPARISON_LIST, PLAYBOOKS_LIST } from '@/lib/content/aeo-catalog';
import { SERVICE_PAGES } from '@/lib/content/service-pages';
import { WORK_PROJECTS } from '@/lib/content/work';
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
    (c) => `- [${c.title}](${SITE_URL}/compare/${c.slug})`
  ).join('\n');

  const playbookLines = PLAYBOOKS_LIST.map(
    (pb) => `- [${pb.title}](${SITE_URL}/insights/${pb.slug})`
  ).join('\n');

  const servicePageLines = SERVICE_PAGES.map(
    (s) => `- [${s.h1}](${SITE_URL}/services/${s.slug}): ${s.lead}`
  ).join('\n');

  const storyUrl = (slug: string) => `${SITE_URL}/work/${slug}`;
  const clientLines = WORK_PROJECTS.filter((p) => p.ownership === 'client')
    .map(
      (p) =>
        `- [${p.name}](${storyUrl(p.slug)}): ${p.purpose} Result: ${p.outcome ?? 'see the story page'}`
    )
    .join('\n');

  const ownProductLines = WORK_PROJECTS.filter((p) => p.ownership === 'own')
    .map((p) => {
      const where = p.slug === 'instaauto' ? storyUrl(p.slug) : `${SITE_URL}/work`;
      const link = p.links.live ? ` Live demo: ${p.links.live}` : '';
      const status = p.status ? ` (${p.status})` : '';
      return `- [${p.name}](${where})${status}: ${p.purpose}${link}`;
    })
    .join('\n');

  const content = `# ${BRAND_NAME}

> ${BRAND_SUMMARY}

${BRAND_MEANING}

Tagline: "${BRAND_TAGLINE}" Based in India (Hyderabad) and working with clients in India and worldwide.

## Services

${servicePageLines}
- [All services](${SITE_URL}/services): The full list of what WTFearB builds and supports.

## How a project runs: from questions to solutions

1. Discover and diagnose: map the problem, the people involved and what success looks like.
2. Plan and scope: agree what will be built, in what order, the timeline and the cost.
3. Build and verify: regular demos, access to the work as it grows, testing before anything ships.
4. Launch and hand over: deploy, train the team, hand over code and documentation.
5. Maintain and improve: updates, fixes and improvements after launch.

Each project is priced on its scope. Price, timeline and, for partnerships, the revenue share are agreed on a call before work starts.

## Client work

${clientLines}

## Our own products

These are products WTFearB built and runs itself. They are labelled "Our product" on the site. INSTAAUTO is set up per client and runs for one client who is not named; the others have no client results attached.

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
