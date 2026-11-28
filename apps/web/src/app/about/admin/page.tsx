export const dynamic = 'force-dynamic';

import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { ADMIN_COOKIE_NAME, verifyAdminToken } from '@/lib/auth/admin-auth';
import {
  getTelemetryMetrics,
  getVisitorSessionSummaries,
  getAuditLeads,
  getPortfolioProjects,
  getPricingConfigs,
  getSiteSettings,
  ensureDatabaseSeeded,
  checkDatabaseConnection,
  type TelemetryMetrics,
  type VisitorSessionSummary,
} from '@/lib/db';
import { AdminDashboardClient } from './AdminDashboardClient';

export const metadata: Metadata = {
  title: 'Engineering Command Center | WTFearB',
  description: 'Internal operations, live telemetry, lead CRM, CMS, and pricing controller.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AboutAdminPage(): Promise<React.ReactElement> {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const isAuthenticated = await verifyAdminToken(sessionToken);

  if (!isAuthenticated) {
    redirect('/about/admin/login');
  }

  let metrics: TelemetryMetrics = {
    totalVisitors: 0,
    totalSessions: 0,
    totalPageViews: 0,
    totalClicks: 0,
    totalSandboxRuns: 0,
    totalCalculatorInteractions: 0,
    totalAuditSubmissions: 0,
    recentEvents: [],
    topViewedPages: [],
    topInspectedItems: [],
    topCalculatorConfigs: [],
  };
  let sessions: VisitorSessionSummary[] = [];
  let leads: Awaited<ReturnType<typeof getAuditLeads>> = [];
  let projects: Awaited<ReturnType<typeof getPortfolioProjects>> = [];
  let pricing: Awaited<ReturnType<typeof getPricingConfigs>> = [];
  let siteSettings: Awaited<ReturnType<typeof getSiteSettings>>;
  let isLiveDatabase = false;

  try {
    await ensureDatabaseSeeded();
    isLiveDatabase = await checkDatabaseConnection();

    [metrics, sessions, leads, projects, pricing, siteSettings] = await Promise.all([
      getTelemetryMetrics(),
      getVisitorSessionSummaries(50),
      getAuditLeads(100),
      getPortfolioProjects(false),
      getPricingConfigs(false),
      getSiteSettings(),
    ]);
  } catch (err) {
    console.error('[AboutAdmin Page Data Fetch Error]', err);
    siteSettings = await getSiteSettings();
  }

  return (
    <AdminDashboardClient
      initialMetrics={metrics}
      initialSessions={sessions}
      initialLeads={leads}
      initialProjects={projects}
      initialPricing={pricing}
      initialSettings={siteSettings}
      isLiveDatabase={isLiveDatabase}
      initialSyncedAt={new Date().toISOString()}
    />
  );
}
