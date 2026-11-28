# WTFearB — Product & AI Engineering Studio

> **Make "What If" Work.**  
> Custom AI Workflow Automation, Governed Agentic Systems, Private RAG Pipelines, Enterprise ERPs, and B2B SaaS Platforms.

- **Live Website:** https://www.wtfearb.tech
- **Direct Engineering Inquiries:** hello@wtfearb.tech
- **Client Support & Assistance:** contactsupport@wtfearb.tech
- **GitHub:** https://github.com/wtfearb · https://github.com/wtfear

---

## Monorepo Architecture

```text
├── apps/
│   └── web/                # Next.js 15 (App Router) + React 19 + TypeScript 5.7 + Tailwind CSS v4
│                           # Drizzle ORM + Neon Serverless PostgreSQL + Vitest unit suite
├── packages/
│   └── contracts/          # Shared TypeScript domain contracts
├── services/
│   └── agent-runtime/      # Python FastAPI governed multi-agent verification runtime
├── turbo.json              # Turborepo task pipeline
└── package.json            # pnpm workspace root + security overrides
```

---

## Core Tech Stack (`apps/web`)

- **Framework:** Next.js 15 (App Router, React Server Components), React 19, TypeScript 5.7
- **Styling:** Tailwind CSS v4 (Swiss-Editorial Technical Monograph Design System)
- **Database:** Neon Serverless PostgreSQL (`@neondatabase/serverless`) + Drizzle ORM
- **Testing & Quality:** Vitest unit suite (`pnpm --filter web test`), Playwright E2E, Biome lint
- **Security:** Cryptographic nonce CSP (`middleware.ts`), HMAC-SHA256 admin sessions (`/about/admin`), IP rate limiting, allowlisted `/api/og` image synthesis, Resend -> SMTP dual email routing

---

## Local Development

### Prerequisites
- Node.js `>= 20`
- `pnpm` `9.x`
- Python `>= 3.12` (optional, for `services/agent-runtime`)

### Commands

```bash
# Install workspace dependencies
pnpm install

# Run web development server
pnpm --filter web dev

# Type-check, test, and build web app
pnpm --filter web typecheck
pnpm --filter web test
pnpm --filter web build

# Audit production & dev dependencies
pnpm audit --audit-level=high
```

---

## Environment Variables (`apps/web/.env.local`)

Copy from your provisioned secrets vault (never commit `.env*` files):

```env
DATABASE_URL=postgresql://...
ADMIN_PASSWORD=...
ADMIN_SESSION_SECRET=...
RESEND_API_KEY=...
SMTP_HOST=...
SMTP_PORT=465
SMTP_USER=...
SMTP_PASS=...
IPINFO_TOKEN=...
```

---

## License & Ownership

Copyright © WTFearB. Client engagements ship with **100% client GitHub organization IP ownership from Commit #1**.
