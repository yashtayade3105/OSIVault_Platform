"use client";

import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  Shield,
  ShieldAlert,
  ExternalLink,
  Search,
  CheckCircle2,
  Copy,
  Database,
  X,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  BookOpen,
  LayoutGrid,
  List,
  Flame,
  Code2,
  Sparkles,
  Bookmark,
  Download,
  ArrowUpDown,
  Globe,
} from "lucide-react";
import {
  WeeklyThreatAnalysisData,
  CyberNewsItem,
  CyberCategory,
  CyberSeverity,
  HourlyNewsBatch,
  getHourlyCyberNewsBatch,
} from "@/lib/cyber-news-service";
import {
  buildEnrichedCyberArticle,
  CyberArticleDetails,
} from "@/lib/cyber-article-engine";
import CyberWireTelemetryDeck from "./CyberWireTelemetryDeck";
import {
  CATEGORIES,
  SEVERITIES,
  SOURCE_FILTERS,
  SourceFilter,
  CATEGORY_META,
  matchesSourceFilter,
  getSeverityBadgeClass,
} from "./cyber-wire-constants";
import type { DossierReaderTab } from "./ThreatDossierModal";

const ThreatDossierModal = dynamic(() => import("./ThreatDossierModal"), {
  ssr: false,
});

const WeeklyAnalysisHub = dynamic(() => import("./WeeklyAnalysisHub"), {
  ssr: false,
  loading: () => (
    <div className="rounded-3xl bg-white border border-slate-200 p-12 text-center font-mono text-sm text-indigo-700 animate-pulse shadow-lg">
      Loading Weekly AI Threat Synthesis &amp; OSIVault Architectural Blueprints...
    </div>
  ),
});

function getNextLocalHourEpochMs(nowMs = Date.now()): number {
  const d = new Date(nowMs);
  d.setHours(d.getHours() + 1, 0, 0, 0);
  return d.getTime();
}

interface CyberSecurityNewsWireProps {
  initialBatch?: HourlyNewsBatch;
  compactMode?: boolean;
  className?: string;
  defaultTab?: "wire" | "weekly";
}

export default function CyberSecurityNewsWire({
  initialBatch,
  compactMode = false,
  className = "",
  defaultTab = "wire",
}: CyberSecurityNewsWireProps) {
  const [primaryTab, setPrimaryTab] = useState<"wire" | "weekly">(() => defaultTab || "wire");

  useEffect(() => {
    if (defaultTab) {
      setPrimaryTab(defaultTab);
    }
  }, [defaultTab]);

  const [viewArchive, setViewArchive] = useState(true);
  const [weeklyData, setWeeklyData] = useState<WeeklyThreatAnalysisData | null>(null);
  const [isWeeklyLoading, setIsWeeklyLoading] = useState(false);

  const [batchData, setBatchData] = useState<HourlyNewsBatch>(
    () => initialBatch || getHourlyCyberNewsBatch()
  );
  const [selectedCategory, setSelectedCategory] = useState<"All" | CyberCategory>("All");
  const [selectedSeverity, setSelectedSeverity] = useState<"All" | CyberSeverity>("All");
  const [selectedSource, setSelectedSource] = useState<SourceFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(() => {
    return initialBatch?.secondsRemaining || getHourlyCyberNewsBatch().secondsRemaining;
  });

  // Modal Article Reader State
  const [selectedItemForModal, setSelectedItemForModal] = useState<CyberNewsItem | null>(null);
  const [readerActiveTab, setReaderActiveTab] = useState<DossierReaderTab>("overview");
  const [readerFontSize, setReaderFontSize] = useState<"normal" | "large">("normal");
  const [scrollProgress, setScrollProgress] = useState(0);

  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const [copiedBriefing, setCopiedBriefing] = useState(false);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [autoFetchPill, setAutoFetchPill] = useState<string | null>(null);
  const [syncStatus, setSyncStatus] = useState<"live" | "syncing" | "retrying">("live");
  const [newArrivalsCount, setNewArrivalsCount] = useState<number>(0);

  const [viewMode, setViewMode] = useState<"grid" | "feed">("grid");
  const [sortBy, setSortBy] = useState<"newest" | "cvss" | "severity">("newest");

  const [pinnedIds, setPinnedIds] = useState<string[]>([]);
  const [showPinnedOnly, setShowPinnedOnly] = useState(false);

  const [leadCardTab, setLeadCardTab] = useState<"summary" | "code">("summary");

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(60);

  const gridTopRef = useRef<HTMLDivElement>(null);
  const modalScrollRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  // Wall-clock sync targets & retry/race-condition guards (resilient across tab sleep & blips)
  const viewArchiveRef = useRef<boolean>(true);
  const requestSeqRef = useRef<number>(0);
  const isForceInFlightRef = useRef<boolean>(false);
  const lastSuccessAtRef = useRef<number>(Date.now());
  const retryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const newArrivalsTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const knownArticleIdsRef = useRef<Set<string>>(
    new Set((initialBatch?.news || []).map((n) => n.id))
  );
  const nextSyncTargetMsRef = useRef<number>(getNextLocalHourEpochMs());

  useEffect(() => {
    viewArchiveRef.current = viewArchive;
  }, [viewArchive]);

  useEffect(() => {
    setIsMounted(true);
    try {
      const saved = window.localStorage.getItem("osivault_pinned_threats");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setPinnedIds(parsed);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const togglePinThreat = useCallback((id: string) => {
    setPinnedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem("osivault_pinned_threats", JSON.stringify(next));
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (selectedItemForModal) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "unset";
      };
    }
    document.body.style.overflow = "unset";
  }, [selectedItemForModal]);

  const handleModalScroll = () => {
    if (modalScrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = modalScrollRef.current;
      const totalScroll = scrollHeight - clientHeight;
      if (totalScroll > 0) {
        setScrollProgress(Math.min(100, Math.round((scrollTop / totalScroll) * 100)));
      }
    }
  };

  const fetchLatestBatch = useCallback(
    async (isSilent = false, isForce = false, loadAll = false, retryAttempt = 0) => {
      // Do not let background 45s silent polls collide with an active hourly force refresh
      if (!isForce && isForceInFlightRef.current) {
        return;
      }

      if (retryTimerRef.current) {
        clearTimeout(retryTimerRef.current);
        retryTimerRef.current = null;
      }

      const seq = ++requestSeqRef.current;
      if (isForce) {
        isForceInFlightRef.current = true;
        setSyncStatus("syncing");
      }
      if (!isSilent) setIsRefreshing(true);

      try {
        let url = isForce ? "/api/news?forceRefresh=true" : "/api/news";
        if (loadAll) {
          url += (url.includes("?") ? "&" : "?") + "all=true";
        }

        const res = await fetch(url, { cache: "no-store" });
        if (seq !== requestSeqRef.current) return;

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();
        if (seq !== requestSeqRef.current) return;

        if (data.news && Array.isArray(data.news)) {
          const incomingList: CyberNewsItem[] = data.news;

          // Detect newly surfaced articles for live visual confirmation
          if (knownArticleIdsRef.current.size > 0) {
            const added = incomingList.filter((item) => !knownArticleIdsRef.current.has(item.id));
            if (added.length > 0) {
              setNewArrivalsCount(added.length);
              if (newArrivalsTimerRef.current) clearTimeout(newArrivalsTimerRef.current);
              newArrivalsTimerRef.current = setTimeout(() => setNewArrivalsCount(0), 15000);
            }
          }
          for (const item of incomingList) {
            knownArticleIdsRef.current.add(item.id);
          }

          setBatchData((prev) => ({
            ...prev,
            news: incomingList,
            totalItems: data.counts?.totalInBatch ?? incomingList.length,
            totalStoredInDatabase:
              data.counts?.totalStoredInDatabase ?? (prev.totalStoredInDatabase || incomingList.length),
            criticalCount: data.counts?.criticalCount ?? 0,
            highCount: data.counts?.highCount ?? 0,
            liveFeedCount: data.counts?.liveFeedCount ?? 0,
            newThisHourCount:
              data.counts?.newThisHourCount ?? incomingList.filter((n) => n.isNewThisHour).length,
            sourcesCatalogCount:
              data.automation?.sourcesCatalogCount ?? prev.sourcesCatalogCount,
            latestHourSlot: data.automation?.latestHourSlot || prev.latestHourSlot,
            hourWindowLabel: data.automation?.currentWindow || prev.hourWindowLabel,
            hourSlot: data.automation?.hourSlot || prev.hourSlot,
            nextSyncTime: data.automation?.nextSync || prev.nextSyncTime,
          }));

          // Keep countdown locked to the user's local top-of-hour (:00:00) so hourly drops match local clock
          const nowEpoch = Date.now();
          if (nextSyncTargetMsRef.current <= nowEpoch) {
            nextSyncTargetMsRef.current = getNextLocalHourEpochMs(nowEpoch);
          }
          setSecondsRemaining(
            Math.max(1, Math.ceil((nextSyncTargetMsRef.current - nowEpoch) / 1000))
          );

          lastSuccessAtRef.current = Date.now();
          setSyncStatus("live");
          const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
          setAutoFetchPill(`Live (${nowStr})`);
        }
      } catch {
        // Automatic exponential backoff retry (4s -> 10s -> 20s) so transient blips never break hourly drops
        if (retryAttempt < 3) {
          const backoffMs = retryAttempt === 0 ? 4000 : retryAttempt === 1 ? 10000 : 20000;
          setSyncStatus("retrying");
          retryTimerRef.current = setTimeout(() => {
            fetchLatestBatch(true, isForce, viewArchiveRef.current, retryAttempt + 1);
          }, backoffMs);
        } else {
          setSyncStatus("live");
        }
      } finally {
        if (isForce) {
          isForceInFlightRef.current = false;
        }
        if (!isSilent) setIsRefreshing(false);
      }
    },
    []
  );

  const fetchWeeklyData = useCallback(async (weekId?: string) => {
    setIsWeeklyLoading(true);
    try {
      const url = weekId ? `/api/news/weekly?weekId=${encodeURIComponent(weekId)}` : "/api/news/weekly";
      const res = await fetch(url, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setWeeklyData(data);
      }
    } catch (e) {
      console.error("Failed to load weekly analysis", e);
    } finally {
      setIsWeeklyLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWeeklyData();
  }, [fetchWeeklyData]);

  useEffect(() => {
    fetchLatestBatch(true, false, viewArchiveRef.current);
    return () => {
      if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
      if (newArrivalsTimerRef.current) clearTimeout(newArrivalsTimerRef.current);
    };
  }, [fetchLatestBatch]);

  // Wall-clock synchronized 1s timer: immune to Chrome background tab throttling
  useEffect(() => {
    const syncClockAndCheckRollover = () => {
      const nowMs = Date.now();
      const remaining = Math.max(0, Math.ceil((nextSyncTargetMsRef.current - nowMs) / 1000));
      setSecondsRemaining(remaining);

      if (remaining === 0) {
        // Advance target to next exact local hour (:00:00) cleanly
        nextSyncTargetMsRef.current = getNextLocalHourEpochMs(nowMs + 5000);
        fetchLatestBatch(true, true, viewArchiveRef.current);
        fetchWeeklyData();
      }
    };

    const timer = setInterval(syncClockAndCheckRollover, 1000);

    // Immediate catch-up when tab wakes up, window regains focus, or internet reconnects
    const handleWakeUp = () => {
      if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
      const nowMs = Date.now();
      if (nowMs >= nextSyncTargetMsRef.current) {
        syncClockAndCheckRollover();
      } else if (nowMs - lastSuccessAtRef.current > 45000) {
        fetchLatestBatch(true, false, viewArchiveRef.current);
      }
    };

    document.addEventListener("visibilitychange", handleWakeUp);
    window.addEventListener("focus", handleWakeUp);
    window.addEventListener("online", handleWakeUp);

    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", handleWakeUp);
      window.removeEventListener("focus", handleWakeUp);
      window.removeEventListener("online", handleWakeUp);
    };
  }, [fetchLatestBatch, fetchWeeklyData]);

  // Periodic background DB sync every 45s while tab stays active
  useEffect(() => {
    const periodicSync = setInterval(() => {
      fetchLatestBatch(true, false, viewArchiveRef.current);
    }, 45 * 1000);
    return () => clearInterval(periodicSync);
  }, [fetchLatestBatch]);

  const meanCvss = useMemo(() => {
    const scores = batchData.news
      .map((n) => n.cvssScore)
      .filter((s): s is number => typeof s === "number");
    if (scores.length === 0) return "9.0";
    return (scores.reduce((sum, val) => sum + val, 0) / scores.length).toFixed(1);
  }, [batchData.news]);

  const defconState = useMemo(() => {
    const crit = batchData.criticalCount || 0;
    if (crit >= 10) return { level: 2, label: "2 ELEVATED", tone: "text-rose-700" };
    if (crit >= 4) return { level: 3, label: "3 GUARD", tone: "text-amber-700" };
    return { level: 4, label: "4 WATCH", tone: "text-emerald-700" };
  }, [batchData.criticalCount]);

  const sourceCounts = useMemo(() => {
    const counts: Record<SourceFilter, number> = {
      All: batchData.news.length,
      "CISA KEV": 0,
      "CISA Advisories": 0,
      "The Hacker News": 0,
      BleepingComputer: 0,
      SecurityWeek: 0,
      "Dark Reading": 0,
      "Global Threat Feeds": 0,
    };
    for (const item of batchData.news) {
      for (const srcOpt of SOURCE_FILTERS) {
        if (srcOpt.id !== "All" && matchesSourceFilter(item, srcOpt.id)) {
          counts[srcOpt.id] += 1;
        }
      }
    }
    return counts;
  }, [batchData.news]);

  const sortedAndFilteredNews = useMemo(() => {
    const severityWeight: Record<string, number> = {
      CRITICAL: 4,
      HIGH: 3,
      MEDIUM: 2,
      LOW: 1,
    };

    const filtered = batchData.news.filter((item) => {
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesSeverity = selectedSeverity === "All" || item.severity === selectedSeverity;
      const matchesSource = matchesSourceFilter(item, selectedSource);
      const matchesPinned = !showPinnedOnly || pinnedIds.includes(item.id);
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q) ||
        (item.cve && item.cve.toLowerCase().includes(q)) ||
        item.affectedEntities.some((e) => e.toLowerCase().includes(q)) ||
        item.osivaultDefense.defenseMechanism.toLowerCase().includes(q);

      return matchesCategory && matchesSeverity && matchesSource && matchesPinned && matchesSearch;
    });

    return filtered.sort((a, b) => {
      if (sortBy === "cvss") {
        return (b.cvssScore || 0) - (a.cvssScore || 0);
      }
      if (sortBy === "severity") {
        const diff = (severityWeight[b.severity] || 0) - (severityWeight[a.severity] || 0);
        if (diff !== 0) return diff;
      }
      // Gmail-style inbox ordering: newest hour drop pinned at top, then newest published article -> ingestedAt
      const newDiff = (b.isNewThisHour ? 1 : 0) - (a.isNewThisHour ? 1 : 0);
      if (newDiff !== 0) return newDiff;
      const slotA = a.hourSlot || "";
      const slotB = b.hourSlot || "";
      if (slotA !== slotB) return slotB.localeCompare(slotA);
      const pubDiff = new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
      if (pubDiff !== 0) return pubDiff;
      return new Date(b.ingestedAt || b.timestamp).getTime() - new Date(a.ingestedAt || a.timestamp).getTime();
    });
  }, [
    batchData.news,
    selectedCategory,
    selectedSeverity,
    selectedSource,
    showPinnedOnly,
    pinnedIds,
    searchQuery,
    sortBy,
  ]);

  const resetAllFilters = useCallback(() => {
    setSelectedCategory("All");
    setSelectedSeverity("All");
    setSelectedSource("All");
    setSearchQuery("");
    setShowPinnedOnly(false);
  }, []);

  const hasActiveFilters =
    selectedCategory !== "All" ||
    selectedSeverity !== "All" ||
    selectedSource !== "All" ||
    searchQuery.trim().length > 0 ||
    showPinnedOnly;

  const handleExportIntel = useCallback(() => {
    try {
      const exportPayload = {
        exportedAt: new Date().toISOString(),
        engine: "OSIVault Cyber Threat Intelligence Wire",
        hourSlot: batchData.hourSlot,
        totalExported: sortedAndFilteredNews.length,
        incidents: sortedAndFilteredNews.map((item) => ({
          id: item.id,
          title: item.title,
          severity: item.severity,
          category: item.category,
          cve: item.cve || null,
          cvssScore: item.cvssScore || null,
          mitreId: item.mitreId,
          mitreTactic: item.mitreTactic,
          source: item.source,
          sourceUrl: item.sourceUrl,
          publishedAt: item.timestamp,
          affectedEntities: item.affectedEntities,
          iocs: item.iocs,
          osivaultMitigation: item.osivaultDefense,
        })),
      };
      const blob = new Blob([JSON.stringify(exportPayload, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `osivault-threat-intel-${batchData.hourSlot || "live"}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      // Ignore export environment restrictions
    }
  }, [batchData.hourSlot, sortedAndFilteredNews]);

  const currentModalIndex = useMemo(() => {
    if (!selectedItemForModal) return -1;
    return sortedAndFilteredNews.findIndex((n) => n.id === selectedItemForModal.id);
  }, [selectedItemForModal, sortedAndFilteredNews]);

  const handlePrevArticle = useCallback(() => {
    if (currentModalIndex > 0) {
      setSelectedItemForModal(sortedAndFilteredNews[currentModalIndex - 1]);
      setReaderActiveTab("overview");
      setScrollProgress(0);
      if (modalScrollRef.current) {
        modalScrollRef.current.scrollTop = 0;
      }
    }
  }, [currentModalIndex, sortedAndFilteredNews]);

  const handleNextArticle = useCallback(() => {
    if (currentModalIndex !== -1 && currentModalIndex < sortedAndFilteredNews.length - 1) {
      setSelectedItemForModal(sortedAndFilteredNews[currentModalIndex + 1]);
      setReaderActiveTab("overview");
      setScrollProgress(0);
      if (modalScrollRef.current) {
        modalScrollRef.current.scrollTop = 0;
      }
    }
  }, [currentModalIndex, sortedAndFilteredNews]);

  useEffect(() => {
    if (!selectedItemForModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItemForModal(null);
      } else if (e.key === "ArrowLeft") {
        handlePrevArticle();
      } else if (e.key === "ArrowRight") {
        handleNextArticle();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItemForModal, handlePrevArticle, handleNextArticle]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of batchData.news) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, [batchData.news]);

  const featuredItem = useMemo(() => {
    if (sortedAndFilteredNews.length === 0) return null;
    if (hasActiveFilters) {
      return sortedAndFilteredNews[0];
    }
    const newHourCritical = sortedAndFilteredNews.find(
      (n) => n.isNewThisHour && n.severity === "CRITICAL"
    );
    if (newHourCritical) return newHourCritical;
    const newHourFirst = sortedAndFilteredNews.find((n) => n.isNewThisHour);
    if (newHourFirst) return newHourFirst;
    const latestCritical = sortedAndFilteredNews.find((n) => n.severity === "CRITICAL");
    return latestCritical || sortedAndFilteredNews[0];
  }, [sortedAndFilteredNews, hasActiveFilters]);

  const gridNewsList = useMemo(() => {
    return sortedAndFilteredNews;
  }, [sortedAndFilteredNews]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedSeverity, selectedSource, searchQuery, itemsPerPage, showPinnedOnly, sortBy]);

  const totalPages = Math.max(1, Math.ceil(gridNewsList.length / itemsPerPage));
  const validCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (validCurrentPage - 1) * itemsPerPage;
  const paginatedItems = gridNewsList.slice(startIndex, startIndex + itemsPerPage);

  const groupedPaginatedDrops = useMemo(() => {
    if (sortBy !== "newest") {
      return [
        {
          slot: "sorted-view",
          label: `Sorted by ${sortBy.toUpperCase()}`,
          isNew: false,
          items: paginatedItems,
        },
      ];
    }
    const groups: { slot: string; label: string; isNew: boolean; items: CyberNewsItem[] }[] = [];
    const bySlot = new Map<
      string,
      { slot: string; label: string; isNew: boolean; items: CyberNewsItem[] }
    >();
    for (const item of paginatedItems) {
      const slotKey = item.hourSlot || "archive";
      const existingGroup = bySlot.get(slotKey);
      if (existingGroup) {
        existingGroup.items.push(item);
      } else {
        const grp = {
          slot: slotKey,
          label: item.hourWindow || item.hourSlot || "Archived Hourly Batch",
          isNew: Boolean(item.isNewThisHour),
          items: [item],
        };
        bySlot.set(slotKey, grp);
        groups.push(grp);
      }
    }
    return groups;
  }, [paginatedItems, sortBy]);

  const paginationPages = useMemo<(number | "...")[]>(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, idx) => idx + 1);
    }
    const pages: (number | "...")[] = [1];
    if (validCurrentPage > 3) pages.push("...");
    const start = Math.max(2, validCurrentPage - 1);
    const end = Math.min(totalPages - 1, validCurrentPage + 1);
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    if (validCurrentPage < totalPages - 2) pages.push("...");
    pages.push(totalPages);
    return pages;
  }, [totalPages, validCurrentPage]);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    if (gridTopRef.current) {
      gridTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2500);
  };

  const handleOpenArticle = (item: CyberNewsItem) => {
    setSelectedItemForModal(item);
    setReaderActiveTab("overview");
    setScrollProgress(0);
  };

  const enrichedArticle: CyberArticleDetails | null = useMemo(() => {
    if (!selectedItemForModal) return null;
    return buildEnrichedCyberArticle(selectedItemForModal);
  }, [selectedItemForModal]);

  const handleCopyBriefing = () => {
    if (!selectedItemForModal || !enrichedArticle) return;
    const briefingText = `# ${selectedItemForModal.title}
Threat Classification: ${selectedItemForModal.severity} | Category: ${selectedItemForModal.category}
Source: ${selectedItemForModal.source} | Date: ${enrichedArticle.publishedDateFormatted}
CVE: ${selectedItemForModal.cve || "N/A"} | CVSS: ${selectedItemForModal.cvssScore || "N/A"}

## Executive Threat Assessment
${enrichedArticle.executiveAssessment}

## Key Takeaways
${enrichedArticle.keyTakeaways.map((t) => `- ${t}`).join("\n")}

## OSIVault Zero-Trust Neutralization
Module: ${selectedItemForModal.osivaultDefense.moduleName}
Mechanism: ${selectedItemForModal.osivaultDefense.defenseMechanism}

\`\`\`python
${selectedItemForModal.osivaultDefense.codeExample}
\`\`\`
Official Advisory: ${selectedItemForModal.sourceUrl}
`;
    navigator.clipboard.writeText(briefingText);
    setCopiedBriefing(true);
    setTimeout(() => setCopiedBriefing(false), 2500);
  };

  return (
    <div className={`w-full ${className}`}>
      {/* 0. PRIMARY NEWSROOM BROADCAST & WEEKLY AI SYNTHESIS SWITCHER */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white border border-slate-200 shadow-md overflow-x-auto scrollbar-none">
          <button
            onClick={() => setPrimaryTab("wire")}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-mono font-bold transition flex items-center gap-2.5 whitespace-nowrap shrink-0 ${
              primaryTab === "wire"
                ? "bg-gradient-to-r from-indigo-600 via-indigo-700 to-blue-600 text-white shadow-md shadow-indigo-500/25"
                : "text-slate-700 hover:text-slate-950 hover:bg-slate-100"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>LIVE THREAT WIRE (Hourly Drops)</span>
          </button>

          <button
            onClick={() => setPrimaryTab("weekly")}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-mono font-bold transition flex items-center gap-2.5 whitespace-nowrap shrink-0 ${
              primaryTab === "weekly"
                ? "bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 text-white shadow-md shadow-rose-500/25"
                : "text-slate-700 hover:text-slate-950 hover:bg-slate-100"
            }`}
          >
            <Sparkles
              className={`w-4 h-4 ${
                primaryTab === "weekly" ? "text-amber-300" : "text-amber-600"
              }`}
            />
            <span>WEEKLY AI ANALYSIS &amp; OSIVAULT SOLUTIONS</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-black border hidden lg:inline shadow-2xs ${
                primaryTab === "weekly"
                  ? "bg-white/20 text-white border-white/30"
                  : "bg-rose-100 text-rose-800 border-rose-200"
              }`}
            >
              Top 20 Reports
            </span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <button
            onClick={() => {
              const nextMode = !viewArchive;
              setViewArchive(nextMode);
              fetchLatestBatch(false, false, nextMode);
            }}
            className={`px-4 py-2.5 rounded-xl border font-bold transition flex items-center gap-2 shadow-xs ${
              viewArchive
                ? "bg-gradient-to-r from-indigo-600 to-cyan-600 text-white border-indigo-600 shadow-md shadow-indigo-500/20"
                : "bg-white text-slate-800 hover:text-indigo-700 border-slate-200 hover:border-indigo-300"
            }`}
            title="Toggle between standard DB inbox stream and deep full archive (up to 2,500 stored threats)"
          >
            <Database className={`w-3.5 h-3.5 ${viewArchive ? "text-cyan-200" : "text-indigo-600"}`} />
            <span>
              {viewArchive
                ? `All DB Inbox (${batchData.totalItems} / ${batchData.totalStoredInDatabase || batchData.totalItems} Threats)`
                : `Recent Feed (${batchData.totalItems}) • Load All ${batchData.totalStoredInDatabase || 160}+ in DB`}
            </span>
          </button>

          <button
            onClick={handleExportIntel}
            className="px-3.5 py-2.5 rounded-xl bg-white hover:bg-indigo-50 text-slate-800 hover:text-indigo-700 border border-slate-200 hover:border-indigo-300 font-bold transition flex items-center gap-1.5 shadow-xs"
            title="Export current filtered threat intelligence batch as JSON briefing"
          >
            <Download className="w-3.5 h-3.5 text-indigo-600" />
            <span className="hidden sm:inline">Export Intel</span>
          </button>
        </div>
      </div>

      {primaryTab === "weekly" ? (
        <WeeklyAnalysisHub
          data={weeklyData}
          isLoading={isWeeklyLoading}
          onRefresh={() => fetchWeeklyData()}
          onSelectWeek={(w) => fetchWeeklyData(w)}
        />
      ) : (
        <>
          {/* 1. INTEGRATED EXECUTIVE THREAT TELEMETRY & COMMAND DECK */}
          <CyberWireTelemetryDeck
            batchData={batchData}
            categoryCounts={categoryCounts}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            selectedSource={selectedSource}
            onSelectSource={setSelectedSource}
            isMounted={isMounted}
            autoFetchPill={autoFetchPill}
            syncStatus={syncStatus}
            newArrivalsCount={newArrivalsCount}
            secondsRemaining={secondsRemaining}
            isRefreshing={isRefreshing}
            viewArchive={viewArchive}
            meanCvss={meanCvss}
            defconState={defconState}
            onForceRefresh={() => fetchLatestBatch(false, true, viewArchive)}
            onOpenArticle={handleOpenArticle}
          />

          {/* 2. LEAD FEATURED INCIDENT SPOTLIGHT */}
          {featuredItem && !compactMode && (
            <div className="relative overflow-hidden rounded-3xl cyber-pro-card cyber-laser-crimson mb-8 p-5 sm:p-8 md:p-10 transition-all duration-300 shadow-2xl border border-rose-200/90 bg-gradient-to-br from-white via-rose-50/20 to-indigo-50/35">
              <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-1">
                <div className="lg:col-span-8 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    {featuredItem.isNewThisHour && (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-black tracking-wider bg-emerald-600 text-white shadow-xs">
                        NEW THIS HOUR
                      </span>
                    )}
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-black tracking-wide bg-rose-100/90 border border-rose-200 text-rose-900 flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5 text-rose-600" />
                      <span>{featuredItem.severity} THREAT SPOTLIGHT</span>
                    </span>

                    {(() => {
                      const meta = CATEGORY_META[featuredItem.category];
                      const IconComp = meta?.icon || Shield;
                      return (
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-mono font-semibold border flex items-center gap-1.5 ${
                            meta?.badgeClass || "bg-slate-100 text-slate-800 border-slate-300"
                          }`}
                        >
                          <IconComp className="w-3.5 h-3.5" />
                          <span>{featuredItem.category}</span>
                        </span>
                      );
                    })()}

                    {featuredItem.cve && (
                      <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-amber-100/90 text-amber-900 border border-amber-200">
                        {featuredItem.cve} (CVSS {featuredItem.cvssScore})
                      </span>
                    )}

                    <span className="text-xs font-mono text-slate-700 ml-auto flex items-center gap-2 flex-wrap">
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                          featuredItem.isLiveFeed
                            ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                            : "bg-indigo-50 text-indigo-800 border-indigo-200"
                        }`}
                      >
                        <Globe className="w-3 h-3" />
                        <span>{featuredItem.isLiveFeed ? "Live Syndicated Feed" : "Verified Core Advisory"}</span>
                      </span>
                      <span className="text-slate-900 font-bold">{featuredItem.source}</span>
                      <span className="text-slate-400">&bull;</span>
                      <span suppressHydrationWarning className="text-slate-700 font-semibold">
                        {featuredItem.relativeTime}
                      </span>
                    </span>
                  </div>

                  <h2
                    onClick={() => handleOpenArticle(featuredItem)}
                    className="text-xl sm:text-3xl lg:text-4xl font-black text-slate-900 leading-tight cursor-pointer hover:text-indigo-700 transition-colors"
                  >
                    {featuredItem.title}
                  </h2>

                  <div className="mt-4 p-4 rounded-2xl bg-white/90 border border-slate-200 text-xs sm:text-sm text-slate-800 space-y-2 shadow-xs">
                    <div className="flex items-start gap-2">
                      <span className="w-2 h-2 rounded-full bg-cyan-500 shrink-0 mt-1.5 shadow-[0_0_8px_#06b6d4]" />
                      <span className="font-semibold text-slate-800">
                        Primary Attack Vector:{" "}
                        <strong className="text-indigo-700 font-mono">
                          {featuredItem.attackVector || "Zero-Day Remote Code Execution"}
                        </strong>
                      </span>
                    </div>
                    <div className="flex items-start gap-2 text-slate-800">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 mt-1.5 shadow-[0_0_8px_#10b981]" />
                      <span>
                        Targeted Ecosystem:{" "}
                        <strong className="text-slate-900 font-semibold">
                          {featuredItem.affectedEntities.slice(0, 4).join(", ") ||
                            "Enterprise Workloads & Production Infrastructure"}
                        </strong>
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                    {featuredItem.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => handleOpenArticle(featuredItem)}
                      className="px-5 sm:px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-mono font-bold text-xs sm:text-sm flex items-center gap-2.5 shadow-md shadow-indigo-500/25 transition active:scale-95 group"
                    >
                      <BookOpen className="w-4 h-4 text-white" />
                      <span>Read Full Dossier &amp; MITRE Matrix</span>
                      <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform" />
                    </button>

                    <button
                      onClick={() => togglePinThreat(featuredItem.id)}
                      className={`px-4 py-3 rounded-xl border font-mono font-bold text-xs flex items-center gap-2 transition active:scale-95 ${
                        pinnedIds.includes(featuredItem.id)
                          ? "bg-amber-100 text-amber-900 border-amber-300 shadow-xs"
                          : "bg-white hover:bg-amber-50 text-slate-800 border-slate-200 hover:border-amber-300"
                      }`}
                      title="Bookmark this threat to your SOC Watchlist"
                    >
                      <Bookmark
                        className={`w-3.5 h-3.5 ${
                          pinnedIds.includes(featuredItem.id)
                            ? "fill-amber-500 text-amber-600"
                            : "text-slate-600"
                        }`}
                      />
                      <span>{pinnedIds.includes(featuredItem.id) ? "Pinned" : "Pin Threat"}</span>
                    </button>

                    <div className="flex items-center gap-2 text-xs font-mono text-slate-700 ml-auto sm:ml-2">
                      <span>
                        MITRE: <strong className="text-slate-900 font-bold">{featuredItem.mitreId}</strong>
                      </span>
                      <span className="text-slate-400">&bull;</span>
                      <span>
                        Reliability:{" "}
                        <strong className="text-emerald-700 font-bold">
                          {featuredItem.reliabilityScore}%
                        </strong>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4 rounded-2xl cyber-pro-card cyber-laser-emerald p-6 border border-emerald-200 shadow-xl backdrop-blur-xl bg-gradient-to-br from-emerald-50/70 via-white to-indigo-50/60">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-bold text-emerald-900 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>AUTONOMOUS NEUTRALIZATION</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-mono font-bold border border-emerald-200">
                      Zero-Trust Verified
                    </span>
                  </div>

                  <div className="font-mono text-sm font-bold text-slate-900 mb-2.5 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-800 border border-indigo-200 font-bold text-xs">
                      {featuredItem.osivaultDefense.moduleName}
                    </span>
                    <Link
                      href={`/modules/${featuredItem.osivaultDefense.moduleSlug}`}
                      className="text-[11px] font-mono font-bold text-indigo-700 hover:text-indigo-900 flex items-center gap-1 underline-offset-2 hover:underline"
                    >
                      <span>Module Docs</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>

                  <div className="flex items-center gap-1 mb-3 p-1 rounded-lg bg-slate-100 border border-slate-200 text-[10px] font-mono">
                    <button
                      onClick={() => setLeadCardTab("summary")}
                      className={`flex-1 py-1.5 rounded-md transition font-bold ${
                        leadCardTab === "summary"
                          ? "bg-indigo-600 text-white shadow-xs"
                          : "text-slate-700 hover:text-slate-950"
                      }`}
                    >
                      Defense Logic
                    </button>
                    <button
                      onClick={() => setLeadCardTab("code")}
                      className={`flex-1 py-1.5 rounded-md transition font-bold flex items-center justify-center gap-1 ${
                        leadCardTab === "code"
                          ? "bg-indigo-600 text-white shadow-xs"
                          : "text-slate-700 hover:text-slate-950"
                      }`}
                    >
                      <Code2 className="w-3 h-3" />
                      <span>Python Invariant</span>
                    </button>
                  </div>

                  {leadCardTab === "summary" ? (
                    <p className="text-xs text-slate-800 leading-relaxed mb-4 min-h-[5rem] font-medium">
                      {featuredItem.osivaultDefense.defenseMechanism}
                    </p>
                  ) : (
                    <div className="mb-4 p-3 rounded-xl bg-slate-950 font-mono text-[10px] text-emerald-300 overflow-x-auto border border-slate-800 max-h-36 scrollbar-thin">
                      <pre>{featuredItem.osivaultDefense.codeExample}</pre>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                    <button
                      onClick={() =>
                        handleCopyCode(
                          featuredItem.id,
                          featuredItem.osivaultDefense.codeExample
                        )
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-indigo-700 hover:text-indigo-900 transition"
                    >
                      {copiedCodeId === featuredItem.id ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700 font-bold">Copied Invariant</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Invariant</span>
                        </>
                      )}
                    </button>

                    <a
                      href={featuredItem.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono font-bold text-slate-700 hover:text-slate-950 transition"
                    >
                      <span>Advisory Bulletin</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 3. UNIFIED COMMAND & FILTER BAR */}
          <div
            ref={gridTopRef}
            className="rounded-3xl cyber-pro-card cyber-laser-top p-4 sm:p-6 mb-8 shadow-xl bg-white/95 border border-indigo-100"
          >
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-lg">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search threat headlines, CVEs (e.g. CVE-2024-6387), or incident names..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-9 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-500 focus:outline-none focus:bg-white focus:border-indigo-500 focus:shadow-[0_0_15px_rgba(99,102,241,0.2)] transition shadow-inner"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-900 text-sm font-bold"
                    aria-label="Clear search query"
                  >
                    &times;
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={() => setShowPinnedOnly(!showPinnedOnly)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-bold transition flex items-center gap-1.5 shadow-2xs ${
                    showPinnedOnly
                      ? "bg-amber-500 text-white border-amber-600 shadow-sm"
                      : "bg-white text-slate-800 hover:bg-amber-50 border-slate-200 hover:border-amber-300"
                  }`}
                  title="Filter by your pinned SOC watchlist items"
                >
                  <Bookmark
                    className={`w-3.5 h-3.5 ${
                      showPinnedOnly ? "fill-white text-white" : "text-amber-600"
                    }`}
                  />
                  <span>Watchlist ({pinnedIds.length})</span>
                </button>

                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-100 border border-slate-200 text-xs font-mono">
                  <ArrowUpDown className="w-3.5 h-3.5 text-indigo-600" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as "newest" | "cvss" | "severity")}
                    className="bg-transparent text-slate-800 font-bold focus:outline-none cursor-pointer pr-1"
                    aria-label="Sort threat articles"
                  >
                    <option value="newest">Newest First</option>
                    <option value="cvss">Highest CVSS</option>
                    <option value="severity">Severity Level</option>
                  </select>
                </div>

                <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200 shrink-0 overflow-x-auto scrollbar-none">
                  <span className="px-2 text-[10px] font-mono text-slate-600 font-bold uppercase hidden sm:inline">
                    Severity:
                  </span>
                  {SEVERITIES.map((sev) => (
                    <button
                      key={sev}
                      onClick={() => setSelectedSeverity(sev)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition ${
                        selectedSeverity === sev
                          ? sev === "CRITICAL"
                            ? "bg-rose-600 text-white shadow-sm"
                            : sev === "HIGH"
                            ? "bg-amber-500 text-white shadow-sm"
                            : sev === "MEDIUM"
                            ? "bg-cyan-600 text-white shadow-sm"
                            : "bg-indigo-600 text-white shadow-sm"
                          : "text-slate-700 hover:text-slate-950"
                      }`}
                    >
                      {sev}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-1.5 rounded-lg transition ${
                      viewMode === "grid"
                        ? "bg-indigo-600 text-white shadow-xs"
                        : "text-slate-700 hover:text-slate-950"
                    }`}
                    title="Grid Cards View"
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setViewMode("feed")}
                    className={`p-1.5 rounded-lg transition ${
                      viewMode === "feed"
                        ? "bg-indigo-600 text-white shadow-xs"
                        : "text-slate-700 hover:text-slate-950"
                    }`}
                    title="SOC Wire Stream View"
                  >
                    <List className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-1 text-xs font-mono text-slate-700">
                  <span className="hidden sm:inline font-semibold">Show:</span>
                  {[20, 40, 60, 100].map((num) => (
                    <button
                      key={num}
                      onClick={() => setItemsPerPage(num)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                        itemsPerPage === num
                          ? "bg-indigo-600 text-white shadow-xs"
                          : "bg-white text-slate-800 hover:text-indigo-700 hover:bg-indigo-50 border border-slate-200 shadow-2xs"
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Source Provenance Filter Row */}
            <div className="mt-4 pt-3.5 border-t border-slate-200/80 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none touch-pan-x">
              <span className="text-[11px] font-mono font-bold text-slate-600 uppercase shrink-0 mr-1">
                Source:
              </span>
              {SOURCE_FILTERS.map((src) => {
                const isSelected = selectedSource === src.id;
                const count = sourceCounts[src.id];
                return (
                  <button
                    key={src.id}
                    onClick={() => setSelectedSource(src.id)}
                    className={`px-3 py-1 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition flex items-center gap-1.5 shrink-0 ${
                      isSelected
                        ? "bg-slate-900 text-white shadow-sm"
                        : "bg-slate-50 text-slate-800 hover:bg-indigo-50 hover:text-indigo-700 border border-slate-200"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isSelected ? "bg-emerald-400" : src.dotColor
                      }`}
                    />
                    <span>{src.label}</span>
                    <span
                      className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                        isSelected
                          ? "bg-white/20 text-white"
                          : "bg-white text-slate-700 border border-slate-200"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Category Filter Pills Row */}
            <div className="mt-3 pt-3 border-t border-slate-200/70 flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none touch-pan-x">
              {CATEGORIES.map((cat) => {
                const meta = cat !== "All" ? CATEGORY_META[cat] : null;
                const IconComp = meta?.icon;
                const isSelected = selectedCategory === cat;

                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition flex items-center gap-1.5 shrink-0 ${
                      isSelected
                        ? cat === "All"
                          ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-500/25"
                          : meta?.activePillClass || "bg-indigo-600 text-white font-black"
                        : "bg-slate-100 text-slate-800 hover:text-indigo-700 hover:bg-indigo-50 border border-slate-200 shadow-2xs"
                    }`}
                  >
                    {IconComp && <IconComp className="w-3.5 h-3.5 text-current" />}
                    <span>{cat}</span>
                    {cat === "All" ? (
                      <span
                        className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                          isSelected ? "bg-white/20 text-white" : "bg-white text-slate-800"
                        }`}
                      >
                        {batchData.totalItems}
                      </span>
                    ) : (
                      categoryCounts[cat] && (
                        <span
                          className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                            isSelected
                              ? "bg-white/20 text-white"
                              : "bg-white text-slate-800 border border-slate-200"
                          }`}
                        >
                          {categoryCounts[cat]}
                        </span>
                      )
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Filters Dismiss Strip */}
            {hasActiveFilters && (
              <div className="mt-3 pt-3 border-t border-slate-200 flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="text-slate-600 font-bold">Active Filters:</span>
                {selectedSource !== "All" && (
                  <button
                    onClick={() => setSelectedSource("All")}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 text-white font-bold"
                  >
                    <span>Source: {selectedSource}</span>
                    <X className="w-3 h-3" />
                  </button>
                )}
                {selectedCategory !== "All" && (
                  <button
                    onClick={() => setSelectedCategory("All")}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-900 border border-indigo-200 font-bold"
                  >
                    <span>{selectedCategory}</span>
                    <X className="w-3 h-3" />
                  </button>
                )}
                {selectedSeverity !== "All" && (
                  <button
                    onClick={() => setSelectedSeverity("All")}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-100 text-rose-900 border border-rose-200 font-bold"
                  >
                    <span>{selectedSeverity}</span>
                    <X className="w-3 h-3" />
                  </button>
                )}
                {showPinnedOnly && (
                  <button
                    onClick={() => setShowPinnedOnly(false)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 border border-amber-200 font-bold"
                  >
                    <span>Watchlist Only</span>
                    <X className="w-3 h-3" />
                  </button>
                )}
                {searchQuery.trim() && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-100 text-cyan-900 border border-cyan-200 font-bold"
                  >
                    <span>&quot;{searchQuery}&quot;</span>
                    <X className="w-3 h-3" />
                  </button>
                )}
                <button
                  onClick={resetAllFilters}
                  className="ml-auto text-indigo-700 hover:text-indigo-900 font-bold underline underline-offset-2"
                >
                  Reset All
                </button>
              </div>
            )}
          </div>

          {/* 4. PAGINATED INTELLIGENCE PRESENTATION */}
          {paginatedItems.length === 0 ? (
            <div className="p-10 sm:p-12 text-center rounded-3xl bg-white border border-slate-200 shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-center mx-auto mb-3 text-indigo-600">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black text-slate-900 font-mono">
                {showPinnedOnly && pinnedIds.length === 0
                  ? "Your SOC Watchlist is Currently Empty"
                  : "No Cyber Incidents Found Matching Filters"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 mt-1.5 max-w-md mx-auto">
                {showPinnedOnly && pinnedIds.length === 0
                  ? "Click the Bookmark icon on any threat card to pin critical incidents into your dedicated SOC Watchlist."
                  : "Try adjusting your search query or reset source, category, and severity filters to view all verified incidents."}
              </p>
              <button
                onClick={resetAllFilters}
                className="mt-5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-white text-xs font-mono font-bold hover:opacity-95 transition shadow-md"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 px-1">
                <span className="text-xs font-mono font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
                  <span>
                    Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, gridNewsList.length)} of{" "}
                    {gridNewsList.length} Verified Incidents
                  </span>
                </span>

                <span className="text-xs font-mono text-slate-700 font-bold">
                  Page {validCurrentPage} of {totalPages}
                </span>
              </div>

              {viewMode === "grid" ? (
                <div className="space-y-8">
                  {groupedPaginatedDrops.map((group) => (
                    <div key={group.slot} className="space-y-4">
                      <div
                        className={`px-4 py-3 rounded-2xl border flex flex-wrap items-center justify-between gap-2 font-mono text-xs ${
                          group.isNew
                            ? "bg-gradient-to-r from-emerald-50 via-indigo-50 to-cyan-50 border-emerald-300 text-slate-900 shadow-xs"
                            : "bg-slate-50 border-slate-200 text-slate-700"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-black tracking-wider ${
                              group.isNew
                                ? "bg-emerald-600 text-white"
                                : "bg-slate-200 text-slate-800"
                            }`}
                          >
                            {group.isNew ? "NEW THIS HOUR" : "PREVIOUS HOUR"}
                          </span>
                          <span className="font-bold text-slate-900">{group.label}</span>
                          {group.slot !== "sorted-view" && (
                            <span className="text-[11px] text-slate-500">Slot {group.slot}</span>
                          )}
                        </div>
                        <span className="px-2.5 py-0.5 rounded-lg bg-white border border-slate-200 font-black text-indigo-700 tabular-nums">
                          {group.items.length} {group.items.length === 1 ? "Article" : "Articles"}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {group.items.map((item) => {
                    const meta = CATEGORY_META[item.category];
                    const IconComp = meta?.icon || Shield;
                    const isExpanded = expandedCardId === item.id;
                    const isPinned = pinnedIds.includes(item.id);
                    const cvssVal =
                      item.cvssScore ||
                      (item.severity === "CRITICAL" ? 9.6 : item.severity === "HIGH" ? 8.2 : 6.4);
                    const cvssPct = Math.min(100, Math.round((cvssVal / 10) * 100));

                    return (
                      <div
                        key={item.id}
                        className="group relative p-6 rounded-3xl cyber-pro-card hover:border-indigo-400/70 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-1.5 bg-white/95 border border-slate-200/90"
                      >
                        <div
                          className={`h-1 w-full bg-gradient-to-r ${
                            item.severity === "CRITICAL"
                              ? "from-rose-500 via-orange-500 to-pink-500"
                              : meta?.borderGradient || "from-cyan-500 to-indigo-500"
                          } absolute top-0 left-0 opacity-90 group-hover:opacity-100 transition-all duration-300`}
                        />
                        <div className="absolute -top-16 -right-16 w-36 h-36 bg-indigo-500/5 group-hover:bg-indigo-500/10 rounded-full blur-3xl pointer-events-none transition-all duration-500" />

                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3 pt-1">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span
                                className={`w-2 h-2 rounded-full shrink-0 ${
                                  item.isLiveFeed ? "bg-emerald-500 animate-pulse" : "bg-indigo-500"
                                }`}
                              />
                              <span className="text-xs font-mono font-bold text-slate-800 truncate">
                                {item.source}
                              </span>
                              {item.isLiveFeed && (
                                <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-black bg-emerald-100 text-emerald-800 border border-emerald-300 shrink-0">
                                  LIVE
                                </span>
                              )}
                              {item.isNewThisHour && (
                                <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-black bg-indigo-600 text-white shrink-0">
                                  NEW
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-black tracking-wider ${getSeverityBadgeClass(
                                  item.severity
                                )}`}
                              >
                                {item.severity}
                              </span>
                              <span
                                suppressHydrationWarning
                                title={`Source published ${item.relativeTime} • Captured by OSIVault in ${item.hourWindow || "Live Hourly Batch"}`}
                                className="text-[10px] font-mono text-slate-600 font-semibold"
                              >
                                Pub: {item.relativeTime}
                              </span>
                            </div>
                          </div>

                          <h3
                            onClick={() => handleOpenArticle(item)}
                            className="text-[17px] sm:text-lg font-black text-slate-900 leading-snug group-hover:text-indigo-700 transition-colors cursor-pointer mb-2.5 line-clamp-2 min-h-[3rem] tracking-tight"
                            title={item.title}
                          >
                            {item.title}
                          </h3>

                          <div className="mb-3 flex items-center gap-2 text-[10px] font-mono">
                            <span className="text-slate-700 font-bold shrink-0">
                              CVSS{" "}
                              <strong
                                className={
                                  item.severity === "CRITICAL" ? "text-rose-700" : "text-amber-800"
                                }
                              >
                                {cvssVal.toFixed(1)}
                              </strong>
                            </span>
                            <div className="flex-1 h-1.5 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
                              <div
                                style={{ width: `${cvssPct}%` }}
                                className={`h-full rounded-full ${
                                  item.severity === "CRITICAL"
                                    ? "bg-gradient-to-r from-amber-500 to-rose-600"
                                    : item.severity === "HIGH"
                                    ? "bg-gradient-to-r from-yellow-500 to-amber-600"
                                    : "bg-gradient-to-r from-cyan-500 to-indigo-600"
                                }`}
                              />
                            </div>
                            <span className="text-slate-600 font-semibold shrink-0">
                              {item.reliabilityScore}% Conf.
                            </span>
                          </div>

                          <div className="mb-3.5 p-3 rounded-xl bg-slate-50/90 border border-slate-200 group-hover:border-indigo-200 text-[11px] text-slate-800 space-y-1.5 transition-colors shadow-2xs">
                            <div className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0 mt-1.5 shadow-[0_0_8px_#06b6d4]" />
                              <span className="line-clamp-1 font-medium text-slate-800">
                                Vector:{" "}
                                <strong className="text-indigo-700 font-mono">
                                  {item.attackVector || "Unauthenticated Remote Exploitation"}
                                </strong>
                              </span>
                            </div>
                            <div className="flex items-start gap-2 text-slate-700">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5 shadow-[0_0_8px_#10b981]" />
                              <span className="line-clamp-1 font-medium">
                                Targeted:{" "}
                                {item.affectedEntities.slice(0, 3).join(", ") ||
                                  "Production Infrastructure"}
                              </span>
                            </div>
                          </div>

                          <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed mb-4 line-clamp-2 min-h-[2.5rem]">
                            {item.summary}
                          </p>

                          <div className="flex flex-wrap items-center gap-1.5 mb-4 text-[10px] font-mono font-bold">
                            <span
                              className={`px-2 py-1 rounded-lg border flex items-center gap-1 shrink-0 ${
                                meta?.badgeClass || "bg-slate-100 text-slate-800 border-slate-300"
                              }`}
                            >
                              <IconComp className="w-3 h-3 text-current" />
                              <span>{item.category}</span>
                            </span>

                            {item.mitreId && (
                              <span className="px-2 py-1 rounded-lg bg-violet-50 text-violet-800 border border-violet-200 font-bold shrink-0">
                                {item.mitreId}
                              </span>
                            )}

                            {item.cve && (
                              <span className="px-2 py-1 rounded-lg bg-rose-50 text-rose-800 border border-rose-200 font-bold shrink-0 truncate max-w-[115px]">
                                {item.cve}
                              </span>
                            )}

                            <span className="px-2 py-1 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200 font-bold shrink-0 ml-auto flex items-center gap-1">
                              <ShieldCheck className="w-3 h-3 text-emerald-600" />
                              <span>{item.osivaultDefense.moduleName}</span>
                            </span>
                          </div>
                        </div>

                        <div>
                          <div className="pt-3.5 border-t border-slate-200 flex items-center justify-between gap-2 text-xs font-mono">
                            <button
                              onClick={() => handleOpenArticle(item)}
                              className="px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white border border-indigo-200 hover:border-indigo-600 font-mono text-xs font-bold flex items-center gap-1.5 transition-all shadow-2xs group/btn active:scale-95"
                            >
                              <BookOpen className="w-3.5 h-3.5 text-indigo-600 group-hover/btn:text-white" />
                              <span>Read Dossier</span>
                              <ChevronRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                            </button>

                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => setExpandedCardId(isExpanded ? null : item.id)}
                                className={`px-2.5 py-1.5 rounded-xl border text-xs font-mono font-bold transition flex items-center gap-1 ${
                                  isExpanded
                                    ? "bg-indigo-600 text-white border-indigo-600"
                                    : "bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200"
                                }`}
                                title="Toggle Quick Defense Invariant code drawer"
                              >
                                <Code2 className="w-3 h-3 text-current" />
                                <span>Peek</span>
                                <ChevronDown
                                  className={`w-3 h-3 transition-transform ${
                                    isExpanded ? "rotate-180" : ""
                                  }`}
                                />
                              </button>

                              <button
                                onClick={() => togglePinThreat(item.id)}
                                className={`p-1.5 rounded-xl border transition ${
                                  isPinned
                                    ? "bg-amber-100 border-amber-300 text-amber-700"
                                    : "bg-slate-100 hover:bg-amber-50 text-slate-700 hover:text-amber-700 border-slate-200"
                                }`}
                                title={isPinned ? "Remove from SOC Watchlist" : "Pin to SOC Watchlist"}
                              >
                                <Bookmark
                                  className={`w-3.5 h-3.5 ${
                                    isPinned ? "fill-amber-500 text-amber-600" : ""
                                  }`}
                                />
                              </button>

                              <a
                                href={item.sourceUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-950 border border-slate-200 transition"
                                title="Read official source advisory bulletin"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          </div>

                          {isExpanded && (
                            <div className="mt-3.5 pt-3 border-t border-indigo-100 animate-fadeIn">
                              <div className="flex items-center justify-between mb-1.5">
                                <Link
                                  href={`/modules/${item.osivaultDefense.moduleSlug}`}
                                  className="text-[11px] font-mono font-bold text-emerald-800 hover:text-indigo-700 flex items-center gap-1"
                                >
                                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                                  <span>{item.osivaultDefense.moduleName}</span>
                                  <ArrowRight className="w-3 h-3" />
                                </Link>
                                <button
                                  onClick={() => handleCopyCode(item.id, item.osivaultDefense.codeExample)}
                                  className="text-[10px] font-mono font-bold text-indigo-700 hover:text-indigo-900 flex items-center gap-1"
                                >
                                  <Copy className="w-3 h-3" />
                                  <span>{copiedCodeId === item.id ? "Copied!" : "Copy Code"}</span>
                                </button>
                              </div>
                              <p className="text-[11px] text-slate-700 font-mono leading-relaxed mb-2">
                                {item.osivaultDefense.defenseMechanism}
                              </p>
                              <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[10px] text-emerald-300 overflow-x-auto scrollbar-thin">
                                <code>{item.osivaultDefense.codeExample}</code>
                              </pre>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                  {groupedPaginatedDrops.map((group) => (
                    <div
                      key={group.slot}
                      className="rounded-3xl cyber-pro-card cyber-laser-top divide-y divide-slate-200 overflow-hidden shadow-xl bg-white/95 border border-slate-200"
                    >
                      <div
                        className={`px-4 py-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs ${
                          group.isNew
                            ? "bg-gradient-to-r from-emerald-50 via-indigo-50 to-cyan-50 text-slate-900"
                            : "bg-slate-50 text-slate-700"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-black tracking-wider ${
                              group.isNew
                                ? "bg-emerald-600 text-white"
                                : "bg-slate-200 text-slate-800"
                            }`}
                          >
                            {group.isNew ? "NEW THIS HOUR" : "PREVIOUS HOUR"}
                          </span>
                          <span className="font-bold text-slate-900">{group.label}</span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-lg bg-white border border-slate-200 font-black text-indigo-700 tabular-nums">
                          {group.items.length} {group.items.length === 1 ? "Article" : "Articles"}
                        </span>
                      </div>
                      {group.items.map((item) => {
                    const meta = CATEGORY_META[item.category];
                    const IconComp = meta?.icon || Shield;
                    const isPinned = pinnedIds.includes(item.id);

                    return (
                      <div
                        key={item.id}
                        onClick={() => handleOpenArticle(item)}
                        className="p-4 sm:p-5 hover:bg-indigo-50/40 transition cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-3"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            {item.isNewThisHour && (
                              <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-black tracking-wide bg-indigo-600 text-white">
                                NEW
                              </span>
                            )}
                            <span
                              className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-black tracking-wide ${getSeverityBadgeClass(
                                item.severity
                              )}`}
                            >
                              {item.severity}
                            </span>

                            <span
                              className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold border flex items-center gap-1 ${
                                meta?.badgeClass || "bg-slate-100 text-slate-800 border-slate-200"
                              }`}
                            >
                              <IconComp className="w-3 h-3 text-current" />
                              <span>{item.category}</span>
                            </span>

                            {item.cve && (
                              <span className="text-xs font-mono text-rose-700 font-bold">
                                {item.cve}
                              </span>
                            )}

                            {item.cvssScore && (
                              <span className="text-[11px] font-mono font-bold text-amber-800">
                                CVSS {item.cvssScore}
                              </span>
                            )}

                            <span suppressHydrationWarning className="text-xs font-mono text-slate-600 font-medium">
                              {item.source} &bull; {item.relativeTime}
                            </span>
                          </div>

                          <h4 className="text-sm sm:text-base font-bold text-slate-900 hover:text-indigo-700 transition truncate">
                            {item.title}
                          </h4>
                        </div>

                        <div className="flex items-center gap-2.5 shrink-0 text-xs font-mono">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              togglePinThreat(item.id);
                            }}
                            className={`p-1.5 rounded-lg border transition ${
                              isPinned
                                ? "bg-amber-100 border-amber-300 text-amber-700"
                                : "bg-slate-100 hover:bg-amber-50 text-slate-600 border-slate-200"
                            }`}
                            title="Toggle Watchlist Pin"
                          >
                            <Bookmark
                              className={`w-3.5 h-3.5 ${
                                isPinned ? "fill-amber-500 text-amber-600" : ""
                              }`}
                            />
                          </button>

                          <span className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 font-bold">
                            {item.osivaultDefense.moduleName}
                          </span>
                          <span className="px-3.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white border border-indigo-200 font-bold flex items-center gap-1 transition shadow-2xs">
                            <span>Read Dossier</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    );
                  })}
                    </div>
                  ))}
                </div>
              )}

              {/* 5. ENTERPRISE WINDOWED PAGINATION CONTROLS */}
              {totalPages > 1 && (
                <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs font-mono text-slate-700">
                    Page <strong className="text-slate-900 font-bold">{validCurrentPage}</strong> of{" "}
                    <strong className="text-slate-900 font-bold">{totalPages}</strong> &bull; Total{" "}
                    {gridNewsList.length} Verified Reports
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    <button
                      onClick={() => handlePageChange(Math.max(1, validCurrentPage - 1))}
                      disabled={validCurrentPage === 1}
                      className="px-3.5 py-2 rounded-xl text-xs font-mono font-bold bg-white border border-slate-200 text-slate-800 hover:bg-indigo-50 hover:text-indigo-700 transition disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 shadow-sm"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>Prev</span>
                    </button>

                    {paginationPages.map((pageItem, idx) =>
                      pageItem === "..." ? (
                        <span key={`ellipsis-${idx}`} className="px-2 text-xs font-mono font-bold text-slate-500">
                          ...
                        </span>
                      ) : (
                        <button
                          key={pageItem}
                          onClick={() => handlePageChange(pageItem)}
                          className={`min-w-[36px] h-9 px-2 rounded-xl text-xs font-mono font-bold transition flex items-center justify-center ${
                            validCurrentPage === pageItem
                              ? "bg-gradient-to-r from-indigo-600 to-cyan-600 text-white font-black shadow-md shadow-indigo-500/25"
                              : "bg-white border border-slate-200 text-slate-800 hover:bg-indigo-50 hover:text-indigo-700 font-bold"
                          }`}
                        >
                          {pageItem}
                        </button>
                      )
                    )}

                    <button
                      onClick={() => handlePageChange(Math.min(totalPages, validCurrentPage + 1))}
                      disabled={validCurrentPage === totalPages}
                      className="px-3.5 py-2 rounded-xl text-xs font-mono font-bold bg-white border border-slate-200 text-slate-800 hover:bg-indigo-50 hover:text-indigo-700 transition disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 shadow-sm"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* 6. EXECUTIVE FORENSIC INTELLIGENCE DOSSIER READER MODAL */}
      {selectedItemForModal && enrichedArticle && (
        <ThreatDossierModal
          selectedItem={selectedItemForModal}
          enrichedArticle={enrichedArticle}
          sortedAndFilteredNews={sortedAndFilteredNews}
          currentModalIndex={currentModalIndex}
          modalScrollRef={modalScrollRef}
          scrollProgress={scrollProgress}
          readerActiveTab={readerActiveTab}
          setReaderActiveTab={setReaderActiveTab}
          readerFontSize={readerFontSize}
          setReaderFontSize={setReaderFontSize}
          copiedBriefing={copiedBriefing}
          copiedCodeId={copiedCodeId}
          onClose={() => setSelectedItemForModal(null)}
          onModalScroll={handleModalScroll}
          onPrevArticle={handlePrevArticle}
          onNextArticle={handleNextArticle}
          onCopyBriefing={handleCopyBriefing}
          onCopyCode={handleCopyCode}
        />
      )}
    </div>
  );
}
