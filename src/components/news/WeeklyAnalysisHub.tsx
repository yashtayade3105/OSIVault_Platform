"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  Sparkles,
  Flame,
  AlertTriangle,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Cpu,
  ExternalLink,
  CheckCircle2,
  Settings,
  RefreshCw,
  X,
  Inbox,
  Lock,
  CalendarClock,
} from "lucide-react";
import { WeeklyThreatAnalysisData } from "@/lib/cyber-news-service";

interface WeeklyAnalysisHubProps {
  data: WeeklyThreatAnalysisData | null;
  isLoading?: boolean;
  onRefresh?: () => void;
  onSelectWeek?: (weekId: string) => void;
}

const NOVELTY_BADGE_STYLES: Record<string, { label: string; className: string }> = {
  FIRST_SEEN_ZERO_DAY: {
    label: "FIRST-SEEN ZERO-DAY (NO VENDOR FIX)",
    className: "bg-rose-100 text-rose-900 border border-rose-300 shadow-2xs font-black",
  },
  UNPRECEDENTED_VECTOR: {
    label: "UNPRECEDENTED ATTACK VECTOR",
    className: "bg-purple-100 text-purple-900 border border-purple-300 shadow-2xs font-black",
  },
  MASS_CAMPAIGN: {
    label: "MASS DISTRIBUTED BOTNET OUTBREAK",
    className: "bg-amber-100 text-amber-900 border border-amber-300 shadow-2xs font-black",
  },
  NO_COMMERCIAL_FIX: {
    label: "COMMERCIAL MARKET BLINDSPOT",
    className: "bg-pink-100 text-pink-900 border border-pink-300 shadow-2xs font-black",
  },
  SUPPLY_CHAIN_MUTATION: {
    label: "SUPPLY CHAIN PROVENANCE BYPASS",
    className: "bg-indigo-100 text-indigo-900 border border-indigo-300 shadow-2xs font-black",
  },
};

export default function WeeklyAnalysisHub({
  data,
  isLoading = false,
  onRefresh,
  onSelectWeek,
}: WeeklyAnalysisHubProps) {
  const [expandedRank, setExpandedRank] = useState<number | null>(1);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const [activeCodeTab, setActiveCodeTab] = useState<Record<number, "implementation" | "test">>({});

  // AI Configuration Modal & Live Testing State
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<"gemini" | "groq">("gemini");
  const [geminiModelInput, setGeminiModelInput] = useState("gemini-3.5-flash-lite");
  const [apiKeyInput, setApiKeyInput] = useState("");
  const [adminTokenInput, setAdminTokenInput] = useState("");
  const [isConfiguring, setIsConfiguring] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [configResult, setConfigResult] = useState<{ status: "success" | "error"; message: string } | null>(null);
  const [synthNotice, setSynthNotice] = useState<{ status: "success" | "error"; message: string } | null>(null);

  const handleSaveAIKey = async () => {
    if (!apiKeyInput.trim()) return;
    setIsConfiguring(true);
    setConfigResult(null);
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (adminTokenInput.trim()) {
        headers["X-OSIVault-Admin-Token"] = adminTokenInput.trim();
      }
      const res = await fetch("/api/news/ai-configure", {
        method: "POST",
        headers,
        body: JSON.stringify({
          provider: selectedProvider,
          api_key: apiKeyInput.trim(),
          model: selectedProvider === "gemini" ? geminiModelInput.trim() : undefined,
        }),
      });
      const resp = await res.json().catch(() => ({}));
      if (res.ok) {
        setConfigResult({ status: "success", message: resp.message || "Connected successfully!" });
        setApiKeyInput("");
        setTimeout(() => {
          setIsConfigOpen(false);
          onRefresh?.();
        }, 1200);
      } else {
        setConfigResult({ status: "error", message: resp.message || "Failed to validate key." });
      }
    } catch {
      setConfigResult({ status: "error", message: "Network error connecting to AI engine." });
    } finally {
      setIsConfiguring(false);
    }
  };

  const handleTriggerAIRegenerate = async () => {
    setIsRegenerating(true);
    setSynthNotice(null);
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (adminTokenInput.trim()) {
        headers["X-OSIVault-Admin-Token"] = adminTokenInput.trim();
      }
      const res = await fetch("/api/news/weekly", {
        method: "POST",
        headers,
        body: JSON.stringify({ week_id: data?.weekId }),
      });
      const payload = await res.json().catch(() => ({}));
      if (res.ok) {
        const usedModel = payload.activeAI?.displayName || payload.analysis?.aiModelName || "Live AI";
        setSynthNotice({
          status: "success",
          message: `Re-analyzed Top 20 live threats cleanly via ${usedModel}.`,
        });
        onRefresh?.();
      } else {
        if (res.status === 403) {
          setIsConfigOpen(true);
        }
        setSynthNotice({
          status: "error",
          message: payload.message || "Failed to re-synthesize weekly intelligence.",
        });
      }
    } catch {
      setSynthNotice({
        status: "error",
        message: "Connection interrupted while contacting live AI synthesis backend.",
      });
    } finally {
      setIsRegenerating(false);
    }
  };

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2500);
  };

  const toggleExpand = (rank: number) => {
    setExpandedRank((prev) => (prev === rank ? null : rank));
  };

  if (isLoading || !data) {
    return (
      <div className="rounded-3xl bg-white/95 border border-slate-200 p-12 text-center shadow-xl backdrop-blur-xl">
        <Sparkles className="w-10 h-10 text-indigo-600 mx-auto mb-4 animate-spin" />
        <h3 className="text-lg font-bold text-slate-900 font-mono">
          Synthesizing Weekly Autonomous Threat Intelligence...
        </h3>
        <p className="text-xs text-slate-700 mt-2 max-w-md mx-auto">
          Aggregating all 140+ weekly ingested threat records, identifying market shortfalls, and generating
          OSIVault zero-trust mitigation blueprints.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* =====================================================================
          0. WEEKLY INTELLIGENCE INBOX (NEWEST BRIEFINGS AT TOP LIKE EMAILS)
      ===================================================================== */}
      {data.availableWeeks && data.availableWeeks.length > 0 && (
        <div className="rounded-3xl cyber-pro-card cyber-laser-top p-5 sm:p-6 shadow-xl bg-white/95 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-700 shrink-0">
                <Inbox className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-mono font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                  <span>Weekly AI Solutions Inbox</span>
                  <span className="px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-bold">
                    {data.availableWeeks.length} {data.availableWeeks.length === 1 ? "Week" : "Weeks"}
                  </span>
                </div>
                <p className="text-[11px] font-mono text-slate-600">
                  Monday 12:01 AM automated dispatches &bull; Newest briefings arrive at top while previous weeks stay archived
                </p>
              </div>
            </div>

            {data.pipelineStatus && (
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                <span className="px-2.5 py-1 rounded-xl bg-cyan-50 text-cyan-900 border border-cyan-200 font-bold flex items-center gap-1.5">
                  <CalendarClock className="w-3.5 h-3.5 text-cyan-700" />
                  <span>
                    Collecting {data.pipelineStatus.activeWeekId}:{" "}
                    {data.pipelineStatus.collectedWeeklyArticles} news JSON
                  </span>
                </span>
                <span className="px-2.5 py-1 rounded-xl bg-slate-100 text-slate-700 border border-slate-200 font-semibold">
                  Next AI Run: {data.pipelineStatus.nextAiRunAt}
                </span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {data.availableWeeks.map((w, idx) => {
              const isSelected = w.week_id === data.weekId;
              const isLatest = idx === 0;
              return (
                <button
                  key={w.week_id}
                  type="button"
                  onClick={() => onSelectWeek?.(w.week_id)}
                  className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between gap-2.5 ${
                    isSelected
                      ? "bg-gradient-to-br from-indigo-50 via-white to-cyan-50 border-indigo-400 shadow-md ring-2 ring-indigo-500/15"
                      : "bg-slate-50/70 hover:bg-white border-slate-200 hover:border-indigo-300"
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="text-xs font-mono font-black text-indigo-800">
                        {w.week_id}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {isLatest && (
                          <span className="px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[9px] font-mono font-black tracking-wide">
                            NEW BRIEFING
                          </span>
                        )}
                        {w.is_ai_processed && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-[9px] font-mono font-bold inline-flex items-center gap-1">
                            <Lock className="w-2.5 h-2.5" />
                            <span>LOCKED</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="text-xs font-bold text-slate-900 line-clamp-1">
                      {w.date_slot_label || w.week_title}
                    </div>

                    {w.executive_summary_preview && (
                      <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                        {w.executive_summary_preview}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-[10px] font-mono text-slate-700 font-semibold">
                    <span>
                      {w.input_articles_given_to_ai || w.total_threats_analyzed} JSON &rarr; Top 20
                    </span>
                    <span className="text-rose-700 font-bold">{w.critical_count} Critical</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* =====================================================================
          1. BROADCAST EXECUTIVE HEADER & WEEK SELECTOR
      ===================================================================== */}
      <div className="rounded-3xl cyber-pro-card cyber-laser-crimson p-6 sm:p-8 shadow-xl relative overflow-hidden bg-white/95">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="h-1 w-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-rose-500 absolute top-0 left-0" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center gap-1.5 shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>AI THREAT SYNTHESIS LEDGER</span>
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1 shadow-2xs">
                {data.isAiProcessed ? (
                  <Lock className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                )}
                <span>{data.isAiProcessed ? "AI Processed & Locked" : "Weekly Audit Complete"}</span>
              </span>
              <span className="text-xs font-mono text-slate-400 hidden sm:inline">&bull;</span>
              <span className="text-xs font-mono text-slate-700 font-semibold hidden sm:inline">
                {data.aiModelName}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
              {data.weekTitle}
            </h2>
            <p className="text-xs sm:text-sm font-mono text-slate-700 mt-1">
              Monday–Sunday Slot:{" "}
              <strong className="text-indigo-600">
                {data.dateSlotLabel || data.dateRangeFormatted}
              </strong>
            </p>
          </div>

          {/* Week Selector Ribbon */}
          {data.availableWeeks && data.availableWeeks.length > 0 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <span className="text-xs font-mono text-slate-600 font-bold shrink-0 hidden sm:inline">
                Cycle History:
              </span>
              {data.availableWeeks.map((w) => (
                <button
                  key={w.week_id}
                  onClick={() => onSelectWeek?.(w.week_id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition whitespace-nowrap ${
                    w.week_id === data.weekId
                      ? "bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-md shadow-indigo-500/20"
                      : "bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200"
                  }`}
                >
                  {w.week_id}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Executive Summary Narrative */}
        <div className="mt-6 relative z-10">
          <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-normal">
            {data.executiveSummary}
          </p>
        </div>

        {/* 4 Tactical Cyber Intelligence Metrics */}
        <div className="mt-6 pt-6 border-t border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10 font-mono">
          <div className="cyber-pro-card cyber-laser-top p-5 rounded-3xl text-center group hover:border-cyan-400/60 transition-all shadow-xl">
            <div className="text-xl sm:text-2xl font-black text-indigo-600 group-hover:text-indigo-700">
              {data.inputArticlesGivenToAi || data.totalThreatsAnalyzed}+
            </div>
            <div className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5 font-bold">
              Weekly JSON Fed to AI
            </div>
          </div>

          <div className="cyber-pro-card cyber-laser-crimson p-5 rounded-3xl text-center group hover:border-rose-400/60 transition-all shadow-xl">
            <div className="text-xl sm:text-2xl font-black text-rose-600 group-hover:text-rose-700">
              Top 20
            </div>
            <div className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5 font-bold">
              Critical Vectors Isolated
            </div>
          </div>

          <div className="cyber-pro-card cyber-laser-top p-5 rounded-3xl text-center group hover:border-cyan-400/60 transition-all shadow-xl">
            <div className="text-xl sm:text-2xl font-black text-amber-700 group-hover:text-amber-800">
              {data.zeroDaysDiscovered} Disclosed
            </div>
            <div className="text-[10px] text-slate-600 uppercase tracking-wider mt-0.5 font-bold">
              Zero-Day Market Gaps
            </div>
          </div>

          <div className="cyber-pro-card cyber-laser-emerald p-5 rounded-3xl text-center group hover:border-emerald-400/60 transition-all shadow-xl">
            <div className="text-xl sm:text-2xl font-black text-emerald-700 group-hover:text-emerald-800">
              {data.topThreats.length || 20} Built
            </div>
            <div className="text-[10px] text-slate-600 uppercase tracking-wider mt-0.5 font-bold">
              OSIVault Blueprints
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          1.5 AI MODEL STATUS & ENGINE ORCHESTRATION BAR
      ===================================================================== */}
      <div className="p-5 sm:p-6 rounded-3xl cyber-pro-card cyber-laser-emerald shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-emerald-50/70 via-white to-cyan-50/70 border-emerald-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-700 shrink-0">
            <Cpu className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900">
                Active AI Engine: <strong className="text-indigo-700 font-extrabold">{data.aiModelName}</strong>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-mono font-bold shadow-2xs">
                {data.aiModelName.toLowerCase().includes("gemini") || data.aiModelName.toLowerCase().includes("groq")
                  ? "Live API Connected"
                  : "Free Tier Ready"}
              </span>
            </div>
            <p className="text-xs font-mono text-slate-700 font-medium mt-0.5">
              Google Gemini 3.5 Flash Lite &bull; Groq Llama 3.3 70B &bull; Local Offline Ollama
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 font-mono text-xs">
          <button
            onClick={() => setIsConfigOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-800 hover:text-slate-950 font-bold flex items-center gap-1.5 transition border border-slate-300 shadow-xs"
          >
            <Settings className="w-3.5 h-3.5 text-indigo-600" />
            <span>Configure AI Key</span>
          </button>

          <button
            onClick={handleTriggerAIRegenerate}
            disabled={isRegenerating}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 via-cyan-600 to-indigo-600 hover:opacity-95 text-white font-bold flex items-center gap-2 transition disabled:opacity-50 shadow-md shadow-indigo-500/20"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRegenerating ? "animate-spin" : ""}`} />
            <span>{isRegenerating ? "Synthesizing Live..." : "Re-Analyze with Live AI"}</span>
          </button>
        </div>
      </div>

      {synthNotice && (
        <div
          className={`p-3.5 rounded-2xl text-xs font-mono font-bold flex items-center justify-between gap-3 border shadow-xs animate-fadeIn ${
            synthNotice.status === "success"
              ? "bg-emerald-50 text-emerald-900 border-emerald-300"
              : "bg-rose-50 text-rose-900 border-rose-300"
          }`}
        >
          <span className="flex items-center gap-2">
            {synthNotice.status === "success" ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{synthNotice.message}</span>
          </span>
          <button
            onClick={() => setSynthNotice(null)}
            className="p-1 rounded-lg hover:bg-black/5 text-current"
            aria-label="Dismiss notification"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Free AI Configuration Modal */}
      {isConfigOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-2xl text-slate-900">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <h3 className="text-lg font-bold text-slate-900 font-mono">
                  Connect Free AI Model (Rs 0 Cost)
                </h3>
              </div>
              <button
                onClick={() => setIsConfigOpen(false)}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Choose a 100% free AI provider. No credit card is needed. Google AI Studio and Groq provide free API keys with generous daily quotas.
              </p>

              {/* Provider Selection Tabs */}
              <div className="grid grid-cols-2 gap-2 text-xs font-mono font-bold">
                <button
                  onClick={() => setSelectedProvider("gemini")}
                  className={`p-3 rounded-xl border text-left transition ${
                    selectedProvider === "gemini"
                      ? "bg-indigo-50 text-indigo-900 border-indigo-300 shadow-xs"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900"
                  }`}
                >
                  <div className="text-slate-900 font-black">Google Gemini</div>
                  <div className="text-[10px] text-indigo-700 mt-0.5">gemini-3.5-flash-lite &bull; Live API</div>
                </button>

                <button
                  onClick={() => setSelectedProvider("groq")}
                  className={`p-3 rounded-xl border text-left transition ${
                    selectedProvider === "groq"
                      ? "bg-indigo-50 text-indigo-900 border-indigo-300 shadow-xs"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900"
                  }`}
                >
                  <div className="text-slate-900 font-black">Groq Llama 3.3 70B</div>
                  <div className="text-[10px] text-indigo-600 mt-0.5">Ultra-Fast &bull; 100% Free</div>
                </button>
              </div>

              {/* Key Instructions link */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono">
                {selectedProvider === "gemini" ? (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-700">Get free key from Google AI Studio:</span>
                    <a
                      href="https://aistudio.google.com/app/apikey"
                      target="_blank"
                      rel="noreferrer"
                      className="text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-1"
                    >
                      <span>aistudio.google.com</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-700">Get free key from Groq Console:</span>
                    <a
                      href="https://console.groq.com/keys"
                      target="_blank"
                      rel="noreferrer"
                      className="text-indigo-700 hover:text-indigo-900 font-bold flex items-center gap-1"
                    >
                      <span>console.groq.com</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>

              {selectedProvider === "gemini" && (
                <div className="space-y-1.5 font-mono">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                    Gemini Model ID:
                  </label>
                  <input
                    type="text"
                    value={geminiModelInput}
                    onChange={(e) => setGeminiModelInput(e.target.value)}
                    placeholder="gemini-3.5-flash-lite"
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              )}

              {/* API Key Input */}
              <div className="space-y-1.5 font-mono">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Paste Free {selectedProvider === "gemini" ? "Gemini" : "Groq"} API Key:
                </label>
                <input
                  type="password"
                  placeholder={selectedProvider === "gemini" ? "AIzaSy..." : "gsk_..."}
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>

              {/* Optional Admin Token (for locked OSIVAULT_ADMIN_TOKEN production servers) */}
              <div className="space-y-1.5 font-mono">
                <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
                  Admin Token (Only if OSIVAULT_ADMIN_TOKEN is enabled on host):
                </label>
                <input
                  type="password"
                  placeholder="Optional X-OSIVault-Admin-Token"
                  value={adminTokenInput}
                  onChange={(e) => setAdminTokenInput(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 placeholder:text-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Status feedback */}
              {configResult && (
                <div
                  className={`p-3 rounded-xl text-xs font-mono font-bold flex items-center gap-2 ${
                    configResult.status === "success"
                      ? "bg-emerald-50 text-emerald-900 border border-emerald-300"
                      : "bg-rose-100 text-rose-900 border border-rose-300 font-black"
                  }`}
                >
                  {configResult.status === "success" ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  )}
                  <span>{configResult.message}</span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-2 flex items-center justify-end gap-3 font-mono text-xs">
                <button
                  onClick={() => setIsConfigOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveAIKey}
                  disabled={isConfiguring || !apiKeyInput.trim()}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:opacity-95 text-white font-bold transition disabled:opacity-50 flex items-center gap-2 shadow-md shadow-indigo-500/20"
                >
                  {isConfiguring ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Validating Live AI...</span>
                    </>
                  ) : (
                    <span>Connect &amp; Test Live Free AI</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          2. TOP 20 CYBER THREATS & OSIVAULT MITIGATION BLUEPRINTS
      ===================================================================== */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-mono font-black text-slate-900 uppercase tracking-wider">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-pulse" />
            <span>
              Top 20 Most Dangerous Threats of the Week &amp; Autonomous Cryptographic Solutions
            </span>
          </div>

          <span className="text-xs font-mono font-bold text-slate-700">
            Ranked 1 through 20 &bull; 100% Verified Mitigations
          </span>
        </div>

        {/* Top 20 Threat Cards Accordion List */}
        <div className="space-y-4">
          {data.topThreats.map((threat) => {
            const isExpanded = expandedRank === threat.rank;
            const noveltyMeta =
              NOVELTY_BADGE_STYLES[threat.noveltyClassification] || {
                label: threat.noveltyClassification.replace(/_/g, " "),
                className: "bg-indigo-100 text-indigo-900 border border-indigo-300 font-bold",
              };
            const currentTab = activeCodeTab[threat.rank] || "implementation";

            return (
              <div
                key={threat.id}
                className={`rounded-3xl transition-all duration-300 overflow-hidden shadow-xl ${
                  isExpanded
                    ? "cyber-pro-card cyber-laser-top border-indigo-400 bg-white shadow-xl"
                    : "cyber-pro-card bg-white/95 hover:border-indigo-400/50 shadow-md"
                }`}
              >
                {/* Accordion Summary Row (Always Visible) */}
                <div
                  onClick={() => toggleExpand(threat.rank)}
                  className="p-5 sm:p-6 cursor-pointer flex flex-col lg:flex-row lg:items-center justify-between gap-4 select-none"
                >
                  <div className="flex items-start gap-4 min-w-0">
                    {/* Rank Badge */}
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center font-mono font-black text-lg shrink-0 ${
                        threat.rank <= 3
                          ? "bg-gradient-to-br from-rose-500 to-red-600 text-white shadow-md shadow-rose-500/20 border border-rose-300"
                          : threat.rank <= 10
                          ? "bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/20 border border-amber-300"
                          : "bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-2xs"
                      }`}
                    >
                      #{threat.rank.toString().padStart(2, "0")}
                    </div>

                    {/* Threat Details */}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${noveltyMeta.className}`}
                        >
                          {noveltyMeta.label}
                        </span>

                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-100 text-slate-800 border border-slate-300 font-bold">
                          {threat.category}
                        </span>

                        {threat.cve && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-100 text-rose-900 border border-rose-300 font-black">
                            {threat.cve}
                          </span>
                        )}

                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-100 text-amber-900 border border-amber-300 font-black">
                          CVSS {threat.cvssScore}
                        </span>

                        <span className="text-[11px] font-mono text-slate-600 font-semibold">
                          {threat.detectedDateFormatted}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-black text-slate-900 hover:text-indigo-600 transition-colors line-clamp-2">
                        {threat.title}
                      </h3>
                    </div>
                  </div>

                  {/* Right: Quick Solution Pill & Chevron Toggle */}
                  <div className="flex items-center justify-between lg:justify-end gap-3 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-200">
                    {threat.solution && (
                      <span className="px-3 py-1 rounded-xl bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-mono font-bold flex items-center gap-1.5 shadow-2xs">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{threat.solution.targetModule} Neutralized</span>
                      </span>
                    )}

                    <button
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition"
                      aria-label="Toggle details"
                    >
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-indigo-600" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Expanded Detailed Breakdown & Solution Blueprint */}
                {isExpanded && (
                  <div className="px-5 pb-6 sm:px-6 sm:pb-8 pt-2 border-t border-slate-200 space-y-6">
                    {/* Threat Forensic Assessment Container */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {/* Box 1: Why Attack Happened & Blast Radius */}
                      <div className="p-5 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-3 shadow-xs">
                        <div className="text-xs font-mono font-black text-rose-900 uppercase tracking-wider flex items-center gap-2">
                          <Flame className="w-4 h-4 text-rose-600 shrink-0" />
                          <span>1. Why Attack Happened &amp; Danger Radius</span>
                        </div>
                        {threat.whyAttackHappened && (
                          <div className="p-3 rounded-xl bg-white/80 border border-rose-200/80 text-xs sm:text-sm text-slate-900 leading-relaxed">
                            <span className="font-mono font-bold text-rose-800 uppercase text-[10px] tracking-wider block mb-1">
                              Root Cause Analysis
                            </span>
                            {threat.whyAttackHappened}
                          </div>
                        )}
                        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-normal">
                          {threat.dangerFactorAnalysis}
                        </p>
                        <div className="pt-2 text-xs font-mono space-y-1.5 border-t border-rose-200/80">
                          <div className="text-slate-700">
                            Vector:{" "}
                            <strong className="text-rose-950 font-bold px-2 py-0.5 rounded bg-rose-100 border border-rose-200">
                              {threat.attackVector}
                            </strong>
                          </div>
                          <div className="text-slate-700">
                            Targeted:{" "}
                            <strong className="text-slate-900 font-semibold">
                              {threat.affectedSystems.join(", ") || "Enterprise Production Infrastructure"}
                            </strong>
                          </div>
                        </div>
                      </div>

                      {/* Box 2: Preventions Playbook & Commercial Shortfall */}
                      <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-3 shadow-xs">
                        <div className="text-xs font-mono font-black text-amber-900 uppercase tracking-wider flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                          <span>2. Prevention Controls &amp; Market Gap</span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-normal">
                          {threat.marketGapAnalysis}
                        </p>
                        {threat.preventionStrategies && threat.preventionStrategies.length > 0 && (
                          <div className="p-3 rounded-xl bg-white/85 border border-amber-200/80 space-y-1.5">
                            <div className="text-[10px] font-mono font-black text-emerald-800 uppercase tracking-wider">
                              Mandatory Prevention Controls
                            </div>
                            <ul className="space-y-1.5">
                              {threat.preventionStrategies.map((step, sIdx) => (
                                <li
                                  key={sIdx}
                                  className="text-xs text-slate-800 flex items-start gap-2 leading-relaxed"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        <div className="pt-2 text-xs font-mono border-t border-amber-200/80 text-slate-700">
                          MITRE ATT&amp;CK:{" "}
                          <strong className="text-indigo-950 font-bold px-2 py-0.5 rounded bg-indigo-100 border border-indigo-200">
                            {threat.mitreId}
                          </strong>{" "}
                          ({threat.mitreTactic || "Execution"})
                        </div>
                      </div>
                    </div>

                    {/* Box 3: OSIVault Autonomous Cryptographic Solution Blueprint */}
                    {threat.solution && (
                      <div className="p-6 rounded-2xl cyber-pro-card cyber-laser-emerald border border-emerald-300 shadow-md space-y-4 bg-gradient-to-br from-emerald-50/70 via-white to-indigo-50/50">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1.5">
                              <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-mono font-black shadow-xs flex items-center gap-1.5">
                                <ShieldCheck className="w-3.5 h-3.5" />
                                <span>OSIVAULT ZERO-TRUST BLUEPRINT</span>
                              </span>
                              <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs font-mono font-bold shadow-xs">
                                osivault.{threat.solution.targetModule}
                              </span>
                              <span className="text-xs font-mono text-emerald-800 font-bold hidden sm:inline">
                                {threat.solution.feasibilityRating}% Feasibility Verified
                              </span>
                            </div>
                            <h4 className="text-base sm:text-lg font-black text-slate-900 mt-2">
                              {threat.solution.solutionTitle}
                            </h4>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-mono font-bold border border-slate-300 shadow-2xs">
                              Status: {threat.solution.integrationStatus}
                            </span>
                          </div>
                        </div>

                        {/* Architectural Solution Specification */}
                        <div>
                          <span className="text-xs font-mono font-bold text-slate-800 uppercase tracking-wider block mb-1.5">
                            Architectural Neutralization Specification:
                          </span>
                          <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-normal">
                            {threat.solution.architecturalSpec}
                          </p>
                        </div>

                        {/* Python Code Implementation Invariant */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs font-mono flex-wrap gap-2">
                            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200">
                              <button
                                onClick={() =>
                                  setActiveCodeTab((prev) => ({ ...prev, [threat.rank]: "implementation" }))
                                }
                                className={`px-3 py-1.5 rounded-lg transition font-bold ${
                                  currentTab === "implementation"
                                    ? "bg-indigo-600 text-white shadow-xs"
                                    : "text-slate-600 hover:text-slate-900"
                                }`}
                              >
                                Python Core Invariant
                              </button>
                              {threat.solution.verificationTestCode && (
                                <button
                                  onClick={() =>
                                    setActiveCodeTab((prev) => ({ ...prev, [threat.rank]: "test" }))
                                  }
                                  className={`px-3 py-1.5 rounded-lg transition font-bold ${
                                    currentTab === "test"
                                      ? "bg-indigo-600 text-white shadow-xs"
                                      : "text-slate-600 hover:text-slate-900"
                                  }`}
                                >
                                  Verification Test Suite
                                </button>
                              )}
                            </div>

                            <button
                              onClick={() =>
                                handleCopyCode(
                                  threat.id,
                                  currentTab === "implementation"
                                    ? threat.solution!.pythonImplementationCode
                                    : threat.solution!.verificationTestCode || ""
                                )
                              }
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-indigo-700 hover:text-indigo-900 text-xs font-bold transition border border-slate-200 shadow-xs"
                            >
                              {copiedCodeId === threat.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  <span className="text-emerald-700">Copied Invariant!</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Copy Python Invariant</span>
                                </>
                              )}
                            </button>
                          </div>

                          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto max-h-56 scrollbar-thin shadow-inner">
                            <pre>
                              {currentTab === "implementation"
                                ? threat.solution.pythonImplementationCode
                                : threat.solution.verificationTestCode}
                            </pre>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
