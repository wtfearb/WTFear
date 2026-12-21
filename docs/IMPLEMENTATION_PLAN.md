# WTFearB website implementation plan

Written 2026-12-21. This plan turns `docs/REQUIREMENTS.md`, the research report on what the site needs to win clients, and the site audit of 2026-12-21 into nine phases. Quick fixes on the live site come first; the rebuild follows; nothing goes live without falcon's approval. Audit references (B1, C1 and so on) point to that audit.

## The plan at a glance

Phases 1 and 2 can start as soon as the questionnaire's legal and booking items are answered; client proof is the one input that decides how strong the finished site is.

| Phase | What ships | Waits on falcon for (questionnaire) |
| --- | --- | --- |
| 1. Quick fixes on the live site | Analytics on, working booking, privacy and terms with consent, safer lead form, real 404, small text fixes | Booking choice, company name, privacy contact (B1 to B4) |
| 2. Foundation | Content model, design system, popup, consent, tracking, lead flow to email and HubSpot, spam protection | Vercel plan, Google account, HubSpot pipeline (E1 to E5) |
| 3. Home | The full scroll story from the requirements | Hero questions, capability names (D1, D2) |
| 4. Services and pricing | Services hub, one page per main service, engagement options with prices or ranges | Service list, prices, first paid step (C1 to C4) |
| 5. Work | Client work split from own products, project pages, demo-app and GitHub brand cleanup | Client stories, permissions, quotes (A1 to A5) |
| 6. Remaining pages | About, Blueprints, Insights with authors, Contact, legal pages, polish | Founder details, photos (B5 to B8) |
| 7. SEO and AI visibility | Schema, honest llms.txt, redirects, sitemap, Search Console and Bing | Google and Bing access (E2, E6) |
| 8. Check and launch | Speed, accessibility and form tests, preview link, production | Approval to go live (F3) |
| 9. After launch | Google Business Profile, Clutch and GoodFirms reviews, monthly AI check, articles | Reviews from clients, OpenSEO credits yes (A6, F4) |

## Phase 1: quick fixes on the live site

These fix what is broken or risky today, on the current design, before the rebuild.

1. **Analytics on (B3).** Add `@vercel/analytics` and `@vercel/speed-insights` to `app/layout.tsx`.
2. **Working booking (B1).** The connected Calendly has one event, "30 Minute Meeting". Put the booking address in one setting (`NEXT_PUBLIC_BOOKING_URL`), rename "Book a Demo" to "Book a call", show the calendar on the success screen, and change the success text so it no longer says a demo is confirmed.
3. **Privacy, terms and consent (B2, C3).** `/privacy` and `/terms` pages, a privacy contact, a line under each form, and a consent banner; the site's own visitor tracker runs only after consent.
4. **Lead form safety (B5, B6).** Stop sending lead score and tier to the browser; score on fit (service, budget, timeline) and drop the penalty for Gmail addresses.
5. **Branded 404 (B4).**
6. **Small text fixes (B11, B12, B13, C13):** remove the hidden text in the H1, the repeated brand in two page titles, the project breadcrumb slug and the "Product & AI Engineering Studio" label.

**Checks:** Vercel Analytics shows page views within a day; the booking link opens a real calendar; footer and both forms link to Privacy and Terms; no tracker request fires before consent; the form response holds no score; a wrong address shows the branded 404.

## Phase 2: foundation

The shared parts every new page uses.

1. **Content model:** page copy, services and projects in typed content files, so words change without touching layout. Projects carry `ownership: client | own`, languages, tools and links.
2. **Design system:** the concept's type, colours and spacing as tokens; header, footer, buttons, section shell.
3. **"Discuss your what if" popup:** domain chips, email, one sentence, optional budget, timeline and "How did you hear about us?" chips, then Send on WhatsApp or Send by email.
4. **Consent banner** that gates Google Analytics and Microsoft Clarity (Vercel Analytics needs no consent).
5. **Lead flow and tracking:** see "Tracking and lead flow" below.
6. **Spam protection (B7):** move the rate limit from memory to a small Neon table, and turn on Cloudflare Turnstile on the forms.

**Checks:** popup opens from every primary button and sends both ways on a phone; an email send lands in Neon, the inbox and HubSpot; events appear in Google Analytics after consent; six fast form posts from one address are refused.

## Phase 3: Home

Build the scroll story exactly as `docs/REQUIREMENTS.md` lists it: hero with the agenda line and the cycling tech questions, "What The Fear, Brains.", "From frustrated problems to structured solutions", the six capabilities, the approach flow, "From questions to solutions" with maintenance, case study scenarios, "Work That Speaks Through Execution", "Engineering That Moves With Your Ambition", FAQ, "Have a complex problem worth solving?".

Research additions: one trust mark in the first screen (a review score, logos or one named result, once available) and a founder line near the final call.

**Checks:** no blueprint or architecture section on Home; one main action, worded the same everywhere; the process appears once; Lighthouse budgets pass.

## Phase 4: Services and pricing

1. Services hub "Look into your what if" with the groups Build, Automate, Products, Grow visibility, Support.
2. One page each for AI automation, website development, MVP and prototype development, SEO and AI visibility, and technical support and maintenance. Each opens with what it is, who it's for, typical timeline and first step, and has its own FAQ.
3. Engagement options with starting prices or ranges (or timelines only), payment terms, and one small paid first step.

**Checks:** each service button opens the popup with that domain already chosen; each service page has one theme in its title, H1 and URL.

## Phase 5: Work

1. `/work` opens with how we work (understand, design, build, maintain), then filters for Client work, Our products and service.
2. Project pages in story order: the what if, the problem, the design, what was built, result (real numbers only), languages and tools, links, architecture last.
3. The 10 in-house builds become "Our products"; "case study", "production systems" and "measured outcomes" come off them (C1, C8).
4. Brand cleanup outside the site (C9): demo apps say WTFearB with the logo, the GitHub organisation gets the logo and site link, CapellaBI's description is fixed, and the harshest demo headlines are softened. These live in other repos, so each needs falcon's go-ahead.

**Checks:** every project is labelled; no unbacked claim remains; old `/projects` links redirect.

## Phase 6: remaining pages

1. **About:** founder story, photo, role, Hyderabad, founding year, company name, how WTFearB works.
2. **Engineering Blueprints:** the engineering principles and the existing architecture blueprints, moved off Home.
3. **Insights:** buyer guides first, then the technical playbooks, each with a named author and dates (C12).
4. **Contact:** booking and WhatsApp first on mobile, one email for new projects, reply time and working hours (C11).
5. **Legal:** Privacy, Terms, Cookie Policy.
6. **Polish:** mobile table, contrast, headings and link names, one shared menu, `/audit` layout, new social preview images (B8, B9, B10, B14, B15, B16).

**Checks:** About facts match the footer and schema word for word; accessibility score stays at least 95.

## Phase 7: SEO and AI visibility

1. One brand fact set (name, what WTFearB does, Hyderabad, founder, founding year, contact) on About, footer, Organization and LocalBusiness schema, and llms.txt.
2. Rewrite llms.txt and llms-full.txt honestly, labelling own products as own products.
3. Service, FAQPage, Article (with author) and Breadcrumb schema; fix the schema that names the brand "wtfear".
4. Permanent redirects (Projects to Work, Playbooks to Insights, Audit to Contact), new sitemap, AI crawlers still allowed.
5. Verify Google Search Console and Bing Webmaster Tools through a DNS record (DNS is on Cloudflare), submit the sitemap, and send new pages through IndexNow.

**Checks:** Google's rich results test passes on Home, a service page and a project page; Search Console shows the sitemap read.

## Phase 8: check and launch

1. Lighthouse CI on Home, a service page and a project page (budgets already in `lighthouserc.json`).
2. Accessibility pass, form tests on a real phone (WhatsApp and email), consent banner tests.
3. A preview link for falcon's review, then production only on falcon's yes.

## Phase 9: after launch

Most AI answers come from directories and maps listings, so this phase matters as much as the site.

1. Google Business Profile for Hyderabad, with at least 5 genuine client reviews.
2. Clutch profile with reviews; fix the GoodFirms profile's focus areas.
3. LinkedIn company page and founder posts with the same name, description and link.
4. Two buyer-guide articles a month in Insights.
5. Monthly AI visibility check in OpenSEO (about 88 credits a month; the first check about 288 credits), started after launch.
6. A monthly look at Search Console, Google Analytics and Bing's AI Performance report.

## Tracking and lead flow

Every lead lands in three places and every step of the popup is counted.

| Tool | What it records | Cost |
| --- | --- | --- |
| Vercel Web Analytics | Page views, pages, countries, devices, sources; no cookies | Free on Hobby up to 50,000 events a month; button events need Pro |
| Vercel Speed Insights | Real-visitor speed | Free tier |
| Google Analytics 4 | Journeys, conversions, sources, including visits from AI assistants | Free; after consent |
| Microsoft Clarity | Recordings and heatmaps | Free; after consent |
| Google Search Console and Bing Webmaster Tools | Searches, indexing, Bing AI citations | Free |

Events sent to Google Analytics: `discuss_open`, `discuss_domain`, `discuss_send_whatsapp`, `discuss_send_email` (the main conversion), `booking_click`, `booking_done`, `case_study_view`, `scroll_story_complete`.

When someone sends by email:

1. The lead is saved in Neon (the form already does this).
2. falcon gets an email through Resend.
3. A HubSpot contact is created with the chosen domains, page, source and "how did you hear about us".
4. The visitor gets an auto-reply with the reply time and the booking link.

WhatsApp sends leave the site, so only the click is counted; those chats are logged in HubSpot by hand. Every link shared on LinkedIn, WhatsApp and directories carries UTM tags.

## Tools and access

No new plugin is needed. The connected tools cover the build: GitHub, Vercel, Figma, Neon, Resend, HubSpot, Calendly, OpenSEO and Ahrefs. What's missing is access: a Google account for Analytics, Search Console and Business Profile (linked in OpenSEO's Integrations page so the data can be read), Bing Webmaster Tools and Microsoft Clarity accounts, and DNS records on Cloudflare for verification. Spam protection uses a Neon table, so no new service is needed.

## Questionnaire for falcon

Answer in one message, item by number. Where a default is given, "default" is a fine answer.

### A. Proof

- [ ] **A1. Client projects.** For each past client project: client name (or a private description), the problem, what was built, one result, languages, links. No default.
- [ ] **A2. Permission and logos.** Which clients may be named, and their logo files. Default: stories run without names.
- [ ] **A3. Client quotes.** 2 or 3 quotes with name, role, company, photo if possible. Default: no testimonial section yet.
- [ ] **A4. Own products.** For each of the 10: is it live, does anyone use it, any real numbers. Default: all labelled "Our product" with no numbers.
- [ ] **A5. Certifications, partner programmes, awards or press.** Default: none shown.
- [ ] **A6. Reviewers.** 5 or more clients willing to leave a Google and Clutch review.

### B. Business and legal facts

- [ ] **B1. Booking.** Default: the Calendly "30 Minute Meeting" for "Book a call".
- [ ] **B2. Company name.** Legal name, registration type, GST or company number if any.
- [ ] **B3. Privacy contact.** Name and email for data requests (India's DPDP Rules). Default: falcon at hello@wtfearb.tech.
- [ ] **B4. Address.** A Hyderabad office address, or "remote, no public address".
- [ ] **B5. Founder.** Name, role, short bio, LinkedIn, year WTFearB started.
- [ ] **B6. Team.** Team size and roles. Default: "founder-led with a partner network".
- [ ] **B7. Contact details.** Confirm the WhatsApp number, which email takes new projects, working hours, reply time. Default: hello@wtfearb.tech, Monday to Saturday 10 to 7 IST, reply within 4 business hours.
- [ ] **B8. Photos and media.** Founder headshot, team or workspace photos, screenshots or recordings of work. Default: type-led design with no photos.

### C. Offer and prices

- [ ] **C1. Services.** Confirm Build, Automate, Products, Grow visibility, Support, and add other categories.
- [ ] **C2. Prices.** Starting price or range per engagement, in INR and USD. Default: timelines only.
- [ ] **C3. Payment terms.** Default: half up front, half at launch.
- [ ] **C4. Small paid first step.** One fixed-price, fixed-length starter. Default: none, free call only.

### D. Content and wording

- [ ] **D1. Hero questions.** Default: keep the six in the requirements.
- [ ] **D2. Six capabilities.** Default: keep the current names with new wording.
- [ ] **D3. "Add language".** Default: programming languages per project.
- [ ] **D4. "Personal required projects".** Default: projects for individuals.
- [ ] **D5. Who to win.** Countries, industries, company size, smallest project. Default: India, US and Europe; startups and small to mid businesses.
- [ ] **D6. Competitors.** 3 to 5 sites. Default: the six in the research report.

### E. Accounts and access

- [ ] **E1. Vercel plan.** Hobby or Pro.
- [ ] **E2. Google account** to own Analytics, Search Console and Business Profile; then link them in OpenSEO.
- [ ] **E3. HubSpot pipeline** for new leads. Default: default sales pipeline, first stage.
- [ ] **E4. Lead alert email.** Default: send from and to hello@wtfearb.tech (domain verified in Resend).
- [ ] **E5. Cloudflare DNS.** Default: falcon adds the verification records when sent.
- [ ] **E6. Bing Webmaster Tools and Microsoft Clarity** accounts. Default: Bing imports from Search Console.
- [ ] **E7. Profiles.** Clutch and GoodFirms logins, LinkedIn company page admin.

### F. Decisions

- [ ] **F1. This plan in the repo.** Done: added to the requirements pull request.
- [ ] **F2. Demo apps and GitHub organisation.** May they be renamed and cleaned up?
- [ ] **F3. Going live.** Each phase goes to production only on falcon's yes after its preview.
- [ ] **F4. Monthly AI check.** Turn on the OpenSEO tracker after launch? Default: wait until launch.
