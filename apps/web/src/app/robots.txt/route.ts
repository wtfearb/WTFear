import { SITE_URL } from '@/lib/site-config';

// Plain robots.txt. Keep to standard directives: Lighthouse's robots.txt audit fails on
// unknown ones (such as a content-use signal line), and CI gates on that score.
const USER_AGENTS = [
  '*',
  'bingbot',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'ClaudeBot',
  'Claude-Web',
  'anthropic-ai',
  'Applebot-Extended',
  'Google-Extended',
  'cohere-ai',
  'Perplexity-User',
  'Claude-SearchBot',
  'Claude-User',
  'Applebot',
  'DuckAssistBot',
  'Amazonbot',
  'MistralAI-User',
];

const ALLOW = [
  '/',
  '/services',
  '/blueprints',
  '/work',
  '/about',
  '/contact',
  '/compare',
  '/insights',
  '/privacy',
  '/terms',
  '/cookies',
  '/llms.txt',
  '/llms-full.txt',
];

const DISALLOW = ['/admin', '/about/admin', '/api/admin', '/internal/'];

export const dynamic = 'force-static';

export function GET(): Response {
  const lines = [
    ...USER_AGENTS.map((agent) => `User-Agent: ${agent}`),
    ...ALLOW.map((path) => `Allow: ${path}`),
    ...DISALLOW.map((path) => `Disallow: ${path}`),
    '',
    `Host: ${SITE_URL}`,
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
