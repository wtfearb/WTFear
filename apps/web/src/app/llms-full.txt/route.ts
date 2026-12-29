import {
  BRAND_FULL_NAME,
  BRAND_MEANING,
  BRAND_NAME,
  BRAND_SERVICES,
  BRAND_SUMMARY,
  BRAND_TAGLINE,
} from '@/lib/brand';
import { COMPARISON_LIST, PLAYBOOKS_LIST } from '@/lib/content/aeo-catalog';
import { HOW_WE_WORK, SERVICE_PAGES } from '@/lib/content/service-pages';
import { STORY_PROJECTS, WORK_PROJECTS } from '@/lib/content/work';
import {
  LINKEDIN_URL,
  SITE_URL,
  STUDIO_EMAIL,
  SUPPORT_EMAIL,
  WHATSAPP_NUMBER_DISPLAY,
  X_URL,
} from '@/lib/site-config';
import { BLUEPRINT_CATALOG } from '@/lib/state/blueprints-machine';

export async function GET(): Promise<Response> {
  const blueprintMarkdown = BLUEPRINT_CATALOG.map(
    (bp) => `### ${bp.title} (${SITE_URL}/blueprints/${bp.id})
- **Category:** ${bp.badge} | **Type:** ${bp.durationLabel}
- **Problem Solved:** ${bp.problemStatement}
- **Stack:** ${bp.stack.join(', ')}
- **Target check (design goal, not a client result):** ${bp.verificationGate}
- **Execution Steps:**
${bp.checklist.map((s) => `  ${s.stepIndex}. **${s.title}:** ${s.specification}`).join('\n')}`
  ).join('\n\n');

  // The same plain words the Work page uses.
  const portfolioMarkdown = WORK_PROJECTS.filter((p) => !STORY_PROJECTS.includes(p))
    .map(
      (p) => `### ${p.name} (${SITE_URL}/work)
- **Type:** Our own product${p.status ? ` (${p.status})` : ''}. Not a client project.
- **What it does:** ${p.purpose}
- **Languages:** ${p.languages.join(', ')}
- **Tools:** ${p.tools.join(', ')}
- **Code:** ${p.links.repo}${p.links.live ? `\n- **Live demo:** ${p.links.live}` : ''}`
    )
    .join('\n\n');

  const storiesMarkdown = STORY_PROJECTS.map(
    (p) => `### ${p.name} (${SITE_URL}/work/${p.slug})
- **Type:** ${p.ownership === 'client' ? 'Client work' : 'Our own product'}${p.status ? ` (${p.status})` : ''}
- **The what if:** ${p.whatIf}
- **What we built:** ${p.solution}
${p.built.map((b) => `  - ${b.title}: ${b.detail}`).join('\n')}
- **Result:**
${p.result.map((r) => `  - ${r}`).join('\n')}
- **Languages:** ${p.languages.join(', ')}
- **Tools:** ${p.tools.join(', ')}${p.links.live ? `\n- **Live:** ${p.links.live}` : ''}`
  ).join('\n\n');

  const comparisonsMarkdown = COMPARISON_LIST.map(
    (c) => `### ${c.title} (${SITE_URL}/compare/${c.slug})
- **Question:** ${c.questionHeading}
- **Answer:** ${c.answerFirst}
- **In short:** ${c.inShort}`
  ).join('\n\n');

  const playbooksMarkdown = PLAYBOOKS_LIST.map(
    (pb) => `### ${pb.title} (${SITE_URL}/insights/${pb.slug})
- **For:** ${pb.forWho}
- **Question:** ${pb.questionHeading}
- **Answer:** ${pb.answerFirst}
- **Stack:** ${pb.stack.join(', ')}`
  ).join('\n\n');

  const servicesMarkdown = SERVICE_PAGES.map(
    (s) => `### ${s.h1} (${SITE_URL}/services/${s.slug})

${s.lead}

**${s.goodFitHeading}:**
${s.goodFit.map((g) => `- ${g}`).join('\n')}

**What you get:**
${s.whatYouGet.map((w) => `- ${w}`).join('\n')}

**Questions and answers:**
${s.faq.map((f) => `- **${f.question}** ${f.answer}`).join('\n')}`
  ).join('\n\n');

  const fullText = `# ${BRAND_NAME}: full reference

> ${BRAND_SUMMARY}

This file collects the facts on ${SITE_URL} in one place for AI assistants and readers. The short version is at ${SITE_URL}/llms.txt.

## 1. Who we are

- **Name:** ${BRAND_NAME} (${BRAND_FULL_NAME})
- **What the name means:** ${BRAND_MEANING}
- **Tagline:** "${BRAND_TAGLINE}"
- **Where:** Based in India (Hyderabad), working with clients in India and worldwide.
- **Services:** ${BRAND_SERVICES.join('; ')}.
- **Contact:** ${STUDIO_EMAIL} for new projects, ${SUPPORT_EMAIL} for support, WhatsApp ${WHATSAPP_NUMBER_DISPLAY}, ${SITE_URL}/contact
- **About us:** ${SITE_URL}/about
- **Profiles:** LinkedIn ${LINKEDIN_URL}, X ${X_URL}, GitHub https://github.com/wtfearb and https://github.com/wtfear, Dev.to https://dev.to/wtfearb

## 2. Services

${servicesMarkdown}

## 3. How a project runs

${HOW_WE_WORK.map((s, i) => `${i + 1}. **${s.step}:** ${s.detail}`).join('\n')}

Each project is priced on its scope. Price, timeline and, for partnerships, the revenue share are agreed on a call before work starts. The client owns the code, the data and the accounts, and the agreement says so before work starts.

## 4. Work: client work and stories

${storiesMarkdown}

## 4b. Our other tech projects

These are products WTFearB built and runs itself to show how we work. They are not client projects and have no client results attached.

${portfolioMarkdown}

## 5. Comparisons

${comparisonsMarkdown}

## 6. Technical guides (advice for developers, not client results)

${playbooksMarkdown}

## 7. Engineering blueprints

Architecture notes for the kinds of systems we build.

${blueprintMarkdown}
`;

  return new Response(fullText, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      'X-Robots-Tag': 'all',
    },
  });
}
