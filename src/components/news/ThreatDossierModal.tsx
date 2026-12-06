"use client";

import React from "react";
import {
  X,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Flame,
  Clock,
  User,
  Share2,
  ExternalLink,
  Check,
  FileText,
  Activity,
  Terminal,
  Layers,
  Sparkles,
  CheckCircle2,
  Copy,
  Code2,
} from "lucide-react";
import { CyberNewsItem } from "@/lib/cyber-news-service";
import { CyberArticleDetails } from "@/lib/cyber-article-engine";

export type DossierReaderTab = "overview" | "killchain" | "detection" | "defense" | "iocs";

interface ThreatDossierModalProps {
  selectedItem: CyberNewsItem;
  enrichedArticle: CyberArticleDetails;
  sortedAndFilteredNews: CyberNewsItem[];
  currentModalIndex: number;
  modalScrollRef: React.RefObject<HTMLDivElement>;
  scrollProgress: number;
  readerActiveTab: DossierReaderTab;
  setReaderActiveTab: (tab: DossierReaderTab) => void;
  readerFontSize: "normal" | "large";
  setReaderFontSize: (size: "normal" | "large") => void;
  copiedBriefing: boolean;
  copiedCodeId: string | null;
  onClose: () => void;
  onModalScroll: () => void;
  onPrevArticle: () => void;
  onNextArticle: () => void;
  onCopyBriefing: () => void;
  onCopyCode: (id: string, code: string) => void;
}

export default function ThreatDossierModal({
  selectedItem,
  enrichedArticle,
  sortedAndFilteredNews,
  currentModalIndex,
  modalScrollRef,
  scrollProgress,
  readerActiveTab,
  setReaderActiveTab,
  readerFontSize,
  setReaderFontSize,
  copiedBriefing,
  copiedCodeId,
  onClose,
  onModalScroll,
  onPrevArticle,
  onNextArticle,
  onCopyBriefing,
  onCopyCode,
}: ThreatDossierModalProps) {
  const hasAnyIocs =
    Boolean(selectedItem.iocs.ips && selectedItem.iocs.ips.length > 0) ||
    Boolean(selectedItem.iocs.hashes && selectedItem.iocs.hashes.length > 0) ||
    Boolean(selectedItem.iocs.domains && selectedItem.iocs.domains.length > 0);

  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-950/75 backdrop-blur-md animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Dialog Window Container */}
      <div className="relative w-full max-w-5xl h-[92vh] sm:h-[88vh] rounded-3xl bg-white border border-slate-200 shadow-2xl text-slate-900 flex flex-col overflow-hidden">
        {/* Top Reading Progress Bar */}
        <div className="shrink-0 w-full h-1 bg-slate-100">
          <div
            style={{ width: `${scrollProgress}%` }}
            className="h-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-rose-500 transition-all duration-150"
          />
        </div>

        {/* Sticky Top Header */}
        <div className="shrink-0 flex items-center justify-between gap-2 sm:gap-3 px-4 sm:px-6 py-3.5 bg-white border-b border-slate-200 shadow-xs z-20">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-600 min-w-0">
            <span className="hidden sm:inline font-bold text-slate-500">DOSSIER</span>
            <span className="hidden sm:inline text-slate-300">/</span>
            <span className="px-2.5 py-0.5 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold truncate">
              {selectedItem.category}
            </span>
            <span className="text-slate-300 hidden md:inline">&bull;</span>
            <span className="text-slate-500 truncate font-mono text-xs hidden md:inline">
              {selectedItem.id}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div className="flex items-center gap-1 bg-slate-100 border border-slate-200 rounded-xl p-0.5 shadow-2xs">
              <button
                onClick={onPrevArticle}
                disabled={currentModalIndex <= 0}
                className="p-1.5 rounded-lg text-slate-700 hover:text-slate-950 hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition"
                title="Previous Report (Left Arrow)"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-[11px] font-mono text-indigo-700 px-1.5 font-bold tabular-nums">
                {currentModalIndex + 1}/{sortedAndFilteredNews.length}
              </span>
              <button
                onClick={onNextArticle}
                disabled={currentModalIndex === -1 || currentModalIndex >= sortedAndFilteredNews.length - 1}
                className="p-1.5 rounded-lg text-slate-700 hover:text-slate-950 hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition"
                title="Next Report (Right Arrow)"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-1 p-0.5 rounded-xl bg-slate-100 border border-slate-200 text-xs">
              <button
                onClick={() => setReaderFontSize("normal")}
                className={`px-2 py-1 rounded-lg transition text-xs font-mono font-bold ${
                  readerFontSize === "normal"
                    ? "bg-indigo-600 text-white shadow-2xs"
                    : "text-slate-700 hover:text-slate-950"
                }`}
                title="Normal text size"
              >
                A
              </button>
              <button
                onClick={() => setReaderFontSize("large")}
                className={`px-2 py-1 rounded-lg transition text-sm font-mono font-bold ${
                  readerFontSize === "large"
                    ? "bg-indigo-600 text-white shadow-2xs"
                    : "text-slate-700 hover:text-slate-950"
                }`}
                title="Large comfortable text size"
              >
                A+
              </button>
            </div>

            <button
              onClick={onCopyBriefing}
              className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-mono font-bold flex items-center gap-1.5 transition border border-slate-200 shadow-2xs"
              title="Copy full executive markdown dossier to clipboard"
            >
              {copiedBriefing ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700 font-bold">Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-indigo-600" />
                  <span className="hidden md:inline">Copy Briefing</span>
                </>
              )}
            </button>

            <a
              href={selectedItem.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-mono font-bold flex items-center gap-1.5 transition border border-slate-200 shadow-2xs"
              title="Open official advisory bulletin"
            >
              <span className="hidden md:inline">Source Bulletin</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-700 transition border border-slate-200 shadow-2xs"
              aria-label="Close dossier (ESC)"
              title="Close (Press ESC)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Canvas */}
        <div
          ref={modalScrollRef}
          onScroll={onModalScroll}
          tabIndex={0}
          className="flex-1 overflow-y-auto p-5 sm:p-8 md:p-10 space-y-8 overscroll-contain focus:outline-none"
        >
          {/* Article Metadata Header */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span
                className={`px-3 py-1 rounded-full text-xs font-mono font-black tracking-wide flex items-center gap-1.5 ${
                  selectedItem.severity === "CRITICAL"
                    ? "bg-rose-100 text-rose-900 border border-rose-300"
                    : "bg-amber-100 text-amber-900 border border-amber-300"
                }`}
              >
                <Flame className="w-3.5 h-3.5" />
                <span>{enrichedArticle.threatLevel}</span>
              </span>

              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-slate-100 text-slate-800 border border-slate-300">
                {selectedItem.category}
              </span>

              {selectedItem.cve && (
                <span className="px-3 py-1 rounded-full text-xs font-mono font-black bg-rose-100 text-rose-900 border border-rose-300">
                  {selectedItem.cve} (CVSS {selectedItem.cvssScore})
                </span>
              )}

              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-100 text-emerald-900 border border-emerald-300 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>{selectedItem.reliabilityScore}% Verified Threat Invariant</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 leading-tight tracking-tight">
              {selectedItem.title}
            </h1>

            <div className="mt-4 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-700">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-slate-900 font-black">{enrichedArticle.author}</div>
                  <div className="text-xs text-slate-600 font-semibold">{enrichedArticle.authorRole}</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-slate-700 font-medium">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-indigo-600" />
                  <span>{enrichedArticle.readingTime}</span>
                </span>
                <span className="text-slate-300">&bull;</span>
                <span>
                  Published: <strong className="text-slate-900 font-bold">{enrichedArticle.publishedDateFormatted}</strong>
                </span>
                <span className="text-slate-300">&bull;</span>
                <span className="text-emerald-800 font-bold">{selectedItem.source}</span>
              </div>
            </div>
          </div>

          {/* Section Jump Ribbon */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-100 border border-slate-200 overflow-x-auto scrollbar-none text-xs font-mono font-bold">
            <button
              onClick={() => setReaderActiveTab("overview")}
              className={`px-3.5 py-2 rounded-xl transition whitespace-nowrap flex items-center gap-1.5 ${
                readerActiveTab === "overview"
                  ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-500/20"
                  : "text-slate-700 hover:text-slate-950 hover:bg-slate-200/80"
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>1. Threat Overview</span>
            </button>
            <button
              onClick={() => setReaderActiveTab("killchain")}
              className={`px-3.5 py-2 rounded-xl transition whitespace-nowrap flex items-center gap-1.5 ${
                readerActiveTab === "killchain"
                  ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-500/20"
                  : "text-slate-700 hover:text-slate-950 hover:bg-slate-200/80"
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>2. Attack Kill-Chain</span>
            </button>
            <button
              onClick={() => setReaderActiveTab("detection")}
              className={`px-3.5 py-2 rounded-xl transition whitespace-nowrap flex items-center gap-1.5 ${
                readerActiveTab === "detection"
                  ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-500/20"
                  : "text-slate-700 hover:text-slate-950 hover:bg-slate-200/80"
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>3. SOC Detection Playbook</span>
            </button>
            <button
              onClick={() => setReaderActiveTab("defense")}
              className={`px-3.5 py-2 rounded-xl transition whitespace-nowrap flex items-center gap-1.5 ${
                readerActiveTab === "defense"
                  ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-500/20"
                  : "text-slate-700 hover:text-slate-950 hover:bg-slate-200/80"
              }`}
            >
              <ShieldCheck
                className={`w-3.5 h-3.5 ${
                  readerActiveTab === "defense" ? "text-emerald-300" : "text-emerald-600"
                }`}
              />
              <span>4. OSIVault Zero-Trust Fix</span>
            </button>
            <button
              onClick={() => setReaderActiveTab("iocs")}
              className={`px-3.5 py-2 rounded-xl transition whitespace-nowrap flex items-center gap-1.5 ${
                readerActiveTab === "iocs"
                  ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-500/20"
                  : "text-slate-700 hover:text-slate-950 hover:bg-slate-200/80"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>5. IoCs &amp; MITRE Matrix</span>
            </button>
          </div>

          {/* TAB 1: THREAT OVERVIEW */}
          {readerActiveTab === "overview" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-50/70 via-sky-50/50 to-white border border-indigo-200 shadow-xs space-y-3">
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  <h3 className="text-xs font-mono font-black uppercase tracking-wider text-indigo-950">
                    Executive Key Takeaways &amp; Threat Blast Radius
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {enrichedArticle.keyTakeaways.map((takeaway, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h2 className="text-xl font-black text-slate-900 font-mono flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
                  <span>Executive Threat Assessment</span>
                </h2>
                <p
                  className={`text-slate-800 leading-relaxed ${
                    readerFontSize === "large" ? "text-base sm:text-lg" : "text-sm sm:text-base"
                  }`}
                >
                  {enrichedArticle.executiveAssessment}
                </p>
                <p
                  className={`text-slate-800 leading-relaxed ${
                    readerFontSize === "large" ? "text-base sm:text-lg" : "text-sm sm:text-base"
                  }`}
                >
                  {selectedItem.fullAnalysis}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 leading-relaxed font-mono">
                <span className="text-indigo-700 font-black uppercase text-xs block mb-1">
                  Threat Horizon Context:
                </span>
                {enrichedArticle.threatHorizonContext}
              </div>

              <div>
                <h3 className="text-xs font-mono font-black uppercase tracking-wider text-slate-900 mb-3">
                  Technical Impact Matrix
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-slate-600 block uppercase text-[10px] font-bold">Confidentiality</span>
                    <span className="text-rose-700 font-black text-base mt-1 block">
                      {enrichedArticle.impactRadius.confidentialityImpact}
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-slate-600 block uppercase text-[10px] font-bold">Integrity</span>
                    <span className="text-amber-800 font-black text-base mt-1 block">
                      {enrichedArticle.impactRadius.integrityImpact}
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-slate-600 block uppercase text-[10px] font-bold">Availability</span>
                    <span className="text-indigo-700 font-black text-base mt-1 block">
                      {enrichedArticle.impactRadius.availabilityImpact}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono font-black uppercase tracking-wider text-slate-900 mb-2">
                  Targeted Systems &amp; Software Layers
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedItem.affectedEntities.map((ent) => (
                    <span
                      key={ent}
                      className="px-3 py-1 rounded-xl bg-slate-100 text-xs font-mono text-slate-800 border border-slate-300 font-bold"
                    >
                      {ent}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: TECHNICAL ATTACK KILL-CHAIN */}
          {readerActiveTab === "killchain" && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h2 className="text-xl font-black text-slate-900 font-mono flex items-center gap-2 mb-2">
                  <Activity className="w-5 h-5 text-indigo-600" />
                  <span>Step-by-Step Technical Kill-Chain Breakdown</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Forensic reconstruction of how threat actors breached controls, traversed internal networks, and executed payloads.
                </p>
              </div>

              <div className="space-y-4">
                {enrichedArticle.killChain.map((phase) => (
                  <div
                    key={phase.phaseNumber}
                    className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-mono font-bold text-xs shadow-2xs">
                          {phase.phaseNumber}
                        </span>
                        <h3 className="text-sm sm:text-base font-black text-slate-900 font-mono">
                          {phase.phaseName}
                        </h3>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 font-mono text-[11px] font-bold border border-slate-300">
                        {phase.technique}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed mb-3">
                      {phase.description}
                    </p>

                    <div className="p-3.5 rounded-xl bg-white border border-slate-200 font-mono text-xs text-slate-800 flex items-start gap-2 shadow-2xs">
                      <Terminal className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-indigo-950 font-bold">Forensic Evidence: </strong>
                        <span>{phase.forensicEvidence}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-900 font-mono leading-relaxed">
                <strong className="text-rose-950 font-black block mb-1">Architectural Root Cause:</strong>
                {enrichedArticle.architecturalRootCause}
              </div>
            </div>
          )}

          {/* TAB 3: SOC DETECTION PLAYBOOK */}
          {readerActiveTab === "detection" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-xl font-black text-slate-900 font-mono flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-indigo-600" />
                    <span>SOC Hunting &amp; Threat Detection Playbook</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-700 mt-1">
                    Deployable rule query to detect indicators and anomalous behaviors in enterprise SIEM &amp; EDR environments.
                  </p>
                </div>

                <span className="px-3 py-1 rounded-xl bg-indigo-100 text-indigo-900 border border-indigo-300 font-mono text-xs font-black">
                  {enrichedArticle.socDetectionPlaybook.ruleType}
                </span>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-mono font-black text-slate-900">
                    {enrichedArticle.socDetectionPlaybook.ruleTitle}
                  </span>
                  <button
                    onClick={() =>
                      onCopyCode(
                        "detection-query",
                        enrichedArticle.socDetectionPlaybook.query
                      )
                    }
                    className="px-3 py-1 rounded-lg bg-white hover:bg-slate-100 text-xs font-mono text-indigo-700 font-bold border border-slate-200 flex items-center gap-1.5 transition shadow-2xs"
                  >
                    {copiedCodeId === "detection-query" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700 font-bold">Rule Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Rule</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto scrollbar-thin shadow-inner">
                  <code>{enrichedArticle.socDetectionPlaybook.query}</code>
                </pre>

                <div className="mt-4 pt-3 border-t border-slate-200 text-xs font-mono text-slate-800 leading-relaxed">
                  <strong className="text-indigo-900 font-bold">SOC Analyst Guidance: </strong>
                  {enrichedArticle.socDetectionPlaybook.huntingGuidance}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 mb-3">
                  Recommended Immediate Incident Remediation Steps
                </h3>
                <div className="space-y-2">
                  {enrichedArticle.remediationRoadmap.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 font-medium">
                      <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-900 border border-indigo-200 flex items-center justify-center shrink-0 font-mono text-[10px] font-bold">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: OSIVAULT ZERO-TRUST NEUTRALIZATION */}
          {readerActiveTab === "defense" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-50/70 via-white to-indigo-50/50 border border-emerald-300 shadow-md space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-600" />
                    <h2 className="text-lg font-black text-slate-900 font-mono">
                      OSIVault Zero-Trust Mathematical Neutralization
                    </h2>
                  </div>

                  <span className="px-3 py-1 rounded-xl bg-emerald-600 text-white font-mono text-xs font-black shadow-2xs">
                    Zero-Trust Invariant Verified
                  </span>
                </div>

                <div className="mb-4">
                  <div className="text-xs font-mono text-slate-700 font-bold mb-1">Target Mitigation Core:</div>
                  <div className="text-sm font-mono font-bold text-slate-900 flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-bold text-xs">
                      {selectedItem.osivaultDefense.moduleName}
                    </span>
                    <span className="text-slate-400">&bull;</span>
                    <span className="text-slate-800 font-semibold">
                      {selectedItem.osivaultDefense.defenseMechanism}
                    </span>
                  </div>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-inner">
                  <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-900 border-b border-slate-800 text-xs font-mono">
                    <span className="text-slate-200 font-bold flex items-center gap-2">
                      <Code2 className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Python Implementation Defense Blueprint</span>
                    </span>

                    <button
                      onClick={() =>
                        onCopyCode(
                          selectedItem.id,
                          selectedItem.osivaultDefense.codeExample
                        )
                      }
                      className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold flex items-center gap-1.5 transition text-xs shadow-xs"
                    >
                      {copiedCodeId === selectedItem.id ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                          <span>Copied Invariant</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Invariant Code</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="p-5 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed scrollbar-thin">
                    <code>{selectedItem.osivaultDefense.codeExample}</code>
                  </pre>
                </div>

                <div className="mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-mono text-emerald-950 leading-relaxed">
                  <strong className="text-emerald-900 font-black">Why OSIVault Immunity Holds: </strong>
                  Even if upstream applications suffer compromise or reverse proxy tokens leak, OSIVault decouples encryption keys from storage and enforces hardware attestation and HMAC hash-chain verification at the engine level. Attackers obtain zero decryptable plaintext.
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: IOCS & MITRE ATT&CK MATRIX */}
          {readerActiveTab === "iocs" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 mb-3 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-600" />
                  <span>MITRE ATT&amp;CK Matrix Correlation</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                  <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
                    <span className="text-slate-600 block uppercase text-[10px] font-bold">Tactic</span>
                    <span className="text-slate-900 font-bold text-sm mt-1 block">
                      {selectedItem.mitreTactic}
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
                    <span className="text-slate-600 block uppercase text-[10px] font-bold">Technique Identifier</span>
                    <span className="text-indigo-900 font-black text-sm mt-1 block">
                      {selectedItem.mitreId}
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs sm:col-span-2">
                    <span className="text-slate-600 block uppercase text-[10px] font-bold">Attack Vector</span>
                    <span className="text-slate-900 font-bold text-sm mt-1 block">
                      {selectedItem.attackVector}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-mono space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-indigo-600" />
                    <span>Forensic Indicators of Compromise (IoCs)</span>
                  </h3>
                  <span className="text-slate-600 text-[11px] font-bold">Authorized Threat Data</span>
                </div>

                {!hasAnyIocs && (
                  <div className="p-4 rounded-xl bg-white border border-slate-200 text-slate-700 leading-relaxed">
                    No raw IPv4, SHA-256, or external domain IoCs were embedded in the upstream syndication summary. Refer to the official vendor advisory link or SOC Detection Playbook tab for behavioral indicators.
                  </div>
                )}

                {selectedItem.iocs.ips && selectedItem.iocs.ips.length > 0 && (
                  <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
                    <div className="flex items-center justify-between mb-1.5">
                      <strong className="text-slate-800 font-bold">Malicious IPs:</strong>
                      <button
                        onClick={() => onCopyCode("ioc-ips", selectedItem.iocs.ips!.join("\n"))}
                        className="text-[10px] text-indigo-700 hover:text-indigo-900 font-bold flex items-center gap-1"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{copiedCodeId === "ioc-ips" ? "Copied" : "Copy IPs"}</span>
                      </button>
                    </div>
                    <div className="text-rose-700 font-mono font-bold break-words">
                      {selectedItem.iocs.ips.join(", ")}
                    </div>
                  </div>
                )}

                {selectedItem.iocs.hashes && selectedItem.iocs.hashes.length > 0 && (
                  <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
                    <div className="flex items-center justify-between mb-1.5">
                      <strong className="text-slate-800 font-bold">Payload SHA-256 Hashes:</strong>
                      <button
                        onClick={() => onCopyCode("ioc-hashes", selectedItem.iocs.hashes!.join("\n"))}
                        className="text-[10px] text-indigo-700 hover:text-indigo-900 font-bold flex items-center gap-1"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{copiedCodeId === "ioc-hashes" ? "Copied" : "Copy Hashes"}</span>
                      </button>
                    </div>
                    <div className="text-rose-700 font-mono font-bold break-all">
                      {selectedItem.iocs.hashes.join(", ")}
                    </div>
                  </div>
                )}

                {selectedItem.iocs.domains && selectedItem.iocs.domains.length > 0 && (
                  <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
                    <div className="flex items-center justify-between mb-1.5">
                      <strong className="text-slate-800 font-bold">Adversary C2 Domains:</strong>
                      <button
                        onClick={() => onCopyCode("ioc-domains", selectedItem.iocs.domains!.join("\n"))}
                        className="text-[10px] text-indigo-700 hover:text-indigo-900 font-bold flex items-center gap-1"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{copiedCodeId === "ioc-domains" ? "Copied" : "Copy Domains"}</span>
                      </button>
                    </div>
                    <div className="text-slate-900 font-mono font-bold break-words">
                      {selectedItem.iocs.domains.join(", ")}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Next Incident Quick Jump Banner */}
          {currentModalIndex !== -1 && currentModalIndex < sortedAndFilteredNews.length - 1 && (
            <div className="pt-2">
              <button
                onClick={onNextArticle}
                className="w-full p-4 rounded-2xl bg-gradient-to-r from-indigo-50 via-sky-50 to-white border border-indigo-200 hover:border-indigo-400 hover:shadow-md text-left transition group flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <span className="text-[10px] font-mono font-bold text-indigo-700 uppercase tracking-wider block mb-1">
                    Up Next in Threat Wire &rarr;
                  </span>
                  <span className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-indigo-700 transition-colors line-clamp-1">
                    {sortedAndFilteredNews[currentModalIndex + 1].title}
                  </span>
                </div>
                <div className="w-9 h-9 rounded-xl bg-indigo-100 border border-indigo-200 group-hover:bg-indigo-600 flex items-center justify-center shrink-0 transition">
                  <ChevronRight className="w-4 h-4 text-indigo-700 group-hover:text-white group-hover:translate-x-0.5 transition" />
                </div>
              </button>
            </div>
          )}

          {/* Bottom Dossier Footer */}
          <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <a
              href={selectedItem.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-mono font-bold flex items-center gap-2 transition border border-slate-200 shadow-2xs"
            >
              <span>Official Intelligence Bulletin at {selectedItem.source}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <div className="flex items-center gap-3">
              <button
                onClick={onCopyBriefing}
                className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-mono font-bold flex items-center gap-2 transition border border-slate-200 shadow-2xs"
              >
                <Share2 className="w-3.5 h-3.5 text-indigo-600" />
                <span>{copiedBriefing ? "Copied!" : "Share Dossier"}</span>
              </button>

              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:opacity-95 text-white text-xs font-mono font-bold transition shadow-md shadow-indigo-500/20"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
