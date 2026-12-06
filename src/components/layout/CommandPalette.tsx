"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Cpu,
  BookOpen,
  Sparkles,
  Shield,
  ArrowRight,
  X,
  ExternalLink,
  Lock,
  Database,
  KeyRound,
  FileCode,
  Radio,
  Award,
  Radar,
} from "lucide-react";
import { OSIVAULT_MODULES, OSIVAULT_META } from "@/data/osivault-data";
import { useAvatar } from "@/context/AvatarContext";

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  category: "module" | "charter" | "avatar" | "link";
  icon: React.ReactNode;
  badge?: string;
  badgeColor?: string;
  action: () => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const { setIsOpen, triggerAvatarQuestion } = useAvatar();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Global keydown listener for Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Module icon mapper
  const getModuleIcon = (slug: string) => {
    switch (slug) {
      case "fields":
        return <Lock className="w-4 h-4 text-sky-500" />;
      case "audit":
        return <Database className="w-4 h-4 text-emerald-500" />;
      case "auth":
        return <KeyRound className="w-4 h-4 text-violet-500" />;
      case "sftp":
        return <FileCode className="w-4 h-4 text-amber-500" />;
      case "tokens":
        return <Radio className="w-4 h-4 text-blue-500" />;
      case "sign":
        return <Award className="w-4 h-4 text-pink-500" />;
      case "watch":
        return <Radar className="w-4 h-4 text-teal-500" />;
      default:
        return <Cpu className="w-4 h-4 text-indigo-500" />;
    }
  };

  // Build items list
  const allItems: CommandItem[] = [
    // 7 Modules
    ...OSIVAULT_MODULES.map((m) => ({
      id: `mod-${m.slug}`,
      title: m.namespace,
      subtitle: `${m.name} &bull; ${m.complianceCode}`,
      category: "module" as const,
      icon: getModuleIcon(m.slug),
      badge: `${m.testCount} tests`,
      badgeColor: m.accentColor,
      action: () => {
        onClose();
        router.push(`/modules/${m.slug}`);
      },
    })),
    // Global SOC & Tools
    {
      id: "tool-news-wire",
      title: "Live Cyber Threat Intelligence Wire (Hourly)",
      subtitle: "Verified top 20 real-time cyber attacks, Meesho breach, CVEs & zero-days",
      category: "module" as const,
      icon: <Radio className="w-4 h-4 text-rose-500 animate-pulse" />,
      badge: "Hourly Ingestion",
      badgeColor: "#f43f5e",
      action: () => {
        onClose();
        router.push("/news");
      },
    },
    {
      id: "tool-soc",
      title: "Global SOC & Cyber Threat Defense Enclave",
      subtitle: "Live incident stream, in-browser WebCrypto benchmark & MITRE ATT&CK matrix",
      category: "module" as const,
      icon: <Radar className="w-4 h-4 text-cyan-400" />,
      badge: "SOC Radar",
      badgeColor: "#06b6d4",
      action: () => {
        onClose();
        router.push("/#enterprise-soc");
      },
    },
    {
      id: "tool-sdk",
      title: "Multi-Language Enterprise Code Studio",
      subtitle: "Python, TypeScript, Go, cURL & Docker integration templates",
      category: "module" as const,
      icon: <Cpu className="w-4 h-4 text-indigo-500" />,
      badge: "5 Languages",
      badgeColor: "#6366f1",
      action: () => {
        onClose();
        router.push("/#multi-lang-sdk");
      },
    },
    {
      id: "tool-compliance",
      title: "Enterprise Compliance & Posture Audit Wizard",
      subtitle: "HIPAA, PCI-DSS, SOC-2 readiness calculator & signed JSON export",
      category: "charter" as const,
      icon: <Award className="w-4 h-4 text-emerald-500" />,
      badge: "Audit Scorecard",
      badgeColor: "#10b981",
      action: () => {
        onClose();
        router.push("/#compliance-wizard");
      },
    },
    // Core Charter & Docs
    {
      id: "doc-charter",
      title: "Core Charter & 4 Crypto-Agility Rules",
      subtitle: "Non-negotiable invariants, fail-closed guarantees & stakeholders",
      category: "charter" as const,
      icon: <Shield className="w-4 h-4 text-indigo-600" />,
      badge: "docs/charter.md",
      action: () => {
        onClose();
        router.push("/docs");
      },
    },
    {
      id: "doc-conformance",
      title: "473 Automated Pytests Conformance Suite",
      subtitle: "472 passed, 1 PostgreSQL-only skipped across Python 3.12-3.13",
      category: "charter" as const,
      icon: <BookOpen className="w-4 h-4 text-emerald-600" />,
      badge: "472 Passed",
      action: () => {
        onClose();
        router.push("/docs");
      },
    },
    // ARIA AI Actions
    {
      id: "avatar-ask",
      title: "Talk to ARIA (Chief AI Security Architect)",
      subtitle: "Real human lip-sync walkthrough of all 8 zero-trust modules",
      category: "avatar" as const,
      icon: <Sparkles className="w-4 h-4 text-pink-500" />,
      badge: "Live Voice AI",
      action: () => {
        onClose();
        setIsOpen(true);
        triggerAvatarQuestion(
          "What is OSIVault, what is its central architectural motto, and how do its 8 decoupled modules work together?"
        );
      },
    },
    // GitHub Repo
    {
      id: "link-github",
      title: "GitHub Repository (OneSmarterInc/OSIVault_Security_System)",
      subtitle: "Official source code, tests, and charter documentation",
      category: "link" as const,
      icon: <ExternalLink className="w-4 h-4 text-slate-700" />,
      badge: "GitHub",
      action: () => {
        onClose();
        window.open(OSIVAULT_META.repoUrl, "_blank");
      },
    },
  ];

  // Filter items by query
  const filtered = allItems.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      (item.badge && item.badge.toLowerCase().includes(query.toLowerCase()))
  );

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % Math.max(1, filtered.length));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[selectedIndex]) {
        filtered[selectedIndex].action();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/60 backdrop-blur-md animate-fadeIn">
      {/* Click outside to close */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Dialog */}
      <div
        className="relative w-full max-w-2xl bg-white border border-slate-200/90 rounded-3xl shadow-2xl overflow-hidden rainbow-hover-ring z-10 animate-scaleUp"
        onKeyDown={handleKeyDown}
      >
        {/* Top Gradient Ribbon */}
        <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-cyan-400 via-emerald-400 via-amber-400 to-pink-500" />

        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-100 bg-white">
          <Search className="w-5 h-5 text-indigo-600 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type a command, module name (fields, audit, sftp...), or rule..."
            className="w-full text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none bg-transparent"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="p-1 rounded-lg hover:bg-slate-100 text-slate-400"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 rounded-lg bg-slate-100 border border-slate-200 text-[10px] font-mono text-slate-500 shadow-xs">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="max-h-[360px] overflow-y-auto p-2.5 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-xs font-mono">
              No matching modules or commands found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full text-left p-3 rounded-2xl flex items-center justify-between gap-3 transition-all ${
                    isSelected
                      ? "bg-indigo-50/80 border border-indigo-200 text-indigo-950 shadow-sm"
                      : "hover:bg-slate-50 text-slate-700 border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-xs ${
                        isSelected ? "bg-white" : "bg-slate-100"
                      }`}
                    >
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-mono font-bold text-slate-900 flex items-center gap-2">
                        <span className="truncate">{item.title}</span>
                      </div>
                      <div
                        className="text-[11px] text-slate-500 truncate mt-0.5"
                        dangerouslySetInnerHTML={{ __html: item.subtitle }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {item.badge && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-slate-100 text-slate-700 border border-slate-200">
                        {item.badge}
                      </span>
                    )}
                    <ArrowRight
                      className={`w-3.5 h-3.5 transition-transform ${
                        isSelected ? "text-indigo-600 translate-x-0.5" : "text-slate-300"
                      }`}
                    />
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Bottom Command Hints Footer */}
        <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-slate-500">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[10px]">↑</kbd>
              <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[10px]">↓</kbd>
              <span>navigate</span>
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[10px]">↵</kbd>
              <span>select</span>
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[10px]">esc</kbd>
              <span>close</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-indigo-700 font-bold">
            <Sparkles className="w-3.5 h-3.5 text-pink-500" />
            <span>OSIVault Core v{OSIVAULT_META.version}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
