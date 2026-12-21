# WTFearB website redesign: requirements

Owner: falcon (WTFearB founder). Written 2026-12-21 from falcon's notes, the redesign plan, the homepage design review and the AI-visibility check.
Repo: `wtfearb/WTFear`, app in `apps/web` (Next.js 15 App Router, React 19, Tailwind v4, Neon + Drizzle, deployed on Vercel project `wt-fear`).

This file tells Claude Code what to build and why. Where falcon gave exact words, they are quoted and must be used as written (spelling may be corrected). Everything under "Open questions" needs falcon's answer before launch.

---

## 1. The goal in one paragraph

Today the site reads like a developer's portfolio: a list of projects shown off as if to get hired. falcon's words: "now it is like a developer portfolio showcase project that how seeking job, we do not want like these". The new site must tell a story while the visitor scrolls, so that a business owner, a startup founder or anyone with a tech problem feels understood, connects with WTFearB, and sees what WTFearB can do for them. It must take as few clicks as possible to start a conversation.

## 2. Brand and story

- **Name:** WTFearB means "What The Fear, Brains".
- **Belief:** "What if" is the question that stops people from starting and stops businesses from scaling.
- **Promise:** "We together push the limits and make sure your what if works."
- **Agenda (falcon's words):** Make "what if" work: an agenda to grow people and their business in this era of fast-growing technology.
- **Tagline:** Make what if work.
- **Colours:** off-white `#FAFAFA`, ink `#141414`, vermilion `#DC381F`, gray `#71717A` (body gray on light backgrounds `#52525B` for contrast). Vermilion is for the brand mark, the "?" device and the primary button only.
- **Logo files:** `apps/web/public/brand/*.svg` (wordmark light and dark, mark, primary).
- **Type direction from the approved concept:** one variable family with a width axis (Archivo in the concept) for both display and body. Large, tight display headings; plain readable body at 17 to 18 px.
- **Visual reference:** the homepage concept at https://claude.ai/artifact/L7dUgsjicaHAJWyJoeCuzF (desktop and mobile). Keep its look; change structure and copy as this file says.

### The story arc (every page follows it)

1. **The question.** Show the visitor their own "what if" and the tech problems they are stuck on.
2. **The turn.** WTFearB names the fear and says why it exists.
3. **The way.** How WTFearB works: from questions to solutions, including maintenance after launch.
4. **The proof.** Real work, clearly split into client work and WTFearB's own products.
5. **The invitation.** "Have a complex problem worth solving?" with one short step to start.

### Voice

- Talk to the visitor as "you", in plain words a non-engineer understands. Technical terms go in detail views, not headlines.
- Short sentences. One idea per block.
- Never invent clients, numbers, testimonials, logos, awards or ratings. Use marked placeholders until falcon supplies real ones.

## 3. Problems in the current site and the fix for each

| # | Problem now | Fix |
| --- | --- | --- |
| 1 | Reads like a job-seeker's portfolio, not a business | Story-led pages built on the arc in section 2; lead with the visitor's problem, not our stack |
| 2 | Top of page shows the "Product & AI Engineering Studio" label | Remove it |
| 3 | Hero headline is a slogan with no visitor in it | Hero: "Make 'what if' work" plus the agenda line, with tech questions beside it (section 6.1) |
| 4 | Delivery workflow strip sits near the top and interrupts the story | Move it lower on the homepage, as the "From questions to solutions" flow |
| 5 | "Engineering Blueprints" and architecture diagrams take up the homepage and talk to engineers | Remove from homepage; move to the Engineering Blueprints page (or the very end of a page) |
| 6 | "Our engineering principles" block is abstract | Remove from homepage; replace with the approach flow (connect, research and plan, deliver faster, maintain). Move the principles to the Blueprints page |
| 7 | "From Architecture to Production" process ends at handover | Rename "From questions to solutions" and add a Maintenance stage |
| 8 | Capabilities are described by technology | Keep "Six Engineering Capabilities. One Practical Mindset." with new buyer-focused wording and more detail each |
| 9 | Projects mix our own products and client work, with no languages or links shown | "Work that speaks through execution": client work first, then WTFearB's own products, each labelled, with languages used and links |
| 10 | Several competing buttons ("Book a Demo", "Discuss a Project", "Start a Conversation") and page hops to contact | One action everywhere: "Discuss your what if", opening a popup with no page change (section 5) |
| 11 | "Explore our engineering" goes to blueprints | It goes to Work, which opens by showing how we understand a problem and design its solution |
| 12 | Footer is a loose list | Organised footer with columns and legal pages (section 7) |
| 13 | Services page lists engineering disciplines only | Services page "Look into your what if" with the full service list (section 6.2) |
| 14 | No AI search presence: 0 of 42 buyer questions in ChatGPT, Gemini and Google AI answers named WTFearB (check of 2026-12-21) | SEO and GEO requirements in section 8 |
| 15 | Too many clicks and deep pages to reach a person | Minimal clicks: popup on every page, WhatsApp one tap away, sticky mobile action bar |

## 4. Global UX rules

- **Minimal clicks.** Any visitor can start a conversation in two taps from any scroll position: tap "Discuss your what if", pick a domain, send.
- **New UI.** Use the concept's look: generous whitespace, very large headings, thin rules instead of boxed cards, vermilion used sparingly.
- **Scroll story.** Each section answers one question and hands off to the next. One reveal moment per page at most (for example the hero question cycle); no fade-in on every section. Respect `prefers-reduced-motion`: show final states without motion.
- **Navigation.** Header: logo, Services, Work, How we work, About, and the primary button "Discuss your what if". On mobile: logo, menu button, and a sticky bottom bar with "Discuss your what if" and a WhatsApp icon button.
- **Accessibility.** Real buttons and links, visible focus ring, 44 px touch targets, text contrast 4.5:1, popup traps focus and closes on Escape.
- **Responsive.** Design for 390 px phones first, then 768 and 1280 to 1440 px.
- **Performance budgets** (already in `lighthouserc.json`): performance 98+, LCP under 1.2 s, CLS 0, under 85 KB of script. Server components by default, small client islands only for the popup, FAQ and hero question cycle.

## 5. "Discuss your what if" popup

Opens from every primary button on every page. No page change.

1. Title: "Discuss your what if".
2. Step 1: "What is your what if about?" Multi-select chips:
   AI automation · AI agents and chatbots · Website · Web or mobile app · MVP or prototype · Management system or internal tool · Custom SaaS or white-label product · Digital, search and media visibility · Technical support and maintenance · Something else
3. Step 2: one email field (required), one optional line "Tell us in a sentence" (max 300 characters).
4. Two send buttons side by side:
   - **Send on WhatsApp:** opens `https://wa.me/919346416627` with a prefilled message containing the chosen domains, the email and the sentence.
   - **Send by email:** submits to the existing form API (`apps/web/src/app/api/audit/route.ts`, mailer and rate limiting already exist), stores the lead in Neon, emails hello@wtfearb.tech, and shows "Thanks. We will reply to you at {email}."
5. Validation: show a plain inline message if no domain is chosen or the email is not valid. Keep Cloudflare Turnstile if it is already wired in.
6. Track `discuss_open`, `discuss_send_whatsapp`, `discuss_send_email` with Vercel Analytics.
7. Below the buttons, small print: "We reply within [RESPONSE TIME]." (placeholder until falcon confirms) and a link to the Privacy Policy.

## 6. Page by page

Each page lists its sections in scroll order. Headings in quotes are falcon's words and must be kept.

### 6.1 Home `/`

1. **Hero.**
   - Remove the "Product & AI Engineering Studio" label.
   - Headline: "Make 'what if' work."
   - Line under it: "An agenda to grow people and their business in this era of fast-growing technology."
   - Primary button: "Discuss your what if" (opens the popup). Secondary link: "Explore our engineering" (goes to `/work`).
   - **Beside the headline** (below it on mobile): the questions businesses, startups and people ask about tech, made to grab attention. Large type, one question at a time cycling slowly, with the "?" in vermilion; on reduced motion show four at once as a stack. Starting set (falcon to edit):
     - "What if customers could find us on Google?"
     - "What if AI answered our leads at 2 a.m.?"
     - "What if my team stopped copying data between tools?"
     - "What if I could test my idea before hiring a full team?"
     - "What if ChatGPT recommended my business?"
     - "What if someone kept my app running after launch?"
2. **The turn: "What The Fear, Brains."** Two short paragraphs: every business has a what if; too often it becomes a reason to wait; WTFearB exists to push past that fear, together with you.
3. **"From frustrated problems to structured solutions."** Six problem tiles, each with the frustration in the visitor's words and the structured solution in one line:
   - Digital visibility
   - Easier workflow
   - Internal tools
   - Custom SaaS MVPs
   - Prototypes
   - Personal required projects
   Each tile links into its section on `/services`.
4. **"Six Engineering Capabilities. One Practical Mindset."** Keep the six capabilities, rewritten for buyers with more detail (what it is, who it is for, an example, typical first step). Sub-line: "Your vision, our execution, with one practical mindset." The six:
   1. AI engineering and agents
   2. Custom software development
   3. SaaS and B2B applications
   4. Backend and data systems
   5. Workflow automation and integrations
   6. Technical consulting and architecture
   (Final wording per capability: see open question Q4.)
5. **Our approach (replaces "engineering principles").** A visible process flow, left to right on desktop and top to bottom on mobile:
   1. We connect and understand your problem.
   2. We research and plan around your interests.
   3. We deliver faster.
   4. We maintain it.
6. **"From questions to solutions"** (replaces "From Architecture to Production"; this is where the delivery workflow moves to). Stages: Discover and diagnose → Plan and scope → Build and verify → Launch and hand over → **Maintain and improve** (new). Each stage shows what the client gets: clear scope, visible progress, verified work, documented handover, ongoing support.
7. **Case study scenarios** (replaces the architecture/blueprint section). Two or three short scenarios in story form: the situation, the what if, what we built, the outcome. Use real client stories when falcon supplies them; until then show WTFearB's own products as scenarios, labelled "Built in-house". No architecture diagrams here.
8. **"Work That Speaks Through Execution."** Client work first, then "Our own products". Each item shows a label (Client work or Our product), one-line purpose, languages and tools used, and links (live site, case study, repo where public). Link to `/work` for all.
9. **"Engineering That Moves With Your Ambition."** Keep the engagement options (architecture review, focused sprint, fixed-scope MVP, ongoing support), add maintenance clearly, keep "no commitment until scope is agreed". Prices only if falcon approves (Q5).
10. **FAQ.** 6 to 8 buyer questions with FAQPage schema.
11. **Final call: "Have a complex problem worth solving?"** One button: "Discuss your what if". Under it: WhatsApp and email links.
12. **Footer** (section 7).

### 6.2 Services `/services`

1. **Hero: "Look into your what if."** One line on how WTFearB turns a question into a working solution. Button: "Discuss your what if".
2. **Service groups** (each a section with an anchor, and later its own page for SEO, see 8.2):
   - **Build:** websites; web and mobile apps; MVPs; prototypes; management systems and internal tools.
   - **Automate:** AI automation; AI agents and chatbots; workflow integrations.
   - **Products:** white-label products; our custom SaaS products.
   - **Grow visibility:** digital visibility; search engine visibility (SEO); AI search visibility (GEO); media visibility.
   - **Support:** technical support; maintenance and improvements.
   - **Other important categories:** placeholder list for falcon to complete (Q3).
   Each service shows: the problem it solves, what you get, a typical first step, and "Discuss your what if" pre-selecting that domain in the popup.
3. **From questions to solutions** (short version of the home flow).
4. **"Engineering That Moves With Your Ambition."** Engagement options.
5. **FAQ** for services.
6. **Final call** and footer.

### 6.3 Work `/work` (replaces `/projects`)

Entered from "Explore our engineering".

1. **"How we work, before what we built."** A short visual story: understand the problem → design the solution → build → maintain. This is the first thing on the page, as falcon asked.
2. **Filter row:** All · Client work · Our products. Filters also by service.
3. **Project list.** Every entry has: name, label (Client work or Our product), the problem, what we built, languages and tools (for example Next.js, TypeScript, Python, PostgreSQL), and links (live demo, case study, repo if public).
4. **Final call** and footer.

### 6.4 Project detail `/work/[slug]`

Story order: the situation and the what if → the problem we found → how we designed the solution → what we built → result (real numbers only) → languages and tools → links → architecture diagram last (optional, collapsed). Final call.

### 6.5 Engineering Blueprints `/blueprints`

The home for engineering depth, moved off the homepage.
1. **Engineering principles** (moved here): end to end, client-owned, human-led, built to evolve.
2. **Architecture blueprints:** the existing blueprints and diagrams (`apps/web/src/components/blueprints`, `BlueprintsSection`), kept but placed here.
3. Link to technical playbooks.

### 6.6 About `/about`

Story order: why WTFearB exists (the name and the fear) → the agenda → who is behind it (founder name, photo, LinkedIn, placeholders until supplied) → where we are (Hyderabad, India) and who we work with → what you can count on → final call.

### 6.7 Insights `/insights` (renames `/playbooks`)

Buyer guides first (one page per real buyer question, for example "How much does an AI agent cost?", "Website vs web app vs MVP"), then the existing technical playbooks. Compare pages stay at `/compare/[slug]`, reworded for buyers.

### 6.8 Contact `/contact`

Opens with the same popup content inline, plus WhatsApp, email (hello@wtfearb.tech, contactsupport@wtfearb.tech), phone, LinkedIn, X and booking link (Q6).

### 6.9 Legal pages

`/privacy`, `/terms`, `/cookies`, and `/refund` if paid packages are sold online. Plain-language drafts for falcon to review; not legal advice.

### 6.10 404

"This page turned into a what if." Links to Home, Services, Work, and the popup button.

## 7. Footer

Four columns on desktop, accordions on mobile:
- **Brand:** wordmark, "Make what if work.", one-line agenda, Hyderabad, India.
- **Services:** links to each service group.
- **Company:** Work, How we work, Engineering Blueprints, About, Insights, Contact.
- **Connect:** email, WhatsApp, LinkedIn, X, review profiles (Clutch, Google Business Profile) once live.
Bottom row: © year WTFearB · Privacy Policy · Terms of Service · Cookie Policy · Sitemap.

## 8. SEO and GEO requirements

### 8.1 Brand facts (same everywhere)

One name, "WTFearB", with the same facts on About, footer, Organization JSON-LD and `llms.txt`: what it does, location, founder, founding year, contact, social profiles. Fix the WebSite schema name (currently "wtfear").

### 8.2 One page per buyer question

Each service group gets its own URL (for example `/services/ai-automation`, `/services/website-development`, `/services/mvp-development`, `/services/seo-and-ai-visibility`) whose first two sentences answer: what it is, who it is for, typical timeline, first step. FAQ blocks with FAQPage schema.

### 8.3 Honest `llms.txt`

Rewrite `apps/web/src/app/llms.txt/route.ts` and `llms-full.txt` to match the new site. Remove "production case studies", "measured outcomes" and "zero-hallucination" unless a page proves them. Label own products as own products.

### 8.4 Technical

- Titles under ~60 characters, one theme per page in URL, title, H1 and first paragraph; drop the meta keywords list.
- Permanent redirects: `/projects` → `/work`, `/projects/[slug]` → `/work/[slug]`, `/playbooks` → `/insights`, `/playbooks/[slug]` → `/insights/[slug]`, `/audit` → `/contact`.
- Update `sitemap.ts`, `robots.ts` (keep AI crawlers allowed), Open Graph images per page.
- Add `@vercel/analytics` and `@vercel/speed-insights` in `app/layout.tsx`.
- Off-site work (not code, for falcon): Google Business Profile for Hyderabad with reviews, Clutch reviews, GoodFirms profile focus, LinkedIn company page.

## 9. Content model

- Move page copy out of components into typed content files (`apps/web/src/content/*.ts`) or MDX, so wording changes do not touch layout code.
- Project type: `{ slug, name, ownership: 'client' | 'own', problem, solution, outcome?, languages: string[], tools: string[], links: { live?, caseStudy?, repo? }, services: string[], architecture? }`. `outcome` must only hold real, approved numbers.
- Service type: `{ slug, group, name, problem, whatYouGet, firstStep, faq[] }`.

## 10. Build order

1. Content model, design tokens and shared components (header, footer, popup, buttons, section shell).
2. Popup and form API, with analytics events.
3. Home.
4. Services and service pages.
5. Work and project detail (with ownership labels, languages, links).
6. Blueprints (principles and architecture moved here), About, Insights, Contact, legal pages, 404.
7. SEO and GEO layer, redirects, `llms.txt`, schema.
8. Lighthouse CI and accessibility pass, preview deploy for falcon's review. Nothing goes to production without falcon's approval.

## 11. Acceptance checks

- No "Product & AI Engineering Studio" label anywhere at the top.
- Home section order matches 6.1, with no blueprint or architecture section on Home.
- Every primary button opens the popup; sending by WhatsApp or email works on a phone in two taps after choosing a domain.
- Every project is labelled Client work or Our product and shows languages and links.
- Footer has Privacy Policy, Terms and Cookie Policy links that open real pages.
- No invented clients, numbers or testimonials; placeholders are clearly marked.
- Lighthouse budgets pass on Home, a service page and a project page.

## 12. Open questions for falcon

- **Q1. Client projects:** which past projects are client work? For each: name (or a private description), problem, what was built, result, languages, links, permission to publish.
- **Q2. Hero questions:** are the six starter questions in 6.1 right? Add or change any.
- **Q3. "Other important categories" of services:** which ones besides the list in 6.2?
- **Q4. Six capabilities:** keep the current six names, or rename them to match the new services list?
- **Q5. Prices:** show starting prices or ranges for the engagement options, or keep "confirmed after scope"?
- **Q6. Booking:** keep a calendar link (Calendly is connected; the code points to a cal.com page) alongside the popup, or popup only?
- **Q7. Response time** to show in the popup.
- **Q8. Founder details** for About: name, photo, LinkedIn, founding year.
- **Q9. Legal:** registered company name and address for the Privacy Policy and Terms.
- **Q10. "Personal required projects":** does this mean projects for individuals (not companies), such as personal websites or apps?
- **Q11. "Add language":** read here as programming languages and tools per project. If it means site languages (for example Hindi or Telugu versions), say so.
