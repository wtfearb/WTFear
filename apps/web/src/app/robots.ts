import { SITE_URL } from '@/lib/site-config';
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: [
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
        ],
        allow: [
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
        ],
        disallow: ['/admin', '/about/admin', '/api/admin', '/internal/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
