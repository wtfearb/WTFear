/**
 * @file Database Client & Graceful In-Memory Fallback Engine
 * @description Connects to Neon Serverless Postgres via Drizzle ORM when DATABASE_URL is set,
 * or transparently serves pre-populated seed data in-memory when DATABASE_URL is unset (build/preview safe).
 */

import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { eq, desc, asc, or, inArray, lt, sql } from 'drizzle-orm';
import * as schema from './schema';
import {
  SEED_PORTFOLIO_PROJECTS,
  SEED_PRICING_CONFIGS,
  DEFAULT_SITE_SETTINGS,
  type SiteSettings,
} from '../seed-data';
import {
  isBotUserAgent,
  isClickEventType,
  isDatacenterNetwork,
  parseDeviceSummary,
} from '../telemetry/ua-parser';

// Determine if live database credentials exist (supports DATABASE_URL or Vercel Neon POSTGRES_URL)
const databaseUrl = (process.env.DATABASE_URL || process.env.POSTGRES_URL)?.trim();
export const isDatabaseConfigured = Boolean(databaseUrl && databaseUrl.length > 0);

// Initialize Drizzle client if connection URL is present
const neonSql = isDatabaseConfigured ? neon(databaseUrl!) : null;
export const db = neonSql ? drizzle(neonSql, { schema }) : null;

export interface EnrichedActivityEvent extends schema.ActivityEvent {
  country?: string;
  city?: string;
  deviceType?: string;
  deviceSummary?: string;
  sessionToken?: string;
}

export interface VisitorSessionSummary {
  id: string;
  sessionToken: string;
  identifiedEmail: string | null;
  identifiedName: string | null;
  isReturningIdentified: boolean;
  isBot: boolean;
  networkOrg: string | null;
  outreachLead: string | null;
  outreachRef: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  country: string | null;
  city: string | null;
  deviceType: string | null;
  deviceSummary: string;
  userAgent: string | null;
  referrer: string | null;
  utmSource: string | null;
  entryPath: string;
  lastPath: string;
  pageViewsCount: number;
  clicksCount: number;
  eventsCount: number;
  startedAt: Date;
  lastSeenAt: Date;
  events: schema.ActivityEvent[];
}

function buildVisitorSessionSummary(
  s: schema.VisitorSession,
  sessionEvents: schema.ActivityEvent[],
  matchingLead?: schema.AuditLead
): VisitorSessionSummary {
  const sortedEvents = [...sessionEvents].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  const auditEvt = sortedEvents.find((e) => e.eventType === 'audit_submit');
  const auditPayload =
    auditEvt?.payloadJson && typeof auditEvt.payloadJson === 'object'
      ? (auditEvt.payloadJson as Record<string, unknown>)
      : null;
  const snap =
    matchingLead?.calculatorSnapshotJson &&
    typeof matchingLead.calculatorSnapshotJson === 'object'
      ? (matchingLead.calculatorSnapshotJson as Record<string, unknown>)
      : null;

  const identifiedEmail =
    matchingLead?.workEmail ||
    (auditPayload?.email ? String(auditPayload.email) : null);
  const identifiedName =
    (snap?.name ? String(snap.name) : null) ||
    (auditPayload?.name ? String(auditPayload.name) : null);

  let networkOrg: string | null = null;
  let eventCity: string | null = null;
  let eventRegion: string | null = null;
  let eventCountry: string | null = null;
  let outreachLead: string | null = s.utmSource?.startsWith('lead:')
    ? s.utmSource.slice(5)
    : null;
  let outreachRef: string | null = s.utmSource?.startsWith('ref:')
    ? s.utmSource.slice(4)
    : null;
  let utmMedium: string | null = null;
  let utmCampaign: string | null = null;
  let hasBotPayloadFlag = false;
  let hasDatacenterFlag = false;
  let hasEngagementSignals = false;

  for (const evt of sortedEvents) {
    if (
      evt.eventType === 'scroll_depth' ||
      evt.eventType === 'audit_submit' ||
      evt.eventType === 'sandbox_change' ||
      evt.eventType === 'calculator_change'
    ) {
      hasEngagementSignals = true;
    }

    const p =
      evt.payloadJson && typeof evt.payloadJson === 'object'
        ? (evt.payloadJson as Record<string, unknown>)
        : null;
    if (!p) continue;

    if (typeof p.networkOrg === 'string' && p.networkOrg.trim()) {
      networkOrg = p.networkOrg.trim();
    }
    if (typeof p.city === 'string' && p.city.trim()) {
      eventCity = p.city.trim();
    }
    if (typeof p.region === 'string' && p.region.trim()) {
      eventRegion = p.region.trim();
    }
    if (typeof p.country === 'string' && p.country.trim()) {
      eventCountry = p.country.trim();
    }
    if (p.isBot === true) {
      hasBotPayloadFlag = true;
    }
    if (p.isDatacenter === true) {
      hasDatacenterFlag = true;
    }

    const attr =
      p.attribution && typeof p.attribution === 'object'
        ? (p.attribution as Record<string, unknown>)
        : null;
    const candidateLead =
      (attr && typeof attr.lead === 'string' && attr.lead) ||
      (typeof p.lead === 'string' && p.lead) ||
      null;
    const candidateRef =
      (attr && typeof attr.ref === 'string' && attr.ref) ||
      (typeof p.ref === 'string' && p.ref) ||
      null;
    const candidateMedium =
      (attr && typeof attr.utmMedium === 'string' && attr.utmMedium) ||
      (typeof p.utmMedium === 'string' && p.utmMedium) ||
      null;
    const candidateCampaign =
      (attr && typeof attr.utmCampaign === 'string' && attr.utmCampaign) ||
      (typeof p.utmCampaign === 'string' && p.utmCampaign) ||
      null;

    if (candidateLead) outreachLead = candidateLead;
    if (candidateRef) outreachRef = candidateRef;
    if (candidateMedium) utmMedium = candidateMedium;
    if (candidateCampaign) utmCampaign = candidateCampaign;
  }

  const pageViewsCount = Math.max(
    s.pageViewsCount,
    sortedEvents.filter((e) => e.eventType === 'page_view').length
  );
  const clicksCount = sortedEvents.filter((e) => isClickEventType(e.eventType)).length;

  const isBot =
    isBotUserAgent(s.userAgent) ||
    hasBotPayloadFlag ||
    ((hasDatacenterFlag || isDatacenterNetwork(null, networkOrg)) &&
      clicksCount === 0 &&
      !identifiedEmail &&
      !hasEngagementSignals);

  const firstAuditTime = auditEvt
    ? new Date(auditEvt.createdAt).getTime()
    : matchingLead
    ? new Date(matchingLead.createdAt).getTime()
    : null;

  const isReturningIdentified = Boolean(
    identifiedEmail &&
      firstAuditTime !== null &&
      sortedEvents.some(
        (e) =>
          e.eventType === 'page_view' &&
          new Date(e.createdAt).getTime() - firstAuditTime > 10_000
      )
  );

  const resolvedCityLabel =
    s.city ||
    (eventCity
      ? `${eventCity}${eventRegion && eventRegion !== eventCity ? `, ${eventRegion}` : ''}`
      : eventRegion);
  const resolvedCountryLabel = s.country || eventCountry;

  return {
    id: s.id,
    sessionToken: s.sessionToken,
    identifiedEmail,
    identifiedName,
    isReturningIdentified,
    isBot,
    networkOrg,
    outreachLead,
    outreachRef,
    utmMedium,
    utmCampaign,
    country: resolvedCountryLabel,
    city: resolvedCityLabel,
    deviceType: s.deviceType,
    deviceSummary: parseDeviceSummary(s.userAgent, s.deviceType),
    userAgent: s.userAgent,
    referrer: s.referrer,
    utmSource: s.utmSource,
    entryPath: s.entryPath,
    lastPath: s.lastPath,
    pageViewsCount,
    clicksCount,
    eventsCount: sortedEvents.length,
    startedAt: s.startedAt,
    lastSeenAt: s.lastSeenAt,
    events: sortedEvents,
  };
}

export interface TelemetryMetrics {
  totalVisitors: number;
  totalSessions: number;
  totalPageViews: number;
  totalClicks: number;
  totalSandboxRuns: number;
  totalCalculatorInteractions: number;
  totalAuditSubmissions: number;
  recentEvents: EnrichedActivityEvent[];
  topViewedPages: { path: string; count: number }[];
  topInspectedItems: { label: string; count: number }[];
  topCalculatorConfigs: { label: string; count: number }[];
}

// ============================================================================
// IN-MEMORY FALLBACK STORE (Active during local builds, preview branches, and offline dev)
// ============================================================================
class InMemoryDatabase {
  private sessions = new Map<string, schema.VisitorSession>();
  private events: schema.ActivityEvent[] = [];
  private leads: schema.AuditLead[] = [];
  private projects: schema.PortfolioProject[] = [];
  private pricing: schema.PricingConfig[] = [];
  private settings: SiteSettings = { ...DEFAULT_SITE_SETTINGS };

  constructor() {
    this.seed();
  }

  private seed() {
    // Populate portfolio projects from seed data
    this.projects = SEED_PORTFOLIO_PROJECTS.map((p) => ({
      id: p.id,
      slug: p.slug,
      indexNumber: p.indexNumber,
      title: p.title,
      industry: p.industry,
      category: p.category,
      summary: p.summary,
      problem: p.problem,
      solution: p.solution,
      architectureNodesJson: p.architectureNodesJson as unknown,
      stackTags: p.stackTags as unknown,
      keyFeatures: p.keyFeatures as unknown,
      outcomesSummary: p.outcomesSummary,
      liveUrl: p.liveUrl,
      repoUrl: p.repoUrl,
      isPublished: p.isPublished,
      updatedAt: new Date(p.updatedAt),
    }));

    // Populate pricing configs from seed data
    this.pricing = SEED_PRICING_CONFIGS.map((pr) => ({
      id: pr.id,
      modelSlug: pr.modelSlug,
      title: pr.title,
      subtitle: pr.subtitle,
      baseMinUsd: pr.baseMinUsd,
      baseMaxUsd: pr.baseMaxUsd,
      defaultDurationLabel: pr.defaultDurationLabel,
      teamAllocation: pr.teamAllocation,
      deliverables: pr.deliverables as unknown,
      isPublished: pr.isPublished,
      updatedAt: new Date(pr.updatedAt),
    }));

    // Visitor sessions, activity events, and audit leads start strictly empty (zero mock/placeholder data)
    this.sessions.clear();
    this.events = [];
    this.leads = [];
  }

  // Session operations
  upsertSession(
    data: schema.NewVisitorSession,
    incrementPageView = false
  ): schema.VisitorSession {
    const existing =
      this.sessions.get(data.sessionToken) ||
      Array.from(this.sessions.values()).find((s) => s.id === data.sessionToken);
    const now = new Date();

    if (existing) {
      const updated: schema.VisitorSession = {
        ...existing,
        lastPath: data.lastPath || existing.lastPath,
        pageViewsCount: incrementPageView
          ? existing.pageViewsCount + 1
          : existing.pageViewsCount,
        lastSeenAt: now,
        country: data.country || existing.country,
        city: data.city || existing.city,
        deviceType: data.deviceType || existing.deviceType,
        userAgent: data.userAgent || existing.userAgent,
        referrer: existing.referrer || data.referrer || null,
        utmSource: data.utmSource?.startsWith('lead:')
          ? data.utmSource
          : existing.utmSource || data.utmSource || null,
      };
      this.sessions.set(existing.sessionToken, updated);
      return updated;
    }

    const created: schema.VisitorSession = {
      id: data.id || data.sessionToken || crypto.randomUUID(),
      sessionToken: data.sessionToken,
      ipHash: data.ipHash || null,
      country: data.country || null,
      city: data.city || null,
      deviceType: data.deviceType || null,
      userAgent: data.userAgent || null,
      referrer: data.referrer || null,
      utmSource: data.utmSource || null,
      entryPath: data.entryPath,
      lastPath: data.lastPath,
      pageViewsCount: incrementPageView ? 1 : data.pageViewsCount ?? 0,
      startedAt: data.startedAt ? new Date(data.startedAt) : now,
      lastSeenAt: data.lastSeenAt ? new Date(data.lastSeenAt) : now,
    };
    this.sessions.set(created.sessionToken, created);
    return created;
  }

  getSession(token: string): schema.VisitorSession | undefined {
    return (
      this.sessions.get(token) ||
      Array.from(this.sessions.values()).find((s) => s.id === token)
    );
  }

  getSessions(limit = 100): schema.VisitorSession[] {
    return Array.from(this.sessions.values())
      .sort((a, b) => b.lastSeenAt.getTime() - a.lastSeenAt.getTime())
      .slice(0, limit);
  }

  // Event operations
  recordEvent(event: schema.NewActivityEvent): schema.ActivityEvent {
    const item: schema.ActivityEvent = {
      id: event.id || crypto.randomUUID(),
      sessionId: event.sessionId,
      eventType: event.eventType,
      path: event.path,
      targetLabel: event.targetLabel || null,
      payloadJson: event.payloadJson ?? null,
      createdAt: event.createdAt ? new Date(event.createdAt) : new Date(),
    };
    this.events.unshift(item);
    return item;
  }

  getEvents(limit = 100): EnrichedActivityEvent[] {
    return this.events.slice(0, limit).map((evt) => {
      const session =
        this.sessions.get(evt.sessionId) ||
        Array.from(this.sessions.values()).find((s) => s.id === evt.sessionId);
      return {
        ...evt,
        country: session?.country || undefined,
        city: session?.city || undefined,
        deviceType: session?.deviceType || undefined,
        deviceSummary: session
          ? parseDeviceSummary(session.userAgent, session.deviceType)
          : undefined,
        sessionToken: session?.sessionToken,
      };
    });
  }

  // Lead operations
  createLead(lead: schema.NewAuditLead): schema.AuditLead {
    const item: schema.AuditLead = {
      id: lead.id || crypto.randomUUID(),
      sessionId: lead.sessionId || null,
      workEmail: lead.workEmail,
      companyDomain: lead.companyDomain || null,
      targetTimeline: lead.targetTimeline,
      bottleneckDescription: lead.bottleneckDescription,
      calculatorSnapshotJson: lead.calculatorSnapshotJson ?? null,
      leadScore: lead.leadScore ?? 0,
      qualificationTier: lead.qualificationTier,
      status: lead.status || 'NEW',
      adminNotes: lead.adminNotes || null,
      createdAt: lead.createdAt ? new Date(lead.createdAt) : new Date(),
    };
    this.leads.unshift(item);
    return item;
  }

  getLeads(limit = 100): schema.AuditLead[] {
    return [...this.leads].slice(0, limit);
  }

  updateLead(id: string, patch: { status?: string; adminNotes?: string }): schema.AuditLead | null {
    const lead = this.leads.find((l) => l.id === id);
    if (!lead) return null;
    if (patch.status !== undefined) lead.status = patch.status;
    if (patch.adminNotes !== undefined) lead.adminNotes = patch.adminNotes;
    return lead;
  }

  deleteLead(id: string): boolean {
    const idx = this.leads.findIndex((l) => l.id === id);
    if (idx >= 0) {
      this.leads.splice(idx, 1);
      return true;
    }
    return false;
  }

  // Portfolio operations
  getProjects(publishedOnly = true): schema.PortfolioProject[] {
    const list = publishedOnly ? this.projects.filter((p) => p.isPublished) : this.projects;
    return [...list].sort((a, b) => a.indexNumber - b.indexNumber);
  }

  getProjectBySlug(slug: string): schema.PortfolioProject | undefined {
    return this.projects.find((p) => p.slug === slug);
  }

  upsertProject(p: schema.NewPortfolioProject): schema.PortfolioProject {
    const existingIdx = this.projects.findIndex(
      (proj) => (p.id && proj.id === p.id) || proj.slug === p.slug
    );
    const item: schema.PortfolioProject = {
      id: p.id || crypto.randomUUID(),
      slug: p.slug,
      indexNumber: p.indexNumber ?? this.projects.length + 1,
      title: p.title,
      industry: p.industry,
      category: p.category,
      summary: p.summary,
      problem: p.problem,
      solution: p.solution,
      architectureNodesJson: p.architectureNodesJson,
      stackTags: p.stackTags,
      keyFeatures: p.keyFeatures,
      outcomesSummary: p.outcomesSummary,
      liveUrl: p.liveUrl ?? null,
      repoUrl: p.repoUrl ?? null,
      isPublished: p.isPublished ?? true,
      updatedAt: new Date(),
    };
    if (existingIdx >= 0) {
      this.projects[existingIdx] = item;
    } else {
      this.projects.push(item);
    }
    return item;
  }

  deleteProject(id: string): boolean {
    const idx = this.projects.findIndex((p) => p.id === id);
    if (idx >= 0) {
      this.projects.splice(idx, 1);
      return true;
    }
    return false;
  }

  // Pricing operations
  getPricing(publishedOnly = true): schema.PricingConfig[] {
    return publishedOnly ? this.pricing.filter((p) => p.isPublished) : this.pricing;
  }

  updatePricing(modelSlug: string, patch: Partial<schema.PricingConfig>): schema.PricingConfig | null {
    const item = this.pricing.find((pr) => pr.modelSlug === modelSlug);
    if (!item) return null;
    Object.assign(item, patch, { updatedAt: new Date() });
    return item;
  }

  // Settings
  getSettings(): SiteSettings {
    return { ...this.settings };
  }

  updateSettings(patch: Partial<SiteSettings>): SiteSettings {
    this.settings = { ...this.settings, ...patch };
    return { ...this.settings };
  }

  getMetrics(): TelemetryMetrics {
    const totalVisitors = this.sessions.size;
    let totalPageViews = 0;
    let totalClicks = 0;
    let totalSandboxRuns = 0;
    let totalCalculatorInteractions = 0;
    const totalAuditSubmissions = this.leads.length;

    const pageCountMap = new Map<string, number>();
    const labelCountMap = new Map<string, number>();
    const calcCountMap = new Map<string, number>();

    for (const evt of this.events) {
      if (evt.eventType === 'page_view') {
        totalPageViews++;
        if (evt.path) {
          pageCountMap.set(evt.path, (pageCountMap.get(evt.path) || 0) + 1);
        }
      }
      if (isClickEventType(evt.eventType)) {
        totalClicks++;
        if (evt.targetLabel) {
          labelCountMap.set(evt.targetLabel, (labelCountMap.get(evt.targetLabel) || 0) + 1);
        }
      }
      if (evt.eventType === 'sandbox_change') totalSandboxRuns++;
      if (evt.eventType === 'calculator_change') {
        totalCalculatorInteractions++;
        if (evt.targetLabel) {
          calcCountMap.set(evt.targetLabel, (calcCountMap.get(evt.targetLabel) || 0) + 1);
        }
      }
    }

    const topViewedPages = Array.from(pageCountMap.entries())
      .map(([path, count]) => ({ path, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    const topInspectedItems = Array.from(labelCountMap.entries())
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    const topCalculatorConfigs = Array.from(calcCountMap.entries())
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    return {
      totalVisitors,
      totalSessions: totalVisitors,
      totalPageViews,
      totalClicks,
      totalSandboxRuns,
      totalCalculatorInteractions,
      totalAuditSubmissions,
      recentEvents: this.getEvents(100),
      topViewedPages,
      topInspectedItems,
      topCalculatorConfigs,
    };
  }

  getSessionSummaries(limit = 50): VisitorSessionSummary[] {
    const sessionsList = this.getSessions(limit);
    return sessionsList.map((s) => {
      const sessionEvents = this.events.filter(
        (e) => e.sessionId === s.id || e.sessionId === s.sessionToken
      );
      const matchingLead = this.leads.find(
        (l) => l.sessionId === s.id || l.sessionId === s.sessionToken
      );
      return buildVisitorSessionSummary(s, sessionEvents, matchingLead);
    });
  }
}

// Global in-memory singleton for build-safe operations
const memoryStore = new InMemoryDatabase();

// ============================================================================
// IDEMPOTENT NEON POSTGRES AUTO-SEED ENGINE
// ============================================================================
let isSeededPromise: Promise<void> | null = null;

export async function ensureDatabaseSeeded(): Promise<void> {
  if (isSeededPromise) return isSeededPromise;

  isSeededPromise = (async () => {
    if (!db) return;

    try {
      // 1. Check, seed & sync canonical flagship portfolio projects
      const existingProjects = await db.select().from(schema.portfolioProjects);

      if (existingProjects.length === 0) {
        console.log('[DB] Seeding 10 Flagship Portfolio Projects to Neon DB...');
        for (const p of SEED_PORTFOLIO_PROJECTS) {
          await db
            .insert(schema.portfolioProjects)
            .values({
              id: p.id,
              slug: p.slug,
              indexNumber: p.indexNumber,
              title: p.title,
              industry: p.industry,
              category: p.category,
              summary: p.summary,
              problem: p.problem,
              solution: p.solution,
              architectureNodesJson: p.architectureNodesJson as unknown,
              stackTags: p.stackTags as unknown,
              keyFeatures: p.keyFeatures as unknown,
              outcomesSummary: p.outcomesSummary,
              liveUrl: p.liveUrl,
              repoUrl: p.repoUrl,
              isPublished: p.isPublished,
              updatedAt: new Date(p.updatedAt),
            })
            .onConflictDoNothing();
        }
      } else {
        for (const row of existingProjects) {
          const canonical = SEED_PORTFOLIO_PROJECTS.find((p) => p.id === row.id);
          if (canonical && !row.outcomesSummary.startsWith('Reference architecture')) {
            await db
              .update(schema.portfolioProjects)
              .set({
                summary: canonical.summary,
                problem: canonical.problem,
                solution: canonical.solution,
                architectureNodesJson: canonical.architectureNodesJson as unknown,
                stackTags: canonical.stackTags as unknown,
                keyFeatures: canonical.keyFeatures as unknown,
                outcomesSummary: canonical.outcomesSummary,
                updatedAt: new Date(),
              })
              .where(eq(schema.portfolioProjects.id, row.id));
          }
        }
      }

      // 2. Check & seed pricing configs
      const existingPricing = await db
        .select({ id: schema.pricingConfigs.id })
        .from(schema.pricingConfigs)
        .limit(1);

      if (existingPricing.length === 0) {
        console.log('[DB] Seeding Pricing Configs to Neon DB...');
        for (const pr of SEED_PRICING_CONFIGS) {
          await db
            .insert(schema.pricingConfigs)
            .values({
              id: pr.id,
              modelSlug: pr.modelSlug,
              title: pr.title,
              subtitle: pr.subtitle,
              baseMinUsd: pr.baseMinUsd,
              baseMaxUsd: pr.baseMaxUsd,
              defaultDurationLabel: pr.defaultDurationLabel,
              teamAllocation: pr.teamAllocation,
              deliverables: pr.deliverables as unknown,
              isPublished: pr.isPublished,
              updatedAt: new Date(pr.updatedAt),
            })
            .onConflictDoNothing();
        }
      }
    } catch (err) {
      console.warn('[DB] ensureDatabaseSeeded encountered error (using memory store fallback):', err);
    }
  })();

  return isSeededPromise;
}

export async function checkDatabaseConnection(): Promise<boolean> {
  if (!db) return false;
  try {
    await db.select({ id: schema.portfolioProjects.id }).from(schema.portfolioProjects).limit(1);
    return true;
  } catch {
    return false;
  }
}

export async function checkDatabaseHealth(): Promise<{
  status: 'connected' | 'unconfigured' | 'error';
  latencyMs?: number;
}> {
  if (!db) {
    return { status: 'unconfigured' };
  }
  const start = Date.now();
  try {
    await db.execute(sql`SELECT 1`);
    return {
      status: 'connected',
      latencyMs: Math.max(0, Date.now() - start),
    };
  } catch (err) {
    console.error('[DB Health Check Error]', err);
    return {
      status: 'error',
      latencyMs: Math.max(0, Date.now() - start),
    };
  }
}

// ============================================================================
// HIGH-LEVEL REPOSITORY API (Auto-switches between Neon Postgres and In-Memory)
// ============================================================================

export async function getPortfolioProjects(publishedOnly = true): Promise<schema.PortfolioProject[]> {
  await ensureDatabaseSeeded();
  if (db) {
    try {
      const query = publishedOnly
        ? db.select().from(schema.portfolioProjects).where(eq(schema.portfolioProjects.isPublished, true))
        : db.select().from(schema.portfolioProjects);
      const rows = await query;
      if (rows && rows.length > 0) {
        return rows.sort((a, b) => a.indexNumber - b.indexNumber);
      }
    } catch (err) {
      console.warn('[DB] Failed to query Neon portfolioProjects, falling back to in-memory store:', err);
    }
  }
  return memoryStore.getProjects(publishedOnly);
}

export async function getPortfolioProjectBySlug(slug: string): Promise<schema.PortfolioProject | null> {
  await ensureDatabaseSeeded();
  if (db) {
    try {
      const rows = await db
        .select()
        .from(schema.portfolioProjects)
        .where(eq(schema.portfolioProjects.slug, slug))
        .limit(1);
      if (rows.length > 0) return rows[0];
    } catch (err) {
      console.warn(`[DB] Failed to query project slug "${slug}", falling back to in-memory:`, err);
    }
  }
  return memoryStore.getProjectBySlug(slug) || null;
}

export async function upsertPortfolioProject(
  project: schema.NewPortfolioProject
): Promise<schema.PortfolioProject> {
  if (db) {
    try {
      const existing = await db
        .select()
        .from(schema.portfolioProjects)
        .where(eq(schema.portfolioProjects.slug, project.slug))
        .limit(1);

      if (existing.length > 0) {
        const [updated] = await db
          .update(schema.portfolioProjects)
          .set({
            ...project,
            updatedAt: new Date(),
          })
          .where(eq(schema.portfolioProjects.slug, project.slug))
          .returning();
        memoryStore.upsertProject(project);
        return updated;
      }

      const [created] = await db
        .insert(schema.portfolioProjects)
        .values({
          ...project,
          id: project.id || crypto.randomUUID(),
          updatedAt: new Date(),
        })
        .returning();
      memoryStore.upsertProject(project);
      return created;
    } catch (err) {
      console.warn('[DB] Failed to upsert project to Neon, using memory store fallback:', err);
    }
  }
  return memoryStore.upsertProject(project);
}

export async function deletePortfolioProject(id: string): Promise<boolean> {
  if (db) {
    try {
      await db.delete(schema.portfolioProjects).where(eq(schema.portfolioProjects.id, id));
    } catch (err) {
      console.warn('[DB] Failed to delete project from Neon:', err);
    }
  }
  return memoryStore.deleteProject(id);
}

export async function getPricingConfigs(publishedOnly = true): Promise<schema.PricingConfig[]> {
  await ensureDatabaseSeeded();
  if (db) {
    try {
      const query = publishedOnly
        ? db.select().from(schema.pricingConfigs).where(eq(schema.pricingConfigs.isPublished, true))
        : db.select().from(schema.pricingConfigs);
      const rows = await query;
      if (rows && rows.length > 0) return rows;
    } catch (err) {
      console.warn('[DB] Failed to query Neon pricingConfigs, falling back to in-memory store:', err);
    }
  }
  return memoryStore.getPricing(publishedOnly);
}

export async function updatePricingConfig(
  modelSlug: string,
  patch: Partial<schema.PricingConfig>
): Promise<schema.PricingConfig | null> {
  if (db) {
    try {
      const [updated] = await db
        .update(schema.pricingConfigs)
        .set({
          ...patch,
          updatedAt: new Date(),
        })
        .where(eq(schema.pricingConfigs.modelSlug, modelSlug))
        .returning();
      memoryStore.updatePricing(modelSlug, patch);
      return updated || null;
    } catch (err) {
      console.warn('[DB] Failed to update pricing config in Neon, using memory store fallback:', err);
    }
  }
  return memoryStore.updatePricing(modelSlug, patch);
}

export async function upsertVisitorSession(
  session: schema.NewVisitorSession,
  incrementPageView = false
): Promise<schema.VisitorSession> {
  if (db) {
    try {
      const existing = await db
        .select()
        .from(schema.visitorSessions)
        .where(
          or(
            eq(schema.visitorSessions.sessionToken, session.sessionToken),
            eq(schema.visitorSessions.id, session.sessionToken)
          )
        )
        .limit(1);

      if (existing.length > 0) {
        const [updated] = await db
          .update(schema.visitorSessions)
          .set({
            lastPath: session.lastPath || existing[0].lastPath,
            pageViewsCount: incrementPageView
              ? existing[0].pageViewsCount + 1
              : existing[0].pageViewsCount,
            lastSeenAt: new Date(),
            country: session.country || existing[0].country,
            city: session.city || existing[0].city,
            deviceType: session.deviceType || existing[0].deviceType,
            userAgent: session.userAgent || existing[0].userAgent,
            referrer: existing[0].referrer || session.referrer || null,
            utmSource: session.utmSource?.startsWith('lead:')
              ? session.utmSource
              : existing[0].utmSource || session.utmSource || null,
          })
          .where(eq(schema.visitorSessions.id, existing[0].id))
          .returning();
        return updated;
      }

      const canonicalId = session.id || session.sessionToken || crypto.randomUUID();
      const [created] = await db
        .insert(schema.visitorSessions)
        .values({
          ...session,
          id: canonicalId,
          pageViewsCount: incrementPageView ? 1 : (session.pageViewsCount ?? 0),
          startedAt: new Date(),
          lastSeenAt: new Date(),
        })
        .returning();
      return created;
    } catch (err) {
      console.warn('[DB] Failed to upsert session to Neon, using memory store fallback:', err);
    }
  }
  return memoryStore.upsertSession(session, incrementPageView);
}

export async function getVisitorSessions(limit = 100): Promise<schema.VisitorSession[]> {
  if (db) {
    try {
      return await db
        .select()
        .from(schema.visitorSessions)
        .orderBy(desc(schema.visitorSessions.lastSeenAt))
        .limit(limit);
    } catch (err) {
      console.warn('[DB] Failed to fetch visitor sessions from Neon:', err);
    }
  }
  return memoryStore.getSessions(limit);
}

export async function recordActivityEvent(
  event: schema.NewActivityEvent
): Promise<schema.ActivityEvent> {
  if (db) {
    try {
      const [created] = await db
        .insert(schema.activityEvents)
        .values({
          ...event,
          id: event.id || crypto.randomUUID(),
          createdAt: new Date(),
        })
        .returning();
      return created;
    } catch (err) {
      console.warn('[DB] Failed to insert activity event to Neon, using memory store fallback:', err);
    }
  }
  return memoryStore.recordEvent(event);
}

/**
 * Visit records (visitor sessions and their activity events) are kept for
 * 10 days, as the Privacy Policy says (falcon, 22 December 2026). Enquiries in
 * audit_leads are not touched here.
 */
export const VISIT_RETENTION_DAYS = 10;
const PURGE_INTERVAL_MS = 60 * 60 * 1000;
let lastPurgeAt = 0;

/** The moment before which visit records are deleted. */
export function visitRetentionCutoff(now: Date = new Date()): Date {
  return new Date(now.getTime() - VISIT_RETENTION_DAYS * 24 * 60 * 60 * 1000);
}

/**
 * Deletes visit records older than the retention period. Runs at most once an
 * hour per server instance unless forced; never throws.
 */
export async function purgeOldVisitRecords(force = false): Promise<void> {
  if (!db) return;
  const now = Date.now();
  if (!force && now - lastPurgeAt < PURGE_INTERVAL_MS) return;
  lastPurgeAt = now;
  const cutoff = visitRetentionCutoff(new Date(now));
  try {
    await db.delete(schema.activityEvents).where(lt(schema.activityEvents.createdAt, cutoff));
    // Deleting a session also deletes its remaining events (ON DELETE CASCADE).
    await db.delete(schema.visitorSessions).where(lt(schema.visitorSessions.lastSeenAt, cutoff));
  } catch (err) {
    console.warn('[DB] Failed to purge old visit records:', err);
  }
}

export async function getActivityEvents(limit = 100): Promise<EnrichedActivityEvent[]> {
  if (db) {
    try {
      const eventsRows = await db
        .select()
        .from(schema.activityEvents)
        .orderBy(desc(schema.activityEvents.createdAt))
        .limit(limit);

      if (eventsRows.length === 0) return [];

      const sessionIds = Array.from(new Set(eventsRows.map((e) => e.sessionId)));
      const sessionRows = await db
        .select()
        .from(schema.visitorSessions)
        .where(inArray(schema.visitorSessions.id, sessionIds));

      const sessionMap = new Map(sessionRows.map((s) => [s.id, s]));

      return eventsRows.map((evt) => {
        const s = sessionMap.get(evt.sessionId);
        return {
          ...evt,
          country: s?.country || undefined,
          city: s?.city || undefined,
          deviceType: s?.deviceType || undefined,
          deviceSummary: s ? parseDeviceSummary(s.userAgent, s.deviceType) : undefined,
          sessionToken: s?.sessionToken,
        };
      });
    } catch (err) {
      console.warn('[DB] Failed to fetch activity events from Neon:', err);
    }
  }
  return memoryStore.getEvents(limit);
}

export async function getTelemetryMetrics(): Promise<TelemetryMetrics> {
  if (db) {
    try {
      const [
        visitorCountRows,
        leadCountRows,
        eventTypeCounts,
        topPagesRows,
        clickLabelRows,
        topCalcsRows,
        recentEvents,
      ] = await Promise.all([
        db
          .select({ count: sql<number>`count(*)::int` })
          .from(schema.visitorSessions),
        db
          .select({ count: sql<number>`count(*)::int` })
          .from(schema.auditLeads),
        db
          .select({
            eventType: schema.activityEvents.eventType,
            count: sql<number>`count(*)::int`,
          })
          .from(schema.activityEvents)
          .groupBy(schema.activityEvents.eventType),
        db
          .select({
            path: schema.activityEvents.path,
            count: sql<number>`count(*)::int`,
          })
          .from(schema.activityEvents)
          .where(eq(schema.activityEvents.eventType, 'page_view'))
          .groupBy(schema.activityEvents.path)
          .orderBy(desc(sql`count(*)`))
          .limit(5),
        db
          .select({
            label: schema.activityEvents.targetLabel,
            count: sql<number>`count(*)::int`,
          })
          .from(schema.activityEvents)
          .where(
            inArray(schema.activityEvents.eventType, [
              'cta_click',
              'nav_click',
              'element_click',
              'project_click',
              'blueprint_inspect',
              'modal_open',
              'email_copy',
            ])
          )
          .groupBy(schema.activityEvents.targetLabel)
          .orderBy(desc(sql`count(*)`))
          .limit(5),
        db
          .select({
            label: schema.activityEvents.targetLabel,
            count: sql<number>`count(*)::int`,
          })
          .from(schema.activityEvents)
          .where(eq(schema.activityEvents.eventType, 'calculator_change'))
          .groupBy(schema.activityEvents.targetLabel)
          .orderBy(desc(sql`count(*)`))
          .limit(5),
        getActivityEvents(100),
      ]);

      const totalVisitors = visitorCountRows[0]?.count ?? 0;
      const totalAuditSubmissions = leadCountRows[0]?.count ?? 0;

      let totalPageViews = 0;
      let totalClicks = 0;
      let totalSandboxRuns = 0;
      let totalCalculatorInteractions = 0;

      for (const row of eventTypeCounts) {
        if (row.eventType === 'page_view') totalPageViews += row.count;
        if (isClickEventType(row.eventType)) totalClicks += row.count;
        if (row.eventType === 'sandbox_change') totalSandboxRuns += row.count;
        if (row.eventType === 'calculator_change')
          totalCalculatorInteractions += row.count;
      }

      return {
        totalVisitors,
        totalSessions: totalVisitors,
        totalPageViews,
        totalClicks,
        totalSandboxRuns,
        totalCalculatorInteractions,
        totalAuditSubmissions,
        recentEvents,
        topViewedPages: topPagesRows.map((r) => ({
          path: r.path,
          count: r.count,
        })),
        topInspectedItems: clickLabelRows
          .filter((r) => Boolean(r.label))
          .map((r) => ({
            label: String(r.label),
            count: r.count,
          })),
        topCalculatorConfigs: topCalcsRows
          .filter((r) => Boolean(r.label))
          .map((r) => ({
            label: String(r.label),
            count: r.count,
          })),
      };
    } catch (err) {
      console.warn('[DB] Failed to fetch Neon telemetry metrics, falling back:', err);
    }
  }
  return memoryStore.getMetrics();
}

export async function getVisitorSessionSummaries(
  limit = 50
): Promise<VisitorSessionSummary[]> {
  if (db) {
    try {
      const sessionsList = await db
        .select()
        .from(schema.visitorSessions)
        .orderBy(desc(schema.visitorSessions.lastSeenAt))
        .limit(limit);

      if (sessionsList.length === 0) return [];

      const sessionIds = sessionsList.map((s) => s.id);
      const [eventsList, leadsList] = await Promise.all([
        db
          .select()
          .from(schema.activityEvents)
          .where(inArray(schema.activityEvents.sessionId, sessionIds))
          .orderBy(asc(schema.activityEvents.createdAt)),
        db
          .select()
          .from(schema.auditLeads)
          .orderBy(desc(schema.auditLeads.createdAt))
          .limit(200),
      ]);

      return sessionsList.map((s) => {
        const sessionEvents = eventsList.filter((e) => e.sessionId === s.id);
        const matchingLead = leadsList.find(
          (l) => l.sessionId === s.id || l.sessionId === s.sessionToken
        );
        return buildVisitorSessionSummary(s, sessionEvents, matchingLead);
      });
    } catch (err) {
      console.warn('[DB] Failed to fetch visitor session summaries from Neon:', err);
    }
  }
  return memoryStore.getSessionSummaries(limit);
}

/**
 * Saves a lead and says whether it reached Neon (durable) or only this
 * instance's memory, which a restart loses.
 */
export async function saveAuditLead(
  lead: schema.NewAuditLead
): Promise<{ lead: schema.AuditLead; durable: boolean }> {
  if (db) {
    try {
      const [created] = await db
        .insert(schema.auditLeads)
        .values({
          ...lead,
          id: lead.id || crypto.randomUUID(),
          createdAt: new Date(),
        })
        .returning();
      return { lead: created, durable: true };
    } catch (err) {
      console.warn('[DB] Failed to persist audit lead to Neon, using memory store fallback:', err);
    }
  }
  return { lead: memoryStore.createLead(lead), durable: false };
}

export async function createAuditLead(lead: schema.NewAuditLead): Promise<schema.AuditLead> {
  return (await saveAuditLead(lead)).lead;
}

export async function getAuditLeads(limit = 100): Promise<schema.AuditLead[]> {
  if (db) {
    try {
      return await db
        .select()
        .from(schema.auditLeads)
        .orderBy(desc(schema.auditLeads.createdAt))
        .limit(limit);
    } catch (err) {
      console.warn('[DB] Failed to fetch audit leads from Neon:', err);
    }
  }
  return memoryStore.getLeads(limit);
}

export async function updateAuditLead(
  id: string,
  patch: { status?: string; adminNotes?: string }
): Promise<schema.AuditLead | null> {
  if (db) {
    try {
      const [updated] = await db
        .update(schema.auditLeads)
        .set(patch)
        .where(eq(schema.auditLeads.id, id))
        .returning();
      memoryStore.updateLead(id, patch);
      return updated || null;
    } catch (err) {
      console.warn('[DB] Failed to update audit lead in Neon, using memory store fallback:', err);
    }
  }
  return memoryStore.updateLead(id, patch);
}

export async function deleteAuditLead(id: string): Promise<boolean> {
  if (db) {
    try {
      await db.delete(schema.auditLeads).where(eq(schema.auditLeads.id, id));
    } catch (err) {
      console.warn('[DB] Failed to delete audit lead in Neon:', err);
    }
  }
  return memoryStore.deleteLead(id);
}

export async function getSiteSettings(): Promise<SiteSettings> {
  return memoryStore.getSettings();
}

export async function updateSiteSettings(patch: Partial<SiteSettings>): Promise<SiteSettings> {
  return memoryStore.updateSettings(patch);
}

export async function setPortfolioDisplayMode(
  mode: 'showcase_10_projects' | 'coming_soon_empty_state'
): Promise<SiteSettings> {
  return memoryStore.updateSettings({ portfolioDisplayMode: mode });
}
