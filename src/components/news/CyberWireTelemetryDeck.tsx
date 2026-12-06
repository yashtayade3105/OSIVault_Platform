"use client";

import React from "react";
import { Radio, Clock, RefreshCw, ShieldAlert, Activity, Globe, Zap } from "lucide-react";
import {
  CyberCategory,
  CyberNewsItem,
  HourlyNewsBatch,
} from "@/lib/cyber-news-service";
import {
  CATEGORY_META,
  SOURCE_FILTERS,
  SourceFilter,
} from "./cyber-wire-constants";

interface CyberWireTelemetryDeckProps {
  batchData: HourlyNewsBatch;
  categoryCounts: Record<string, number>;
  selectedCategory: "All" | CyberCategory;
  onSelectCategory: (cat: "All" | CyberCategory) => void;
  selectedSource: SourceFilter;
  onSelectSource: (src: SourceFilter) => void;
  isMounted: boolean;
  autoFetchPill: string | null;
  syncStatus?: "live" | "syncing" | "retrying";
  newArrivalsCount?: number;
  secondsRemaining: number;
  isRefreshing: boolean;
  viewArchive: boolean;
  meanCvss: string;
  defconState: { level: number; label: string; tone: string };
  onForceRefresh: () => void;
  onOpenArticle: (item: CyberNewsItem) => void;
}

function formatCountdown(totalSec: number): string {
  const mins = Math.floor(Math.max(0, totalSec) / 60);
  const secs = Math.max(0, totalSec) % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

function getLocalHourWindowLabel(): string {
  const now = new Date();
  const h1 = now.getHours().toString().padStart(2, "0");
  const h2 = ((now.getHours() + 1) % 24).toString().padStart(2, "0");
  return `${h1}:00 - ${h2}:00`;
}

export default function CyberWireTelemetryDeck({
  batchData,
  categoryCounts,
  selectedCategory,
  onSelectCategory,
  selectedSource,
  onSelectSource,
  isMounted,
  autoFetchPill,
  syncStatus = "live",
  newArrivalsCount = 0,
  secondsRemaining,
  isRefreshing,
  viewArchive,
  meanCvss,
  defconState,
  onForceRefresh,
  onOpenArticle,
}: CyberWireTelemetryDeckProps) {
  const liveFeedPct =
    batchData.totalItems > 0
      ? Math.round((batchData.liveFeedCount / batchData.totalItems) * 100)
      : 0;

  return (
    <div className="rounded-3xl cyber-pro-card cyber-laser-top p-5 sm:p-7 mb-8 relative overflow-hidden shadow-xl bg-gradient-to-br from-white via-indigo-50/35 to-cyan-50/40 border border-indigo-100">
      {/* Subtle luminous glows */}
      <div className="absolute -top-16 left-1/4 w-96 h-28 bg-cyan-400/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 right-1/4 w-96 h-28 bg-indigo-400/15 rounded-full blur-3xl pointer-events-none" />

      {/* TIER 1: Tactical Live Radar Scope & Global Feeds Online + Cycle Sync Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-200/90 relative z-10">
        {/* Left: Tactical Radar Scope & Clickable Live Source Health Pills */}
        <div className="flex items-center gap-3 flex-wrap min-w-0">
          <div className="relative w-10 h-10 rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-cyan-50 flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
            <div className="absolute inset-1.5 rounded-full border border-indigo-300/70" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-[1px] bg-indigo-200" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-full w-[1px] bg-indigo-200" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-indigo-500/35 to-transparent animate-radar-sweep pointer-events-none" />
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          </div>

          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-100/90 border border-indigo-200 text-indigo-800 text-xs font-mono font-black tracking-wide shadow-2xs shrink-0">
            <Radio className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
            <span>RADAR LIVE STREAM</span>
          </span>

          <div className="hidden md:flex items-center gap-1.5 flex-wrap">
            {SOURCE_FILTERS.filter((s) => s.id !== "All" && s.id !== "Global Threat Feeds").map((src) => {
              const isSelected = selectedSource === src.id;
              return (
                <button
                  key={src.id}
                  onClick={() => onSelectSource(isSelected ? "All" : src.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold border transition ${
                    isSelected
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                      : "bg-white/90 text-slate-700 border-slate-200 hover:border-indigo-300 hover:text-indigo-700"
                  }`}
                  title={`Filter wire by ${src.label}`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isSelected ? "bg-white" : src.dotColor
                    } animate-pulse`}
                  />
                  <span>{src.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Countdown + DRF Daemon Indicator + Force Sync Button */}
        <div className="flex items-center justify-start lg:justify-end gap-2 flex-wrap shrink-0 text-xs font-mono">
          {newArrivalsCount > 0 && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-indigo-600 text-white font-bold shadow-sm animate-fadeIn">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-ping" />
              <span>+{newArrivalsCount} Fresh Drops</span>
            </span>
          )}

          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border shadow-2xs ${
              syncStatus === "retrying"
                ? "bg-amber-50 border-amber-300 text-amber-900"
                : syncStatus === "syncing"
                ? "bg-cyan-50 border-cyan-300 text-cyan-900"
                : "bg-emerald-50 border-emerald-200 text-emerald-900"
            }`}
            title={`Active Hour Slot: ${batchData.hourWindowLabel}`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                syncStatus === "retrying"
                  ? "bg-amber-500 shadow-[0_0_6px_#f59e0b]"
                  : syncStatus === "syncing"
                  ? "bg-cyan-500 shadow-[0_0_6px_#06b6d4]"
                  : "bg-emerald-500 shadow-[0_0_6px_#10b981]"
              }`}
            />
            <span className="text-slate-700 font-semibold hidden xl:inline">DRF Auto:</span>
            <span suppressHydrationWarning className="font-bold">
              {syncStatus === "syncing"
                ? "Syncing Wire..."
                : syncStatus === "retrying"
                ? "Auto-Retrying..."
                : isMounted && autoFetchPill
                ? autoFetchPill
                : "Hourly + 45s"}
            </span>
          </div>

          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-800 shadow-2xs"
            title={`Active Local Hourly Drop Window (${isMounted ? getLocalHourWindowLabel() : "--:--"} | Server: ${batchData.hourWindowLabel})`}
          >
            <Clock className="w-3.5 h-3.5 text-indigo-600" />
            <span suppressHydrationWarning className="text-slate-700 font-semibold hidden md:inline">
              {isMounted ? `${getLocalHourWindowLabel()} • Next:` : "Next Hour:"}
            </span>
            <span suppressHydrationWarning className="text-indigo-700 font-black tabular-nums">
              {isMounted ? formatCountdown(secondsRemaining) : "--:--"}
            </span>
          </div>

          <button
            onClick={onForceRefresh}
            disabled={isRefreshing}
            className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 hover:opacity-95 text-white font-mono font-bold flex items-center gap-2 transition disabled:opacity-50 text-xs shadow-md shadow-indigo-500/25 active:scale-95"
            title="Force sync live threat intelligence feeds immediately"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
            <span>{isRefreshing ? "Syncing..." : "Sync Feeds"}</span>
          </button>
        </div>
      </div>

      {/* TIER 2: High-Contrast Breaking Chyron Marquee */}
      <div className="p-2.5 sm:p-3 my-4 rounded-2xl bg-white/95 border border-indigo-100 flex items-center gap-3 shadow-sm relative z-10">
        <div className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 text-white font-mono text-[10px] sm:text-[11px] font-black shrink-0 flex items-center gap-1.5 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-white animate-ping" />
          <span className="hidden sm:inline">BREAKING CHYRON</span>
          <span className="sm:hidden">BREAKING</span>
        </div>

        <div className="overflow-hidden relative flex-1 text-xs text-slate-800 font-medium min-w-0 ticker-fade-mask">
          <div className="flex items-center gap-8 animate-marquee whitespace-nowrap">
            {[...batchData.news.slice(0, 8), ...batchData.news.slice(0, 8)].map((item, idx) => (
              <span
                key={`${item.id}-${idx}`}
                onClick={() => onOpenArticle(item)}
                className="cursor-pointer hover:text-indigo-700 transition-colors inline-flex items-center gap-2 group shrink-0"
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    item.severity === "CRITICAL" ? "bg-rose-500" : "bg-amber-500"
                  }`}
                />
                <span className="text-indigo-700 font-mono text-[11px] font-bold">
                  [{item.category}]
                </span>
                <span className="text-slate-900 group-hover:text-indigo-700 font-semibold">
                  {item.title}
                </span>
                <span suppressHydrationWarning className="text-[11px] text-slate-600 font-mono font-medium">
                  ({item.relativeTime})
                </span>
                <span className="text-slate-400">&bull;</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* TIER 3: Enterprise Bento KPI Strip + Segmented Threat Horizon */}
      <div className="pt-2 flex flex-col xl:flex-row xl:items-center justify-between gap-4 relative z-10">
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 text-xs font-mono text-slate-800 shrink-0">
          {/* DEFCON 5-Segment LED Bar */}
          <div className="flex items-center justify-between sm:justify-start gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 shadow-2xs">
            <span className="text-[10px] font-mono text-slate-600 uppercase font-bold hidden sm:inline">
              DEFCON:
            </span>
            <div className="flex items-center gap-1">
              <span className="w-2 h-3.5 rounded-xs bg-rose-600 shadow-[0_0_8px_rgba(225,29,72,0.5)] animate-pulse" title="DEFCON 1: Critical Zero-Days" />
              <span className={`w-2 h-3.5 rounded-xs ${defconState.level <= 2 ? "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.45)]" : "bg-slate-200 border border-slate-300"}`} title="DEFCON 2: Elevated" />
              <span className={`w-2 h-3.5 rounded-xs ${defconState.level <= 3 ? "bg-amber-500" : "bg-slate-200 border border-slate-300"}`} title="DEFCON 3: Guard" />
              <span className="w-2 h-3.5 rounded-xs bg-slate-200 border border-slate-300" title="DEFCON 4" />
              <span className="w-2 h-3.5 rounded-xs bg-slate-200 border border-slate-300" title="DEFCON 5" />
            </div>
            <span className={`${defconState.tone} font-black ml-1 text-[11px]`}>
              {defconState.label}
            </span>
          </div>

          <span className="px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 font-semibold flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-700 shrink-0" />
            <span>
              Mean CVSS: <strong className="text-amber-950 font-black tabular-nums">{meanCvss}</strong>
            </span>
          </span>

          <span className="px-3 py-2 rounded-xl bg-cyan-50 border border-cyan-200 text-cyan-900 font-semibold flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-cyan-700 shrink-0" />
            <span>
              Live RSS/KEV: <strong className="text-cyan-950 font-black tabular-nums">{batchData.liveFeedCount}/{batchData.totalItems} ({liveFeedPct}%)</strong>
              <span className="text-cyan-700 font-bold ml-1">&bull; {batchData.sourcesCatalogCount || 317} Sources</span>
            </span>
          </span>

          <span className="px-3 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 font-semibold flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-indigo-700 shrink-0" />
            <span>
              New This Hour:{" "}
              <strong className="text-indigo-950 font-black tabular-nums">
                {batchData.newThisHourCount ?? batchData.news.filter((n) => n.isNewThisHour).length}
              </strong>
            </span>
          </span>

          <span className="px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 font-semibold flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
            <span>
              Vault DB:{" "}
              <strong className="text-emerald-950 font-black tabular-nums">
                {viewArchive
                  ? `${batchData.totalItems}/${batchData.totalStoredInDatabase || batchData.totalItems} Inbox`
                  : `${batchData.totalStoredInDatabase || batchData.totalItems} Stored`}
              </strong>
            </span>
          </span>
        </div>

        {/* Threat Horizon Segmented Bar & Legend Chips */}
        <div className="flex-1 xl:max-w-xl space-y-2 min-w-0">
          <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden flex shadow-inner border border-slate-200">
            {Object.entries(categoryCounts).map(([cat, count]) => {
              const meta = CATEGORY_META[cat];
              const pct = batchData.totalItems > 0 ? (count / batchData.totalItems) * 100 : 0;
              return (
                <div
                  key={cat}
                  style={{ width: `${pct}%` }}
                  onClick={() => onSelectCategory(cat as CyberCategory)}
                  className={`${meta?.barColor || "bg-indigo-500"} cursor-pointer hover:brightness-110 transition relative`}
                  title={`${cat}: ${count} incidents (${pct.toFixed(0)}%) - Click to filter`}
                />
              );
            })}
          </div>

          <div className="flex items-center justify-start xl:justify-end text-[11px] font-mono text-slate-800 overflow-x-auto pb-0.5 scrollbar-none gap-2">
            {Object.entries(categoryCounts).slice(0, 5).map(([cat, count]) => {
              const meta = CATEGORY_META[cat];
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => onSelectCategory(isSelected ? "All" : (cat as CyberCategory))}
                  className={`flex items-center gap-1.5 transition shrink-0 px-2.5 py-1 rounded-lg text-xs font-semibold ${
                    isSelected
                      ? "bg-indigo-600 text-white font-bold shadow-xs"
                      : "bg-white hover:bg-indigo-50 text-slate-800 hover:text-indigo-700 border border-slate-200"
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${meta?.barColor || "bg-indigo-500"}`} />
                  <span>{cat}</span>
                  <span className={isSelected ? "text-white font-bold" : "text-slate-600 font-bold"}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
