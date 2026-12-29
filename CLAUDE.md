# CLAUDE.md: WTFearB website

Context for Claude Code working in this repo. It sums up what falcon (WTFearB's founder) and Claude settled while planning the website redesign on 2026-12-21, what has shipped, and what is still open.

Read these with it:

- `docs/REQUIREMENTS.md`: the full page-by-page requirements, in falcon's words. The source of truth for structure and copy.
- `docs/IMPLEMENTATION_PLAN.md`: the nine build phases and the questionnaire of facts needed from falcon.

Where this file and those two differ, this file is newer. Section 9 lists what changed after they were written.

---

## 1. Ground rules

1. **Never invent proof.** No made-up clients, logos, numbers, results, testimonials, ratings, awards, team members, prices or timelines. Use a clearly marked placeholder (for example `[to confirm: owner quote]`) until falcon supplies the real thing.
2. **Own work is labelled as own work.** WTFearB's own builds are in the "Tech" group and open-source tools in "Open source", never "client case study", "production system" or "measured outcomes".
3. **Going live is falcon's step.** Work on a new branch and open a pull request. Merging to `main` deploys to production on Vercel, so never merge, push to `main` or promote a deployment yourself.
4. **The repo is public.** Never commit secrets, `.env*` files, API keys, account or project ids, personal emails or phone numbers other than the public business contacts already in `lib/site-config.ts`, or prices falcon hasn't published.
5. **Brand facts come from one place.** `apps/web/src/lib/brand.ts` (name, meaning, summary, services, contact) and `apps/web/src/lib/site-config.ts` (URLs, emails, WhatsApp, booking link). Don't hard-code these in components, schema or `llms.txt`.
6. **Keep the speed budgets.** `lighthouserc.json` is strict (performance 0.98, accessibility 1.0, LCP under 1.2 s, CLS 0, total script under 165 KB) and CI enforces it on every PR. React and Next.js alone are about 99 KB, so the real limit is on our own code: at most 35 KB gzipped per public page, checked after every build by `pnpm --filter web budget:script` (falcon, 2026-12-25). Prefer server components and small client islands.
7. **Ask instead of guessing** on anything in section 8 (open questions).

## 2. The business and the brand

- **Name:** WTFearB, short for **"What The Fear Brains"** (falcon's words). Any other expansion, such as the "Boss / Business / Buddy" line on the old site, is wrong.
- **What it does:** a business development partner (falcon, 2026-12-23; never "tech agency") that builds AI automations, AI agents, and full-stack web and app products, and supports them after launch.
- **The idea (falcon):** "what if" is the question that holds people back from starting something and stops them from scaling. "We together push the limits and make sure your what if works."
- **Agenda (falcon):** make "what if" work, an agenda to grow people and their business in this era of fast-growing technology.
- **Tagline in code:** "Make your what if work." (`BRAND_TAGLINE`).
- **Primary action everywhere:** "Discuss your what if".
- **Final call:** "Have a complex problem worth solving?" (falcon wrote "have a complex worth solving"; this is the agreed reading).
- **Location:** Hyderabad, India. **Target buyers:** business owners, startup founders and individuals with a tech problem, mostly non-engineers.
- **Public contacts:** hello@wtfearb.com (new projects), contactsupport@wtfearb.com (support), WhatsApp and socials as in `site-config.ts`.
- **Look (falcon, 2026-12-28; replaces the Cotton look):** the "live" look, modelled on the structure, scale and movement of zgendigital.com, with our own code, colours, words and pictures. Paper `#FAF8F5`, night `#0B0B0D`, ember `#FF4D1C` (always with night-coloured text on it; small ember text on paper uses `#C42E16`). Huge uppercase headings with one italic serif word, dark rounded sheets, pills for everything you press. Styles are in `app/live.css` (prefix `lv-`), loaded after `site.css` and `world.css`.
- **Type:** Inter Tight; Instrument Serif italic for the one set-apart word; JetBrains Mono for small labels.
- **Logos:** `apps/web/public/brand/*.svg`.

## 3. What the redesign must achieve

falcon's brief: the site "should feel like business website not portfolio website". Today it reads like a developer showing projects to get hired. The new site must:

- **Tell a story while you scroll**, so visitors "feel their and connect to us" and see what WTFearB can do. Every page follows the arc: the question (their what if) → the turn (naming the fear) → the way (from questions to solutions, including maintenance) → the proof (client work, then own products) → the invitation ("Have a complex problem worth solving?").
- **Speak to buyers in plain words.** "You", short sentences, no stack jargon in headlines. Technical depth lives on Engineering Blueprints.
- **Need minimal clicks.** "Discuss your what if" opens a popup on every page, with no page change.
- **Win search and AI visibility (SEO, AEO, GEO):** one page per buyer question, honest schema and `llms.txt`.
- **Capture and track leads:** every lead stored and alerted, every popup step counted.

### falcon's flow changes (summary; full detail in `docs/REQUIREMENTS.md` sections 3 to 7)

- Remove the "Product & AI Engineering Studio" label at the top (it is also still in the OG images, `lib/og/og-registry.ts`).
- Hero: "Make 'what if' work" plus the agenda line; beside it, attention-grabbing tech questions that businesses, startups and people ask.
- "Discuss your what if" popup: domain chips, email, optional sentence, then **Send on WhatsApp** or **Send by email**.
- "Explore our engineering" goes to Work, which opens by showing how WTFearB understands a problem and designs its solution.
- Remove Engineering Blueprints and architecture from the homepage; move them, and the engineering principles, to the Blueprints page.
- Replace "our engineering principles" with the approach flow: connect and understand your problem → research and plan around your interests → deliver faster → maintain it.
- "From Architecture to Production" becomes **"From questions to solutions"**, with a new **Maintain and improve** stage. The delivery workflow moves lower on Home.
- "From frustrated problems to structured solutions": digital visibility, easier workflow, internal tools, custom SaaS MVPs, prototypes, personal required projects.
- Keep "Six Engineering Capabilities. One Practical Mindset." with buyer wording and more detail; sub-line "Your vision, our execution, with one practical mindset."
- Keep case study scenarios; architecture goes to Blueprints or last.
- "Work That Speaks Through Execution": client work first, then own products, each labelled, with languages and tools, and links.
- Keep "Engineering That Moves With Your Ambition" (engagement options), with maintenance added.
- Organised footer with Privacy Policy, Terms and Cookie Policy.
- Services page "Look into your what if": AI automation, technical support, MVPs, prototypes, websites, management systems, white-label products, own custom SaaS products, and media, search and digital visibility.

## 4. Stack and conventions

- **Monorepo:** pnpm 9 workspaces + Turborepo. `apps/web` is the site (Next.js 15 App Router, React 19, TypeScript 5.7, Tailwind CSS v4, Drizzle ORM on Neon Postgres). `packages/contracts` holds shared types. `services/agent-runtime` is a separate Python FastAPI service and is not part of the redesign.
- **Hosting:** Vercel, production at https://www.wtfearb.com since 2026-12-23 (the bare domain and the old wtfearb.tech hosts redirect permanently to it; public email is @wtfearb.com, back-end sending stays on @wtfearb.tech until Resend verifies .com). The Vercel project is linked to this repo: each PR gets a preview (behind Vercel login), and each merge to `main` deploys production.
- **DNS:** Cloudflare. Records for Search Console, Bing or Resend are added there by falcon.
- **Commands:** `pnpm install`, `pnpm --filter web dev`, `pnpm --filter web typecheck`, `pnpm --filter web test` (Vitest, tests in `apps/web/src/__tests__`), `pnpm --filter web build`, `pnpm lint` (Biome, 2 spaces, 100 columns). Run typecheck, tests and build before opening a PR.
- **CI:** `.github/workflows/lighthouse-ci.yml` runs typecheck, build and the Lighthouse gate on every PR and on `main`.
- **Lead and booking stack:** Neon for leads, Resend for lead alerts and auto-replies, HubSpot as the CRM, Calendly for bookings. Spam protection should use a small Neon table for rate limits (the current in-memory limit isn't shared across serverless instances) plus Cloudflare Turnstile.
- **Booking:** one setting, `BOOKING_URL` in `site-config.ts` (Calendly "30 Minute Meeting", overridable with `NEXT_PUBLIC_BOOKING_URL`). Calls are **30 minutes** everywhere; use `BOOKING_LABEL` and `bookingUrlFor()`.
- **Analytics:** `@vercel/analytics` and `@vercel/speed-insights` are in `app/layout.tsx`. Planned popup events: `discuss_open`, `discuss_domain`, `discuss_send_whatsapp`, `discuss_send_email`, `booking_click`, `booking_done`, `case_study_view`, `scroll_story_complete`. Google Analytics 4 and Microsoft Clarity load only after consent. The site's own visitor tracker (`TelemetryTracker` → `/api/telemetry`) has to sit behind consent too.
- **Content model:** page copy, services and projects go in typed content files (`apps/web/src/lib/content/*.ts`, as `service-pages.ts` already does), not inside components. Project shape: `{ slug, name, ownership: 'client' | 'own', problem, solution, outcome?, languages, tools, links: { live?, caseStudy?, repo? }, services, architecture? }`. `outcome` holds only real, approved results.
- **Schema and AI files:** `lib/schema/json-ld.ts` (Organization + ProfessionalService, Service, FAQPage), `app/llms.txt` and `app/llms-full.txt`, `sitemap.ts`, `robots.ts` (keep AI crawlers allowed). Each service page answers in its first two sentences what it is, who it's for and the first step, and shows a visible "Updated" date.
- **Pricing:** `EngagementSection` has a `hideCommercialFigures` site setting; figures stay hidden until falcon approves prices.
- **Admin:** `/about/admin` (gated by middleware). Don't expose lead scores or tiers to the browser.

## 5. What has shipped (all merged 2026-12-21)

| PR | What it did |
| --- | --- |
| #1 | Added `docs/REQUIREMENTS.md` and `docs/IMPLEMENTATION_PLAN.md` (docs only). |
| #2 | `lib/brand.ts` as the single brand fact set; Organization/Service schema; four service pages (`/services/ai-agents`, `/services/ai-automation`, `/services/mvp-development`, `/services/website-development`) with FAQs; honest `llms.txt` and `llms-full.txt` (own products labelled, no "production case studies" or "measured outcomes"); demo builds relabelled as own products; WebSite schema name fixed; Vercel Analytics and Speed Insights. |
| #3 | Replaced the dead cal.com link with Calendly 30-minute booking via `BOOKING_URL`; booking link shown in the popup before and after sending, on Contact and on Audit; CSP updated to Calendly; every "15-minute call" changed to 30 minutes. |

Of Phase 1 in the plan, analytics and booking are done. Still to do there: privacy, terms and consent banner; lead-form safety (no score in the response, fair scoring, no Gmail penalty); branded 404; text fixes (hidden suffix in the hero H1, repeated brand in titles, project breadcrumb slug, "Product & AI Engineering Studio" label including OG images). The redesign itself (Phases 2 to 9) hasn't started.

## 6. Case studies falcon has confirmed

### Bangaru Vakili Family Restaurant (client work, may be named, logo may be shown)

- Family restaurant in Nalgonda, Telangana. Live ordering site: https://order.bangaruvakili.in, taking orders (falcon, 2026-12-21).
- **What if:** the restaurant takes delivery orders straight from its own customers, cooks and delivers them itself, without paying an aggregator's commission on every order.
- **Built:** one system with five portals: customer ordering web app (English and Telugu with one tap, 236 dishes in 19 categories, portion choices, veg/non-veg/egg markers, online payment or cash on delivery, My Orders), counter, kitchen (80 mm thermal kitchen tickets plus a second printer for bills; kitchen display mode ready), rider (delivery confirmed with a customer code, cash settled per shift) and admin. WhatsApp order updates; GST invoices.
- **Result (falcon's words, use as the result):** delivered and running end to end: WhatsApp automation for order updates, a counter PC set up to handle orders with two printers (kitchen tickets and billing), and Cashfree for online payments. No result numbers yet.
- **Built with:** TypeScript, React 19 (installable web app), Vite, Tailwind CSS, Fastify, PostgreSQL 16, pg-boss, Zod, Go print agent, Cashfree, WhatsApp Business API, Cloudinary, Cloudflare, AWS.
- **Still open:** an optional owner quote; whether to show counter or kitchen screens. Its code is in separate repos; ask falcon before linking to them.

### INSTAAUTO (WTFearB's own product, live for a client who stays anonymous)

- Instagram automation for company pages, built directly on Instagram's official API with no third-party automation tool, so there is no extra tool fee and the business keeps its own data (falcon).
- Live on a client's company Instagram page since 2026-12-13. **Never name that client or show their page name or handle** (falcon: "keep it anonymous").
- **What if:** everyone who comments a keyword under a reel gets the link in their DMs within seconds and can buy right there.
- **Built:** keyword comment-to-DM rules with public replies, quick-reply buttons and 24-hour window tracking, an owner dashboard (rules, dry-run tests, message and event logs), a funnel version with checkout (Razorpay or Cashfree), and one isolated copy per client. Real-time notifications plus a 5-minute check so nothing is missed; no duplicate DMs; Meta signature verification.
- **Built with:** TypeScript, Next.js 15, React 19, Tailwind CSS, Supabase Postgres, Meta Instagram Graph API, Resend, Razorpay and Cashfree, Vercel.
- **How it is sold (falcon, 2026-12-21):** set up per client, a private copy built and run for each business.
- **Visuals:** the dashboard is behind a login, so the case study uses an illustration of the comment-to-DM flow instead of screenshots (falcon's call). It isn't in this repo yet; ask falcon for the file. Keep it illustrative and free of any client details.
- **Still open:** usage numbers (comments handled, DMs sent, sales).

### CRM Funnel and FoodLeads (client work, clients not named)

- Both are live and in use by a client (falcon, 2026-12-29). CRM Funnel: client management from lead to closing. FoodLeads: finds and scores business buyers for a food business.
- **Still open:** numbers since launch, whether the clients may be named, and a check of the feature and tool lists.

### Open-source tools

Eight of the projects in `lib/seed-data.ts` are open-source tools under our own names. Show them only as "Open source" on `/work` (section 9, "Three groups"). They are not client work and not our own products.

## 7. Findings that shaped the plan

- **AI visibility check (2026-12-21):** 0 of 42 buyer-question answers in ChatGPT, Gemini, Google AI Overviews and AI Mode (India) named WTFearB, though 3 of 4 engines describe it correctly when asked by name. AI tools cite Clutch, Google Maps listings and "top companies" lists most. Fixes: Google Business Profile in Hyderabad with reviews, Clutch reviews, correct GoodFirms focus areas, one page per buyer question, consistent brand facts in schema and `llms.txt`.
- **Research (what agency sites need to win clients):** client proof in the first few scrolls, founder and location, price ranges or timelines, clear tracking, and privacy pages. India's DPDP Rules apply to the lead forms.
- **Site audit (2026-12-21):** 29 issues (2 critical, 8 high). The broken booking link is fixed. Still open: no client proof, no founder or company facts, tracking without a privacy policy or consent, engineer-focused copy with too many competing buttons, lead score returned to the browser, in-memory rate limit, no custom 404, mobile table overflow on blueprints, contrast and heading-order issues, no author or date on playbooks and compare pages. Mobile PageSpeed is 100 for performance, so keep it there.

## 8. Open questions for falcon (ask, don't guess)

- More client projects beyond Bangaru Vakili (name or private description, problem, build, result, languages, links, permission).
- Founder name, role, bio, photo, LinkedIn and the year WTFearB started; registered company name and address; privacy contact for the Privacy Policy.
- Prices or ranges per engagement, payment terms, and whether to offer a small paid first step (default: timelines only).
- Response time and working hours to show in the popup.
- Confirm two readings: "add language" = programming languages and tools per project; "personal required projects" = projects for individuals.
- Hero questions and the names of the six capabilities (default: keep the six in the requirements).
- "Other important categories" of services beyond the list in section 3.
- Vercel plan (Hobby or Pro; custom analytics events need Pro), and which Google account owns Analytics, Search Console and Business Profile.
- Whether the demo apps and the GitHub organisation may be renamed and cleaned up (they live in other repos).
- Bangaru Vakili owner quote; INSTAAUTO usage numbers.

## 9. What changed since the docs were written

- **Booking:** decided. Calendly "30 Minute Meeting" via `BOOKING_URL`; all copy says 30 minutes. `REQUIREMENTS.md` Q6 and plan item B1 are answered.
- **Brand name:** "What The Fear Brains" (no comma), from `lib/brand.ts`. `REQUIREMENTS.md` section 2 writes it with a comma.
- **Client proof:** `REQUIREMENTS.md` Q1 and plan item A1 are partly answered by Bangaru Vakili (section 6). Its naming and logo are approved (plan A2 for this client).
- **INSTAAUTO:** an own product, set up per client, live for an anonymous client; see section 6.
- **Shipped work:** analytics, the four service pages, schema, `llms.txt` and the booking fix are already on `main` (section 5); don't redo them.
- **Plan item F1** (plan in the repo) is done; both docs are on `main`.
- **Home and site structure (falcon, 2026-12-28):** Home is hero, bottleneck switcher, three proof pillars, five tracks, the founders, closing card; it replaces the Home order in section 3 and `REQUIREMENTS.md` 6.1. New page `/process`. The menu says "Solutions" but the pages stay at `/services` (indexed by Google); `/solutions` redirects there.
- **Founders (falcon, 2026-12-28):** Pavan (Architecture & AI), Manjith (Design & Strategy), Tharun (Business Research & Ops). The photo is still missing: put it at `public/images/founders.jpg` and set `FOUNDERS_PHOTO` in `lib/content/home.ts`. Never use stand-in faces. On the page "Who you work with" is only the three names and one sentence, no cards and no roles (falcon, 2026-12-29).
- **Promises falcon approved for the site:** free 30-minute diagnosis, weekly live progress links, 100% ownership of code and data, fixed scope first, reply in 10 to 20 minutes.
- **Live look (falcon, 2026-12-28, newest; replaces the Home order and the four craft details):** falcon asked for a faithful rebuild of zgendigital.com with our information. Home runs hero, crossing bands, stacked work cards, manifesto, at a glance, services, engineering, sideways steps, our own shelf, Instaauto report, counters, client words, questions, closing form. All of it is in `components/live/` and `lib/content/live.ts`. Rules that stay: never copy the reference's code, text, photos or logo; no animation library (`Motion.tsx` reads `data-` attributes); full reduced-motion and no-script versions; layout shift 0; `<Footer />` straight after `</main>`; no neon or coloured glows.
- **Samples (falcon, 2026-12-28):** where we have no real data the space holds a clearly marked sample (`sample: true` in `live.ts`). Samples never show on the public site (`showSamples`), and a test checks this. Replace them with real quotes; never write an invented one that looks real.
- **Hero and phone fixes (falcon, 2026-12-28):** in the headline only WORK is big (ember); "Make 'what if'" and "for" stay small. No pause button (reduced motion still works). Of the two crossing bands, one is business words (`BAND_BUSINESS`), the other tech words (`BAND_TECH`). The skip link must never be a page's first element: Next.js focuses that element after every navigation. Every `:hover` rule sits inside `@media (hover: hover) and (pointer: fine)`; tests check this.
- **Business first (falcon, 2026-12-28, newest):** no food pictures or menus on Home or in the work cards (real menu screenshots stay only in the Bangaru Vakili story). Home section 02 (`Insight.tsx`, `LEAKS` in `live.ts`) goes understanding → numbers → solution; its numbers are marked "Example data". The CRM Funnel opens the showcase.
- **Three groups (falcon, 2026-12-29, newest; replaces "Designs"):** `GROUP_LABEL` in `ownership.ts`. **Business** is client work, in this order: CRM Funnel (client management from lead to closing), FoodLeads, Bangaru Vakili. **Tech** is our own, agents first: InfraGenie, CareerGuide, DM Growth Funnel, Instaauto; all four are on Home (`LIBRARY`) and have a story. **Open source** is eight tools shown only on `/work`, under our own names. They are open-source tools that we set up and shape, so never write that we made them, never count them in "systems built" (`BUILT_COUNT`), and never use them as proof on Home or the solution pages; keep the licence file in each code repository. CapellaBI and NexusPersona are off the site until their repositories have a licence. falcon confirmed that the CRM Funnel, FoodLeads and the DM Growth Funnel are live. Never name the CRM Funnel or FoodLeads clients or use their prices, targets or call notes; their screens are our drawings and stay marked as sample data. Projects carry no small tags ("Our product", "Client work", "Live for a client", "In design", "Built in-house"); the group name is the only label. `business-tech.test.ts` checks this.
- **Hero and learning cards (falcon, 2026-12-28, newest):** top right of the headline is a small browser with changing websites (`HeroSites`); the round badges sit bottom right, where the spinning circle was, and show real close-ups of built systems. The three "First we learn your business" cards are side by side on a desktop and swipe cards on a phone, with the next one showing at the edge (falcon rejected upright bars). Their numbers and screens keep the "Example data" and "Sample screen" tags at every size.
- **One look per project (falcon, 2026-12-28, newest):** each shown project has its own colours and its own six-second loop, different from its flow diagram: `lib/content/looks.ts`, `components/live/Loop.tsx`, files in `public/work/motion`. Never give two projects the same colours or picture. The flow diagram stays lower on the story page, in the project's colours.
- **Moving diagrams (falcon, 2026-12-28):** falcon likes GIF-style flow diagrams better than still pictures. They are drawn in code (`components/live/Flow.tsx`, data in `lib/content/flows.ts`), so the words stay correct, they weigh nothing and stand still with reduced motion. GIFs falcon generates carry no words and no glow.
- **Titles stand alone (falcon, 2026-12-29, newest):** no small label above a title on any page, and no line above the Home headline. Dates, breadcrumbs, number names and the "Example data" and "Sample screen" notes stay. `phone-and-hero.test.ts` checks this.
- **Phone speed (2026-12-29):** there is no loading screen; never put one back. The headline moves in from CSS alone, and only the systems and portals counters count up. `Loop` starts as a still; `Motion.tsx` fetches the animation only near the screen, after load (`*-phone.avif` on phones). A new loop needs all three files. Do not put it back into the first load.
- **Popup (falcon, 2026-12-29):** every "Discuss your what if" opens the popup on the same page (`DiscussLink` / `DiscussButton`), never a jump or another page. One box (WhatsApp number or email) and Send, or one tap on WhatsApp or Call. Topics and a sentence stay optional and folded. Phone leads are stored in `work_email`.
- **After the site check (falcon, 2026-12-29, newest):** no page links to a product demo until it is cleaned of invented customers; `lib/content/demos.ts` is the one switch. The steps are always Discover, Plan, Build, Launch, Maintain. "Who owns it" is always answered "You do." On phones the sentence that says what we do comes straight under the headline and the cards open on Business. On laptops the round buttons stay inside the page margin (`--dock`).
- **Product photos (falcon, 2026-12-29, newest):** falcon generates the scenes with Nano Banana; the screens in them are always ours, never the app the AI invents. Every listed project has one in `public/work/photos` (`lib/content/photos.ts`): shown on the phone cards, the Home shelf, the Work list and the stories. Screens carry sample names and rupees, and the page says so. No generator mark in the frame. The moving pictures stay in the big work cards.
- **Fast pictures (falcon, 2026-12-29, newest):** every picture size is made during the build (`lib/pictures.ts`, called from `next.config.ts`, output `public/pics`, not in git) and kept by the browser for a year; its address changes when a picture changes. Never go back to resizing on request. New pictures only need to be put in `public/work` or `public/images`. Moving pictures are `.avif`, under 90 KB on phones, and load after the still ones. Links come from `components/site/Link.tsx`, which fetches a page when someone reaches for the link; do not import `next/link` anywhere else.
- **Search files (falcon, 2026-12-29, newest):** share images are drawn during the build at `/og/<page>.jpg` (`lib/og/ShareCard.tsx`, words in `og-registry.ts`): night sheet, real logo, one serif word; stories use their own colours and photo, marked "Sample screen". Every new page needs its own entry. After a change to all pages, move the `rebuilt` date in `app/sitemap.ts`; pages with an `updated` date use their own. FAQ data may only hold questions the page shows. `llms.txt` and `llms-full.txt` use the plain words of `work.ts` and full addresses. `seo-files.test.ts` checks all of this. After publishing, `pnpm --filter web indexnow` tells Bing.
- **Rest of the site check (2026-12-29, newest):** orange buttons ask for the conversation, black is the second choice, a line the third, paper on dark sheets; all are `lv-btn`. ↗ only on links that leave the site, → on our own pages, no arrow on buttons that open the popup. Dark and ember sections on inner pages are always `lv-sheet`. No text under 12 px. Names keep their capitals in headings (`cased()` in `Lines.tsx`). The product is spelled Instaauto. One line about us: "Make your what if work." Home has no section numbers and tells each thing once: no "also built" list, no Answer/Run/Grow cards, no tool wall, no start steps. The footer has no second closing call. Blueprints are reference designs, never "built and tested". `site-check-rest.test.ts` checks this. Waiting for falcon: reply hours, prices, logo red or orange, registered name.
- **Worldwide (falcon, 2026-12-29, newest):** Home, its Google title and text, its share image and the footer never name Hyderabad; they say "worldwide" (`BRAND_REACH`). Contact, About, the service pages and the hidden address keep the city for local search and the Google Business Profile. `home-worldwide.test.ts` checks this.
- **Logo:** always the real wordmark, from `components/layout/Logo.tsx` (outlines printed once per page). Never type the name as a logo.
- **Inner pages, one idea each:** Contact is a conversation, Compare sets two sides against each other, Insights is an index, guides and legal pages are readers with a side list, Blueprints are drawing sheets, solutions open with their question, case stories open on their what if in full, 404 is a question mark. Shared parts are in `components/live/Parts.tsx`.
