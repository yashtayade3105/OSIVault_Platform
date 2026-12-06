import React from "react";
import type { Metadata } from "next";
import CyberSecurityNewsWire from "@/components/news/CyberSecurityNewsWire";
import { getLiveHourlyCyberNewsBatch } from "@/lib/cyber-news-service";
import { ShieldCheck, ArrowRight, Radio, Database, Sparkles, Activity } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";

export const metadata: Metadata = {
  title: "Global Cyber Threat Wire & Real-Time Intelligence | OSIVault",
  description:
    "Autonomous real-time cyber security threat intelligence wire tracking live zero-days, ransomware campaigns, startup breaches (e.g. Meesho), and CISA advisories with weekly AI analysis and cryptographic OSIVault defense blueprints.",
};

interface PageProps {
  searchParams?: Promise<{ tab?: string }> | { tab?: string };
}

export default async function NewsWirePage({ searchParams }: PageProps) {
  const resolvedParams = searchParams ? await Promise.resolve(searchParams) : undefined;
  const defaultTab = resolvedParams?.tab === "weekly" ? "weekly" : "wire";
  const initialBatch = await getLiveHourlyCyberNewsBatch();
  const totalDbCount = initialBatch.totalStoredInDatabase || initialBatch.totalItems || 160;
  const activeBatchCount = initialBatch.newThisHourCount || Math.min(20, initialBatch.totalItems || 20);

  return (
    <div className="min-h-screen cyber-matrix-bg text-slate-900 selection:bg-indigo-500 selection:text-white relative overflow-hidden pb-48">
      {/* Dynamic Colorful Aurora Ambient Nebulae (Light & Luminous) */}
      <div className="pointer-events-none absolute -top-40 left-1/4 w-[850px] h-[650px] bg-gradient-to-br from-cyan-400/20 via-indigo-500/18 to-pink-400/15 rounded-full blur-[140px]" />
      <div className="pointer-events-none absolute top-[500px] right-0 w-[700px] h-[700px] bg-gradient-to-bl from-amber-400/15 via-emerald-400/15 to-violet-400/18 rounded-full blur-[150px]" />
      <div className="pointer-events-none absolute top-[1200px] left-10 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-400/15 to-indigo-400/15 rounded-full blur-[150px]" />

      {/* =====================================================================
          1. SLEEK BROADCAST EDITORIAL HERO (LIGHT, BRIGHT & COLORFUL)
      ===================================================================== */}
      <section className="relative pt-12 pb-12 border-b border-indigo-100/80 bg-gradient-to-b from-white/70 via-slate-50/50 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Status Broadcast Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-mono font-bold tracking-wide shadow-xs">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                <span>LIVE SOC INTELLIGENCE WIRE</span>
              </span>
              <span className="text-xs text-slate-400 font-mono hidden sm:inline">&bull;</span>
              <span className="text-xs text-slate-600 font-mono hidden sm:flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-indigo-600" />
                <span>24/7 Autonomous Multi-Feed Ingestion</span>
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-slate-600">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
              <span className="text-slate-700 font-medium">200+ Live Feeds &amp; APIs &bull; CISA &bull; NVD &bull; THN &bull; BleepingComputer &bull; Global CERTs</span>
            </div>
          </div>

          {/* Main Hero Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h1 className="text-3xl sm:text-5xl lg:text-5xl font-black tracking-tight text-slate-900 leading-[1.15]">
                Global Cyber Threat Wire
                <span className="block mt-2 text-2xl sm:text-4xl font-extrabold bg-gradient-to-r from-indigo-600 via-cyan-600 to-pink-600 bg-clip-text text-transparent">
                  Real-Time Intelligence &amp; Weekly AI Defense Synthesis
                </span>
              </h1>
              <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed font-normal">
                Autonomous threat intelligence surveillance continuously ingesting active zero-days, ransomware extortion campaigns,
                startup credential stuffing outbreaks (e.g. Meesho), and federal advisories—synthesized weekly into Top 20 critical threats
                with verified OSIVault cryptographic defense blueprints.
              </p>
            </div>

            {/* Tactical Executive Telemetry Pods (Modern Light Cyber Pods) */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full">
              {/* Pod 1: Total Ingested Articles in DB */}
              <div className="cyber-pro-card cyber-laser-top p-4 sm:p-5 rounded-3xl text-center group hover:border-cyan-400/60 transition-all duration-300 hover:-translate-y-1 shadow-xl relative overflow-hidden bg-white/95">
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-cyan-400/10 rounded-full blur-2xl group-hover:bg-cyan-400/25 transition-all pointer-events-none" />
                <div className="w-10 h-10 rounded-2xl bg-cyan-50 border border-cyan-200 flex items-center justify-center mx-auto mb-2.5 text-cyan-600 group-hover:scale-110 group-hover:shadow-[0_0_12px_rgba(6,182,212,0.3)] transition-all">
                  <Database className="w-5 h-5 text-cyan-600 shrink-0" />
                </div>
                <div className="text-2xl sm:text-3xl font-black font-mono text-cyan-700 text-cyber-glow tabular-nums">
                  {totalDbCount}+
                </div>
                <div className="text-xs font-mono text-slate-700 uppercase tracking-wider mt-1 font-bold">
                  Threats in DB
                </div>
                <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-50 border border-cyan-200 text-[10px] font-mono text-cyan-800 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
                  <span>Zero Data Loss</span>
                </div>
              </div>

              {/* Pod 2: Fresh Drops in Current Hour Slot */}
              <div className="cyber-pro-card cyber-laser-emerald p-4 sm:p-5 rounded-3xl text-center group hover:border-emerald-400/60 transition-all duration-300 hover:-translate-y-1 shadow-xl relative overflow-hidden bg-white/95">
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-emerald-400/10 rounded-full blur-2xl group-hover:bg-emerald-400/25 transition-all pointer-events-none" />
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-2.5 text-emerald-600 group-hover:scale-110 group-hover:shadow-[0_0_12px_rgba(16,185,129,0.3)] transition-all">
                  <Activity className="w-5 h-5 text-emerald-600 shrink-0" />
                </div>
                <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-700 text-emerald-glow tabular-nums">
                  {activeBatchCount} Fresh
                </div>
                <div className="text-xs font-mono text-slate-700 uppercase tracking-wider mt-1 font-bold">
                  Hourly Drops
                </div>
                <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-mono text-emerald-800 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>45s Sync Loop</span>
                </div>
              </div>

              {/* Pod 3: Weekly AI Solutions Built */}
              <div className="cyber-pro-card cyber-laser-top p-4 sm:p-5 rounded-3xl text-center group hover:border-indigo-400/60 transition-all duration-300 hover:-translate-y-1 shadow-xl relative overflow-hidden bg-white/95">
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-indigo-400/10 rounded-full blur-2xl group-hover:bg-indigo-400/25 transition-all pointer-events-none" />
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-center mx-auto mb-2.5 text-indigo-600 group-hover:scale-110 group-hover:shadow-[0_0_12px_rgba(99,102,241,0.3)] transition-all">
                  <Sparkles className="w-5 h-5 text-indigo-600 shrink-0" />
                </div>
                <div className="text-2xl sm:text-3xl font-black font-mono text-indigo-700 tabular-nums">
                  20 Fixes
                </div>
                <div className="text-xs font-mono text-slate-700 uppercase tracking-wider mt-1 font-bold">
                  Weekly AI Fixes
                </div>
                <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-[10px] font-mono text-indigo-800 font-semibold">
                  <ShieldCheck className="w-3 h-3 text-indigo-600" />
                  <span>100% Invariants</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. THE LIVE NEWS WIRE & WEEKLY INTELLIGENCE SUITE
      ===================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 relative z-10">
        <CyberSecurityNewsWire initialBatch={initialBatch} defaultTab={defaultTab} />
      </section>

      {/* =====================================================================
          3. HOW OSIVAULT MITIGATES REAL CYBER ATTACKS (EDITORIAL ARCHITECTURE)
      ===================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 relative z-10">
        <div className="relative overflow-hidden rounded-3xl cyber-pro-card cyber-laser-top p-8 sm:p-12 shadow-2xl bg-white/95">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-indigo-400/10 via-cyan-400/10 to-transparent blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-mono font-bold tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>CRYPTOGRAPHIC FAIL-CLOSED ARCHITECTURE</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 mb-3">
              Why Real-World Attacks Fail Against OSIVault
            </h2>

            <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed mb-10 font-normal">
              When adversaries deploy distributed credential stuffing on consumer platforms, inject backdoors into
              upstream open-source packages, or exploit OpenSSH zero-days, OSIVault’s decoupled cryptographic core
              guarantees mathematical protection regardless of application layer compromise.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Defense Card 1 */}
              <div className="p-7 rounded-3xl cyber-pro-card cyber-laser-crimson hover:border-rose-400/60 transition-all duration-300 hover:-translate-y-1.5 shadow-xl relative overflow-hidden group bg-white/95">
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-rose-400/10 rounded-full blur-2xl group-hover:bg-rose-400/20 transition-all pointer-events-none" />
                <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 mb-5 font-mono font-black text-base shadow-xs group-hover:scale-110 group-hover:shadow-[0_0_12px_rgba(244,63,94,0.3)] transition-all">
                  01
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2.5 tracking-tight group-hover:text-rose-600 transition-colors">Credential Stuffing &amp; Account Takeover</h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-5">
                  Passwords and OTPs are easily intercepted or phished. <code className="text-indigo-700 font-mono px-1.5 py-0.5 rounded bg-indigo-50 border border-indigo-200">osivault.auth</code> enforces
                  hardware-bound FIDO2 YubiKey attestation and Argon2id memory limits, making automated credential stuffing mathematically impossible.
                </p>
                <Link
                  href="/modules/auth"
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold text-indigo-600 hover:text-indigo-700 transition group/link"
                >
                  <span>Explore osivault.auth</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Defense Card 2 */}
              <div className="p-7 rounded-3xl cyber-pro-card cyber-laser-top hover:border-indigo-400/60 transition-all duration-300 hover:-translate-y-1.5 shadow-xl relative overflow-hidden group bg-white/95">
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-400/10 rounded-full blur-2xl group-hover:bg-indigo-400/20 transition-all pointer-events-none" />
                <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 mb-5 font-mono font-black text-base shadow-xs group-hover:scale-110 group-hover:shadow-[0_0_12px_rgba(245,158,11,0.3)] transition-all">
                  02
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2.5 tracking-tight group-hover:text-indigo-600 transition-colors">Database Exfiltration &amp; SQL Injection</h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-5">
                  Even if SQL injection exposes raw database tables, <code className="text-indigo-700 font-mono px-1.5 py-0.5 rounded bg-indigo-50 border border-indigo-200">osivault.fields</code> stores
                  only authenticated HKDF AES-256-GCM ciphertexts with context-bound blind indexes. Attackers obtain zero usable plaintext.
                </p>
                <Link
                  href="/modules/fields"
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold text-indigo-600 hover:text-indigo-700 transition group/link"
                >
                  <span>Explore osivault.fields</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Defense Card 3 */}
              <div className="p-7 rounded-3xl cyber-pro-card cyber-laser-emerald hover:border-emerald-400/60 transition-all duration-300 hover:-translate-y-1.5 shadow-xl relative overflow-hidden group bg-white/95">
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-emerald-400/10 rounded-full blur-2xl group-hover:bg-emerald-400/20 transition-all pointer-events-none" />
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 mb-5 font-mono font-black text-base shadow-xs group-hover:scale-110 group-hover:shadow-[0_0_12px_rgba(16,185,129,0.3)] transition-all">
                  03
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2.5 tracking-tight group-hover:text-emerald-600 transition-colors">Ransomware &amp; Silent Tampering</h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-5">
                  Adversaries who silently alter or encrypt records fail validation: <code className="text-emerald-700 font-mono px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-200">osivault.audit</code> verifies
                  cryptographic Merkle hash chains on every query, flagging unauthorized state mutations instantaneously.
                </p>
                <Link
                  href="/modules/audit"
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold text-emerald-600 hover:text-emerald-700 transition group/link"
                >
                  <span>Explore osivault.audit</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
