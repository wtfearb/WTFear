import { SITE_URL } from '@/lib/site-config';

// Written by hand rather than with Next's robots.ts, which can't emit Content-Signal.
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

// Search engines and AI answers may use the site; training is declined.
const CONTENT_SIGNAL = 'search=yes, ai-input=yes, ai-train=no';

export const dynamic = 'force-static';

export function GET(): Response {
  const lines = [
    ...USER_AGENTS.map((agent) => `User-Agent: ${agent}`),
    `Content-Signal: ${CONTENT_SIGNAL}`,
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
