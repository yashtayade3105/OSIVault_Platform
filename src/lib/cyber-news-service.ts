/**
 * OSIVault Enterprise Cyber Threat Intelligence Types & Client Gateway
 * All backend ingestion, RSS parsing, deduplication, NLP categorization,
 * MITRE ATT&CK mapping, and database persistence are handled 100% in
 * Python Django REST Framework (backend/news/).
 */

export type CyberSeverity = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

export type CyberCategory =
  | "Data Breach"
  | "Ransomware"
  | "Zero-Day CVE"
  | "Supply Chain"
  | "Identity & Auth"
  | "Cloud Security"
  | "Cryptographic Failure";

export interface CyberNewsItem {
  id: string;
  title: string;
  summary: string;
  fullAnalysis: string;
  category: CyberCategory;
  severity: CyberSeverity;
  reliabilityScore: number;
  source: string;
  sourceUrl: string;
  sourceType: "CISA_ALERT" | "THREAT_INTEL" | "SECURITY_WIRE" | "VULN_DATABASE" | "INCIDENT_REPORT" | "LIVE_INTERNET_FEED";
  timestamp: string;
  relativeTime: string;
  hourSlot?: string;
  ingestedAt?: string;
  isNewThisHour?: boolean;
  hourWindow: string;
  batchIndex: number;
  affectedEntities: string[];
  cve?: string;
  cvssScore?: number;
  mitreTactic: string;
  mitreId: string;
  attackVector: string;
  isLiveFeed?: boolean;
  iocs: {
    hashes?: string[];
    ips?: string[];
    domains?: string[];
  };
  osivaultDefense: {
    moduleSlug: "fields" | "audit" | "auth" | "sftp" | "tokens" | "sign" | "watch";
    moduleName: string;
    defenseMechanism: string;
    codeExample: string;
  };
}

export interface WeeklyTopThreatItem {
  id: string;
  rank: number;
  title: string;
  category: CyberCategory;
  severity: CyberSeverity;
  cvssScore: number;
  cve?: string;
  mitreId?: string;
  mitreTactic?: string;
  detectedDate: string;
  detectedDateFormatted: string;
  dateSlot?: string;
  sourceArticleUrl?: string;
  attackVector: string;
  affectedSystems: string[];
  noveltyClassification: string;
  whyAttackHappened?: string;
  dangerFactorAnalysis: string;
  marketGapAnalysis: string;
  preventionStrategies?: string[];
  solution?: {
    id: string;
    solutionTitle: string;
    targetModule: string;
    integrationStatus: string;
    feasibilityRating: number;
    architecturalSpec: string;
    pythonImplementationCode: string;
    verificationTestCode?: string;
    dateDesigned: string;
    dateDesignedFormatted: string;
    authorSystem: string;
  } | null;
}

export interface WeeklyThreatAnalysisData {
  id: string;
  weekId: string;
  weekTitle: string;
  startDate: string;
  endDate: string;
  dateRangeFormatted: string;
  dateSlotLabel?: string;
  newsJsonPath?: string;
  solutionsJsonPath?: string;
  inputArticlesGivenToAi?: number;
  hourlyCapturesCount?: number;
  isAiProcessed?: boolean;
  processedAt?: string;
  totalThreatsAnalyzed: number;
  criticalCount: number;
  zeroDaysDiscovered: number;
  meanCvss: number;
  executiveSummary: string;
  aiModelName: string;
  status: string;
  createdAt: string;
  topThreats: WeeklyTopThreatItem[];
  pipelineStatus?: {
    activeWeekId: string;
    activeDateSlot: string;
    newsJsonPath: string;
    collectedWeeklyArticles: number;
    hourlyCapturesCount: number;
    nextAiRunAt: string;
    processedWeeksCount: number;
  };
  availableWeeks?: Array<{
    week_id: string;
    week_title: string;
    date_slot_label?: string;
    start_date: string;
    end_date: string;
    input_articles_given_to_ai?: number;
    hourly_captures_count?: number;
    total_threats_analyzed: number;
    critical_count: number;
    is_ai_processed?: boolean;
    processed_at?: string | null;
    ai_model_name?: string;
    executive_summary_preview?: string;
  }>;
}

export interface HourlyNewsBatch {
  hourSlot: string;
  latestHourSlot?: string;
  hourWindowLabel: string;
  lastUpdated: string;
  nextSyncTime: string;
  secondsRemaining: number;
  sourcesCatalogCount?: number;
  newThisHourCount?: number;
  totalItems: number;
  totalStoredInDatabase?: number;
  criticalCount: number;
  highCount: number;
  liveFeedCount: number;
  news: CyberNewsItem[];
}

/**
 * Direct Client Gateway querying the Django REST Framework Backend.
 * All threat data is fetched from Django ORM & SQLite/PostgreSQL.
 */
export async function getLiveHourlyCyberNewsBatch(forceRefresh = false): Promise<HourlyNewsBatch> {
  const djangoBackendUrl = process.env.DJANGO_BACKEND_URL || "http://127.0.0.1:8000";
  try {
    const url = `${djangoBackendUrl}/api/news/${forceRefresh ? "?forceRefresh=true" : ""}`;
    const res = await fetch(url, {
      cache: "no-store",
      headers: { "x-osivault-client": "nextjs-client" },
      signal: AbortSignal.timeout(forceRefresh ? 22000 : 12000),
    });
    if (res.ok) {
      const data = await res.json();
      return {
        hourSlot: data.automation?.hourSlot || "live-slot",
        latestHourSlot: data.automation?.latestHourSlot || data.automation?.hourSlot || "live-slot",
        hourWindowLabel: data.automation?.currentWindow || "Live SOC Ingestion Window",
        lastUpdated: data.automation?.lastSync || new Date().toISOString(),
        nextSyncTime: data.automation?.nextSync || "",
        secondsRemaining: data.automation?.secondsRemaining || 3600,
        sourcesCatalogCount: data.automation?.sourcesCatalogCount || 300,
        newThisHourCount: data.counts?.newThisHourCount || 0,
        totalItems: data.counts?.totalInBatch || (data.news || []).length,
        totalStoredInDatabase: data.counts?.totalStoredInDatabase || (data.news || []).length,
        criticalCount: data.counts?.criticalCount || 0,
        highCount: data.counts?.highCount || 0,
        liveFeedCount: data.counts?.liveFeedCount || 0,
        news: data.news || [],
      };
    }
  } catch (err) {
    console.warn("[OSIVault Gateway] Django REST Framework backend query:", err);
  }

  return {
    hourSlot: "active-feed",
    hourWindowLabel: "Active Ingestion Stream",
    lastUpdated: new Date().toISOString(),
    nextSyncTime: "",
    secondsRemaining: 3600,
    totalItems: 0,
    totalStoredInDatabase: 0,
    criticalCount: 0,
    highCount: 0,
    liveFeedCount: 0,
    news: [],
  };
}

export const DEFAULT_EMPTY_BATCH: HourlyNewsBatch = {
  hourSlot: "live-slot",
  hourWindowLabel: "Live Ingestion Window",
  lastUpdated: new Date().toISOString(),
  nextSyncTime: "",
  secondsRemaining: 3600,
  totalItems: 0,
  totalStoredInDatabase: 0,
  criticalCount: 0,
  highCount: 0,
  liveFeedCount: 0,
  news: [],
};

/**
 * Synchronous initial state helper for React component mounts.
 */
export function getHourlyCyberNewsBatch(): HourlyNewsBatch {
  return DEFAULT_EMPTY_BATCH;
}
