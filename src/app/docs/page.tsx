"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  BookOpen,
  Volume2,
  Search,
  Copy,
  Check,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  } from "lucide-react";
import {
  OSIVAULT_META,
  OSIVAULT_MODULES,
  CHARTER_RULES,
  COMPLIANCE_MATRIX,
} from "@/data/osivault-data";
import { useAvatar } from "@/context/AvatarContext";

function DocsContent() {
  const searchParams = useSearchParams();
  const initialMod = searchParams.get("module");

  const { triggerModuleLecture, triggerAvatarQuestion, setActiveModuleSlug, setIsOpen } =
    useAvatar();

  const [activeSection, setActiveSection] = useState<string>(initialMod || "charter");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (initialMod && OSIVAULT_MODULES.some((m) => m.slug === initialMod)) {
      setActiveSection(initialMod);
      setActiveModuleSlug(initialMod);
    } else if (typeof window !== "undefined" && window.location.hash) {
      const hash = window.location.hash.replace("#", "");
      if (
        ["charter", "quickstart", "compliance"].includes(hash) ||
        OSIVAULT_MODULES.some((m) => m.slug === hash)
      ) {
        setActiveSection(hash);
        if (OSIVAULT_MODULES.some((m) => m.slug === hash)) {
          setActiveModuleSlug(hash);
        }
      }
    }
  }, [initialMod, setActiveModuleSlug]);

  const handleSelectSection = (sec: string) => {
    setActiveSection(sec);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${sec}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (OSIVAULT_MODULES.some((m) => m.slug === sec)) {
      setActiveModuleSlug(sec);
    } else {
      setActiveModuleSlug(undefined);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const currentModule = OSIVAULT_MODULES.find((m) => m.slug === activeSection);

  return (
    <div className="cyber-grid-bg min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* =================================================================
              LEFT SIDEBAR NAVIGATION (3 Cols)
          ================================================================= */}
          <aside className="lg:col-span-3 lg:sticky lg:top-20 bg-white/95 backdrop-blur-xl border-2 border-indigo-100 rounded-3xl p-4 space-y-5 shadow-xl shadow-indigo-500/5">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-indigo-600 font-black mb-2 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" /> OSIVault Documentation
              </div>

              {/* Search Input */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter modules or APIs..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Group 1: Architecture & Setup */}
            <div className="space-y-1">
              <div className="px-2 text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                1. Core Governance &amp; Setup
              </div>
              {[
                { id: "charter", label: "Executive Overview & Core Charter" },
                { id: "quickstart", label: "Prerequisites & 5-Step Integration" },
                { id: "compliance", label: "Compliance & 473-Test Verification" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSelectSection(item.id)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition ${
                    activeSection === item.id
                      ? "bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-md"
                      : "text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Group 2: All 8 Modules Deep-Dive */}
            <div className="space-y-1">
              <div className="px-2 text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                2. Module Reference ({OSIVAULT_MODULES.length} Modules)
              </div>
              {OSIVAULT_MODULES.filter(
                (m) =>
                  !searchQuery ||
                  m.namespace.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  m.publicApi.some((a) =>
                    a.name.toLowerCase().includes(searchQuery.toLowerCase())
                  )
              ).map((mod) => (
                <button
                  key={mod.slug}
                  onClick={() => handleSelectSection(mod.slug)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-mono font-bold transition flex items-center justify-between ${
                    activeSection === mod.slug
                      ? "bg-slate-900 text-white shadow-md"
                      : "text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: mod.accentColor }}
                    />
                    {mod.namespace}
                  </span>
                  <span className="text-[10px] opacity-75">{mod.testCount}t</span>
                </button>
              ))}
            </div>

            {/* Sidebar AI Teacher Callout */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white space-y-2.5 shadow-lg">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-indigo-950/60 border-2 border-white shrink-0 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-cyan-300" />
                </div>
                <div className="text-xs font-black">Interactive 3D AI Doc Guide</div>
              </div>
              <p className="text-[11px] text-white/90 leading-relaxed">
                Click below and ARIA (3D AI Security Architect) will narrate and explain this exact
                documentation section aloud in clear English!
              </p>
              <button
                onClick={() => {
                  setIsOpen(true);
                  if (currentModule) {
                    triggerModuleLecture(currentModule.slug);
                  } else {
                    triggerAvatarQuestion(
                      "Explain OSIVault's Core Charter, main architectural motto, and 5-step integration blueprint."
                    );
                  }
                }}
                className="w-full py-2 rounded-xl bg-white text-slate-950 font-black text-xs font-mono flex items-center justify-center gap-1.5 shadow transition hover:scale-[1.02]"
              >
                <Volume2 className="w-3.5 h-3.5 text-indigo-600" />
                <span>Listen to ARIA</span>
              </button>
            </div>
          </aside>

          {/* =================================================================
              RIGHT MAIN DOCUMENTATION VIEW (9 Cols)
          ================================================================= */}
          <div className="lg:col-span-9 space-y-8">
            {/* Top "Ask 3D AI Avatar" Sticky Callout Bar */}
            <div className="rounded-3xl p-[2px] bg-gradient-to-r from-indigo-500 via-cyan-400 via-pink-500 to-amber-400 shadow-xl shadow-indigo-500/10">
              <div className="bg-white rounded-[22px] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full bg-indigo-950 border-2 border-indigo-500 shadow-md shrink-0 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-cyan-300" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-indigo-600 font-black flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-pink-500" /> Interactive 3D AI Documentation Architect
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 font-medium mt-0.5">
                      Prefer an interactive audio walkthrough? Click{" "}
                      <strong className="text-indigo-700">&ldquo;Explain This Doc Aloud&rdquo;</strong>{" "}
                      and ARIA will walk you through every specification with real-time 3D lip-sync!
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setIsOpen(true);
                    if (currentModule) {
                      triggerModuleLecture(currentModule.slug);
                    } else if (activeSection === "quickstart") {
                      triggerAvatarQuestion(
                        "Explain the 5-step process to integrate OSIVault into a Django application."
                      );
                    } else if (activeSection === "compliance") {
                      triggerAvatarQuestion(
                        "Explain OSIVault's regulatory compliance mappings (HIPAA, NIST, SOC2, FIPS 205) and 473-test verification suite."
                      );
                    } else {
                      triggerAvatarQuestion(
                        "What is OSIVault, and what are its Core Charter and 4 Crypto-Agility Rules?"
                      );
                    }
                  }}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white font-black text-xs font-mono flex items-center gap-2 shadow-lg shrink-0 transition hover:scale-105"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>
                    Explain {currentModule ? currentModule.namespace : "This Document"} Aloud
                  </span>
                </button>
              </div>
            </div>

            {/* ===============================================================
                SECTION A: EXECUTIVE OVERVIEW & CORE CHARTER
            =============================================================== */}
            {activeSection === "charter" && (
              <div className="bg-white/95 border-2 border-indigo-100 rounded-3xl p-6 sm:p-9 space-y-8 shadow-xl shadow-indigo-500/5">
                <div>
                  <span className="px-3 py-1 rounded-full bg-indigo-100 border border-indigo-200 text-xs font-mono font-bold text-indigo-700">
                    docs/charter.md &bull; Version {OSIVAULT_META.version}
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3">
                    OSIVault Core Charter &amp; Executive Architecture
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-500 font-mono mt-1">
                    Lead Author: {OSIVAULT_META.leadAuthor} ({OSIVAULT_META.contactEmail})
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-50 to-cyan-50 border border-indigo-200 space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-indigo-700 font-black">
                    The Charter Guarantee (Why OSIVault Exists)
                  </div>
                  <p className="text-sm text-slate-800 font-medium leading-relaxed">
                    {OSIVAULT_META.mainMotto}
                  </p>
                </div>

                {/* Production Heritage */}
                <div className="space-y-3">
                  <h2 className="text-xl font-black text-slate-900">
                    1. One Smarter Production Heritage
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {OSIVAULT_META.originSystems.map((sys) => (
                      <div
                        key={sys.name}
                        className="p-4 rounded-2xl bg-slate-50 border border-slate-200"
                      >
                        <div className="text-sm font-black text-slate-900">{sys.name}</div>
                        <div className="text-xs font-mono font-bold text-indigo-600 mt-0.5">
                          {sys.role}
                        </div>
                        <p className="text-xs text-slate-600 mt-2">{sys.contribution}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4 Binding Charter Rules */}
                <div className="space-y-4">
                  <h2 className="text-xl font-black text-slate-900">
                    2. The 4 Binding Core Charter Rules
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {CHARTER_RULES.map((r) => (
                      <div
                        key={r.number}
                        className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-xs font-mono font-bold">
                            RULE #{r.number} &bull; {r.badge}
                          </span>
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        </div>
                        <h3 className="text-base font-black text-slate-900">{r.title}</h3>
                        <p className="text-xs text-slate-600 leading-relaxed">{r.rule}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ===============================================================
                SECTION B: UNIVERSAL PREREQUISITES & 5-STEP INTEGRATION
            =============================================================== */}
            {activeSection === "quickstart" && (
              <div className="bg-white/95 border-2 border-indigo-100 rounded-3xl p-6 sm:p-9 space-y-8 shadow-xl shadow-indigo-500/5">
                <div>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-xs font-mono font-bold text-emerald-800">
                    Universal Integration Blueprint
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3">
                    Prerequisites &amp; 5-Step Project Integration Guide
                  </h1>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      num: "01",
                      title: "Install OSIVault via Git (OneSmarterInc Official Repo)",
                      desc: "Installs OSIVault from OneSmarterInc/OSIVault_Security_System with cryptography, webauthn, paramiko, pyotp, qrcode, and pillow.",
                      code: `${OSIVAULT_META.installCommand}\n# Or with PostgreSQL driver included:\npip install "osivault[postgres] @ git+https://github.com/OneSmarterInc/OSIVault_Security_System.git"`,
                    },
                    {
                      num: "02",
                      title: "Register Required Apps in settings.py",
                      desc: "Add osivault.audit, osivault.auth, and osivault.sftp to INSTALLED_APPS as needed (fields, tokens, sign, watch, and pqc require no INSTALLED_APPS entry).",
                      code: `INSTALLED_APPS = [
    # ...
    "osivault.audit",  # Merkle hash-chain logging
    "osivault.auth",   # Hardware FIDO2/WebAuthn MFA, TOTP & Email OTP
    "osivault.sftp",   # At-rest encrypted SFTP transport & watcher
]`,
                    },
                    {
                      num: "03",
                      title: "Configure Secrets (ENVIRONMENT=production fails closed if missing)",
                      desc: "Set your cryptographic keys in environment variables or Django settings.py.",
                      code: `ENVIRONMENT=production
OSIVAULT_FIELD_KEY=hex:<64_hex_chars>
OSIVAULT_SEARCH_SALT=<your_hmac_salt>
OSIVAULT_AUDIT_CURRENT_KEY=<32+_byte_secret>
OSIVAULT_TOKEN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----
...
-----END PRIVATE KEY-----"
OSIVAULT_SFTP_KEY=hex:<64_hex_chars>`,
                    },
                    {
                      num: "04",
                      title: "Mount Auth URLs, Define Concrete Audit Model & Run Migrations",
                      desc: "Creates concrete OSIVaultAuditLog, WebAuthn, TOTP, Email OTP, and SFTP superuser tables.",
                      code: `python manage.py makemigrations
python manage.py migrate`,
                    },
                    {
                      num: "05",
                      title: "Verify Production Compliance",
                      desc: "Run osivault.watch.report() at startup or in CI/CD to enforce fail-closed compliance.",
                      code: `import osivault.watch
assert osivault.watch.report()["is_compliant"] is True`,
                    },
                  ].map((s) => (
                    <div
                      key={s.num}
                      className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-black text-slate-900">
                          <span className="text-indigo-600 font-mono mr-2">Step {s.num}:</span>
                          {s.title}
                        </h3>
                        <button
                          onClick={() => handleCopy(s.code, s.num)}
                          className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-mono font-bold text-slate-700 flex items-center gap-1"
                        >
                          {copiedId === s.num ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600" /> Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" /> Copy
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-xs text-slate-600">{s.desc}</p>
                      <pre className="p-3.5 rounded-xl bg-slate-950 text-xs font-mono text-cyan-300 overflow-x-auto">
                        {s.code}
                      </pre>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ===============================================================
                SECTION C: COMPLIANCE & 473-TEST VERIFICATION SUITE
            =============================================================== */}
            {activeSection === "compliance" && (
              <div className="bg-white/95 border-2 border-indigo-100 rounded-3xl p-6 sm:p-9 space-y-8 shadow-xl shadow-indigo-500/5">
                <div>
                  <span className="px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-xs font-mono font-bold text-amber-900">
                    HIPAA &bull; NIST SP 800-63B &bull; SOC2 Type II &bull; ISO 27001 &bull; NIST FIPS 205
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3">
                    Regulatory Compliance &amp; 473-Test Conformance Suite
                  </h1>
                </div>

                <div className="space-y-3">
                  {COMPLIANCE_MATRIX.map((c) => (
                    <div
                      key={c.mandate}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div>
                        <div className="text-sm font-black text-slate-900">
                          {c.mandate}{" "}
                          <span className="text-xs font-mono text-indigo-600 ml-2">
                            ({c.standard})
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1">{c.control}</p>
                      </div>
                      <button
                        onClick={() => handleSelectSection(c.slug)}
                        className="px-3 py-1.5 rounded-xl bg-emerald-100 border border-emerald-300 text-xs font-mono font-bold text-emerald-800"
                      >
                        {c.module} Docs &rarr;
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ===============================================================
                SECTION D: DEEP-DIVE DOCUMENTATION FOR SELECTED MODULE
            =============================================================== */}
            {currentModule && (
              <div className="bg-white/95 border-2 border-indigo-100 rounded-3xl p-6 sm:p-9 space-y-8 shadow-xl shadow-indigo-500/5">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span
                        className="px-3.5 py-1 rounded-full text-xs font-mono font-black text-white"
                        style={{ backgroundColor: currentModule.accentColor }}
                      >
                        {currentModule.namespace}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-xs font-mono font-bold text-amber-900">
                        {currentModule.badge}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-xs font-mono font-bold text-emerald-800">
                        {currentModule.testCount} Passed Tests
                      </span>
                    </div>
                    <h1 className="text-3xl font-black text-slate-900">{currentModule.name}</h1>
                  </div>

                  <Link
                    href={`/modules/${currentModule.slug}`}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-white font-black text-xs font-mono flex items-center gap-1.5 shadow-md transition hover:scale-105"
                  >
                    <span>Open Dedicated 3D Visual Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* 1. Module Motto */}
                <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-50 to-cyan-50 border border-indigo-200 space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-indigo-700 font-black">
                    1. Module Motto &amp; Core Guarantee
                  </div>
                  <p className="text-sm text-slate-900 font-bold">&ldquo;{currentModule.motto}&rdquo;</p>
                </div>

                {/* 2. Why This Module Exists */}
                <div className="space-y-2">
                  <h2 className="text-lg font-black text-slate-900">
                    2. Why <code className="text-indigo-600">{currentModule.namespace}</code> Exists (Problem Solved)
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {currentModule.problemSolved}
                  </p>
                </div>

                {/* 3. Architectural Solution */}
                <div className="space-y-3">
                  <h2 className="text-lg font-black text-slate-900">
                    3. Architectural Solution &amp; Cryptographic Specification
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {currentModule.architecturalSolution}
                  </p>
                  <div className="p-4 rounded-xl bg-slate-900 text-white font-mono text-xs">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-cyan-300 text-[11px] font-bold">
                        Self-Describing Envelope / Artifact Specification:
                      </span>
                      <button
                        onClick={() =>
                          handleCopy(currentModule.envelopeSpec, `spec-${currentModule.slug}`)
                        }
                        className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[10px] font-mono text-slate-300 hover:text-white flex items-center gap-1 transition"
                      >
                        {copiedId === `spec-${currentModule.slug}` ? (
                          <>
                            <Check className="w-2.5 h-2.5 text-emerald-400" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-2.5 h-2.5" /> Copy Spec
                          </>
                        )}
                      </button>
                    </div>
                    <div className="text-emerald-300 break-all">{currentModule.envelopeSpec}</div>
                  </div>
                </div>

                {/* 4. Complete Public API Reference */}
                <div className="space-y-3">
                  <h2 className="text-lg font-black text-slate-900">
                    4. Public API Surface (<code className="text-indigo-600">{currentModule.namespace}</code>)
                  </h2>
                  <div className="space-y-2.5">
                    {currentModule.publicApi.map((api) => (
                      <div
                        key={api.name}
                        className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded-lg bg-indigo-600 text-xs font-mono font-bold text-white">
                            {api.name}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-mono font-bold text-emerald-700 uppercase">
                              {api.type}
                            </span>
                            <button
                              onClick={() =>
                                handleCopy(api.signature, `api-${currentModule.slug}-${api.name}`)
                              }
                              className="px-2 py-0.5 rounded-md bg-white border border-slate-200 hover:border-indigo-400 text-[10px] font-mono font-bold text-slate-700 flex items-center gap-1 shadow-sm transition"
                            >
                              {copiedId === `api-${currentModule.slug}-${api.name}` ? (
                                <>
                                  <Check className="w-2.5 h-2.5 text-emerald-600" /> Copied
                                </>
                              ) : (
                                <>
                                  <Copy className="w-2.5 h-2.5" /> Copy
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                        <pre className="p-2.5 rounded-xl bg-slate-950 text-xs font-mono text-cyan-300 overflow-x-auto">
                          {api.signature}
                        </pre>
                        <p className="text-xs text-slate-600 pt-1">{api.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 5. Step-by-Step Integration Guide */}
                <div className="space-y-4">
                  <h2 className="text-lg font-black text-slate-900">
                    5. Step-by-Step Integration Guide (<code className="text-indigo-600">{currentModule.namespace}</code>)
                  </h2>
                  {currentModule.overviewBullets && currentModule.overviewBullets.length > 0 && (
                    <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-1.5">
                      <div className="text-xs font-mono font-black text-indigo-800 uppercase tracking-wider">
                        Module Overview &amp; Security Guarantees
                      </div>
                      <ul className="space-y-1 text-xs text-slate-700 list-disc pl-5">
                        {currentModule.overviewBullets.map((b, bIdx) => (
                          <li key={bIdx}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {currentModule.integrationSteps.map((step) => {
                    const stepId = `${currentModule.slug}-${step.stepNumber}`;
                    const cleanTitle = step.title.replace(/^Step \d+\s*[—-]\s*/i, "");
                    return (
                      <div
                        key={stepId}
                        className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="text-sm font-black text-slate-900">
                            Step 0{step.stepNumber}: {cleanTitle}
                          </div>
                          <button
                            onClick={() => handleCopy(step.code, stepId)}
                            className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-mono font-bold text-slate-700 flex items-center gap-1 shrink-0"
                          >
                            {copiedId === stepId ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-600" /> Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" /> Copy
                              </>
                            )}
                          </button>
                        </div>
                        <p className="text-xs text-slate-600">{step.description}</p>
                        <pre className="p-3.5 rounded-xl bg-slate-950 text-xs font-mono text-cyan-300 overflow-x-auto">
                          {step.code}
                        </pre>
                      </div>
                    );
                  })}
                </div>

                {/* 6. Production Troubleshooting Checklist */}
                {currentModule.troubleshooting && currentModule.troubleshooting.length > 0 && (
                  <div className="space-y-3">
                    <h2 className="text-lg font-black text-slate-900">
                      6. Production Troubleshooting Checklist
                    </h2>
                    <div className="overflow-x-auto rounded-2xl border border-slate-200">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-100 text-slate-700 font-mono uppercase">
                          <tr>
                            <th className="px-4 py-2.5">Symptom / Error</th>
                            <th className="px-4 py-2.5">Root Cause</th>
                            <th className="px-4 py-2.5">Resolution</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 bg-white">
                          {currentModule.troubleshooting.map((row, tIdx) => (
                            <tr key={tIdx}>
                              <td className="px-4 py-2.5 font-mono font-bold text-rose-700">
                                {row.symptom}
                              </td>
                              <td className="px-4 py-2.5 text-slate-700">{row.cause}</td>
                              <td className="px-4 py-2.5 text-emerald-800 font-medium">
                                {row.resolution}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DocsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-indigo-600 font-mono font-bold">
          Loading OSIVault Documentation Hub...
        </div>
      }
    >
      <DocsContent />
    </Suspense>
  );
}
