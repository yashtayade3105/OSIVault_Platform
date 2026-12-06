"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Volume2,
  Code2,
  Copy,
  Check,
  Sparkles,
  Cpu,
  Play,
} from "lucide-react";
import { OSIVAULT_MODULES } from "@/data/osivault-data";
import { useAvatar } from "@/context/AvatarContext";

const ModuleScene3D = dynamic(() => import("@/components/three/ModuleScene3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[420px] rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center font-mono text-xs text-cyan-400 animate-pulse">
      Loading 3D Cryptographic Viewport...
    </div>
  ),
});

const ModuleInteractiveLab = dynamic(
  () => import("@/components/simulators/ModuleInteractiveLab"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-80 rounded-3xl bg-white border border-slate-200 flex items-center justify-center font-mono text-xs text-indigo-700 animate-pulse shadow-sm">
        Initializing Interactive Module Sandbox...
      </div>
    ),
  }
);

export default function ModuleDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const { triggerModuleLecture, triggerAvatarQuestion, setIsOpen } = useAvatar();
  const [copiedStep, setCopiedStep] = useState<number | null>(null);

  const modIndex = OSIVAULT_MODULES.findIndex((m) => m.slug === params.slug);
  if (modIndex === -1) {
    notFound();
  }

  const mod = OSIVAULT_MODULES[modIndex];
  const prevMod =
    OSIVAULT_MODULES[(modIndex - 1 + OSIVAULT_MODULES.length) % OSIVAULT_MODULES.length];
  const nextMod = OSIVAULT_MODULES[(modIndex + 1) % OSIVAULT_MODULES.length];

  const copyCode = (code: string, stepNum: number) => {
    navigator.clipboard.writeText(code);
    setCopiedStep(stepNum);
    setTimeout(() => setCopiedStep(null), 2000);
  };

  return (
    <div className="relative cyber-grid-bg py-8 sm:py-12 overflow-hidden">
      {/* Module-Aligned Colorful Ambient Aura */}
      <div
        className="pointer-events-none absolute -top-20 left-1/4 w-[620px] h-[440px] rounded-full blur-[130px] opacity-25"
        style={{ backgroundColor: mod.accentColor }}
      />
      <div className="pointer-events-none absolute top-40 right-10 w-[500px] h-[420px] bg-gradient-to-bl from-pink-400/20 via-indigo-400/20 to-amber-300/20 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* =================================================================
            0. QUICK 7-MODULE SWITCHER BAR & BILINGUAL / AI TEACHER HEADER
        ================================================================= */}
        <div className="bg-white border border-slate-200/90 rounded-3xl p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Link
                href="/modules"
                className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-mono font-bold text-slate-800 flex items-center gap-1.5 transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> All {OSIVAULT_MODULES.length} Modules
              </Link>
              <span className="text-xs font-mono text-slate-300">/</span>
              <span
                className="px-3 py-1 rounded-xl text-xs font-mono font-bold text-white shadow-sm"
                style={{ backgroundColor: mod.accentColor }}
              >
                0{mod.id} &bull; {mod.namespace}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => triggerModuleLecture(mod.slug)}
                className="px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-900 text-white font-bold text-xs font-mono flex items-center gap-2 shadow-sm transition active:scale-95"
              >
                <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>Ask ARIA 3D to Explain {mod.namespace}</span>
              </button>
            </div>
          </div>

          {/* 1-Click Jump Bar Across All 7 Dedicated 3D Module Pages */}
          <div className="pt-3 border-t border-slate-100 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold shrink-0 mr-1">
              Switch Module:
            </span>
            {OSIVAULT_MODULES.map((m) => {
              const isCurrent = m.slug === mod.slug;
              return (
                <Link
                  key={m.slug}
                  href={`/modules/${m.slug}`}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition flex items-center gap-2 shrink-0 ${
                    isCurrent
                      ? "bg-slate-950 text-white shadow-sm"
                      : "bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200/80"
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: m.accentColor }}
                  />
                  <span>{m.namespace}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* =================================================================
            1. HERO 3D ANIMATED SHOWCASE & MODULE MOTTO
        ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="px-3.5 py-1 rounded-full text-xs font-mono font-black text-white shadow-sm"
                style={{ backgroundColor: mod.accentColor }}
              >
                MODULE #{mod.id} &bull; {mod.namespace}
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-xs font-mono font-bold text-amber-900">
                {mod.badge}
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-xs font-mono font-bold text-emerald-800">
                {mod.testCount} Passed Tests ({mod.testFile})
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight">
              {mod.name}
            </h1>

            {/* Colorful Motto Card */}
            <div className="p-5 rounded-3xl bg-white border-2 border-indigo-100 space-y-2.5 shadow-xl shadow-indigo-500/5">
              <div className="text-xs font-mono uppercase tracking-wider text-indigo-600 font-black flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-pink-500" /> Module Main Motto &amp; Core Guarantee
              </div>
              <p className="text-sm text-slate-900 font-bold leading-relaxed">
                &ldquo;{mod.motto}&rdquo;
              </p>
            </div>

            {/* Self-Describing Envelope Spec */}
            <div className="p-4 rounded-2xl bg-slate-900 text-white border border-slate-800 shadow-lg">
              <div className="text-[11px] font-mono text-cyan-300 font-bold mb-1">
                Self-Describing Cryptographic Artifact / Envelope Format:
              </div>
              <code className="text-xs font-mono text-emerald-300 break-all">
                {mod.envelopeSpec}
              </code>
            </div>
          </div>

          {/* Right 7 Cols: Interactive 3D WebGL Module Scene */}
          <div className="lg:col-span-7">
            <ModuleScene3D
              slug={mod.slug}
              accentColor={mod.accentColor}
              namespace={mod.namespace}
              complianceCode={mod.complianceCode}
            />
          </div>
        </div>

        {/* =================================================================
            2. 3-CHAPTER SPOKEN AUDIO LECTURE BAR WITH ARIA (3D AI ARCHITECT)
        ================================================================= */}
        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-400 shadow-md shrink-0">
                  <Sparkles className="w-6 h-6 text-cyan-300 animate-pulse" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-indigo-600 font-bold">
                    3D AI ARCHITECT &bull; 72 BLENDSHAPES &bull; REAL-TIME LIP-SYNC
                  </div>
                  <h3 className="text-xl font-bold text-slate-950">
                    Listen to ARIA Walk Through <code className="text-indigo-600 font-semibold">{mod.namespace}</code>
                  </h3>
                </div>
              </div>

              <button
                onClick={() => triggerModuleLecture(mod.slug)}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-pink-500 text-white text-xs font-mono font-black flex items-center gap-2 shadow-md hover:scale-105 transition"
              >
                <Play className="w-3.5 h-3.5 fill-current" /> Play Full Module Lecture
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {mod.avatarChapters.map((ch, idx) => (
                <button
                  key={ch.id}
                  onClick={() => {
                    setIsOpen(true);
                    triggerAvatarQuestion(
                      `Explain Chapter ${idx + 1} (${ch.title}) of ${mod.namespace}`,
                      mod.slug
                    );
                  }}
                  className="p-4 rounded-2xl bg-gradient-to-br from-slate-50 to-indigo-50/50 hover:from-indigo-50 hover:to-pink-50/50 border-2 border-slate-200 hover:border-indigo-400 text-left transition group"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-mono font-bold">
                      CHAPTER 0{idx + 1}
                    </span>
                    <span className="text-xs font-mono font-bold text-indigo-600 group-hover:translate-x-0.5 transition flex items-center gap-1">
                      <Volume2 className="w-3.5 h-3.5" /> Listen
                    </span>
                  </div>
                  <div className="text-sm font-black text-slate-900 mb-1">{ch.title}</div>
                  <p className="text-xs text-slate-600 line-clamp-2">{ch.speechEnglish}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* =================================================================
            3. WHY THIS MODULE EXISTS (PROBLEM SOLVED) & ARCHITECTURAL SOLUTION
        ================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-rose-50/90 via-white to-orange-50/60 border-2 border-rose-200 rounded-3xl p-6 sm:p-7 space-y-3 shadow-lg">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-mono uppercase tracking-wider font-black">
              Why {mod.namespace} Exists (Problem Solved)
            </div>
            <p className="text-sm text-slate-800 font-medium leading-relaxed">
              {mod.problemSolved}
            </p>
          </div>

          <div className="bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/60 border-2 border-emerald-200 rounded-3xl p-6 sm:p-7 space-y-3 shadow-lg">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-mono uppercase tracking-wider font-black">
              OSIVault Architectural Solution
            </div>
            <p className="text-sm text-slate-800 font-medium leading-relaxed">
              {mod.architecturalSolution}
            </p>
          </div>
        </div>

        {/* =================================================================
            4. STEP-BY-STEP ARCHITECTURAL EXECUTION PIPELINE & 4 KEY FEATURES
        ================================================================= */}
        <div className="bg-white/95 border-2 border-indigo-100 rounded-3xl p-6 sm:p-8 space-y-8 shadow-xl shadow-indigo-500/5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-indigo-600 font-black mb-1">
              <Cpu className="w-4 h-4" /> Cryptographic Execution Pipeline
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              How <code className="text-indigo-600">{mod.namespace}</code> Executes Under the Hood
            </h2>
          </div>

          {/* 6-Step Pipeline Flow */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            {mod.architectureFlow.map((step, i) => (
              <div
                key={step}
                className="relative bg-gradient-to-br from-slate-50 to-indigo-50/40 border-2 border-slate-200/90 hover:border-indigo-400 rounded-2xl p-4 flex flex-col justify-between transition"
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="px-2.5 py-0.5 rounded-lg text-white font-mono text-xs font-black shadow-sm"
                    style={{ backgroundColor: mod.accentColor }}
                  >
                    0{i + 1}
                  </span>
                  {i < mod.architectureFlow.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-indigo-400 hidden lg:block" />
                  )}
                </div>
                <p className="text-xs text-slate-800 font-bold leading-snug">{step}</p>
              </div>
            ))}
          </div>

          {/* 4 Key Features Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {mod.keyFeatures.map((kf) => (
              <div
                key={kf.title}
                className="bg-white border-2 border-slate-200/90 hover:border-indigo-400 rounded-2xl p-5 space-y-2 shadow-md transition"
              >
                <span
                  className="inline-block px-3 py-0.5 rounded-full text-xs font-mono font-black text-white"
                  style={{ backgroundColor: mod.accentColor }}
                >
                  {kf.metric}
                </span>
                <h3 className="text-base font-black text-slate-900">{kf.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{kf.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* =================================================================
            5. LIVE INTERACTIVE CRYPTOGRAPHIC SANDBOX
        ================================================================= */}
        <ModuleInteractiveLab slug={mod.slug} />

        {/* =================================================================
            6. COMPLETE PUBLIC API REFERENCE
        ================================================================= */}
        <div className="bg-white border-2 border-indigo-100 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl shadow-indigo-500/5">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-600 font-black">
              <Code2 className="w-4 h-4" /> Complete Public API Surface
            </div>
            <h3 className="text-2xl font-black text-slate-900 mt-1">
              Exported Classes, Methods &amp; Signatures (<code className="text-indigo-600">{mod.namespace}</code>)
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mod.publicApi.map((api) => (
              <div
                key={api.name}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg bg-indigo-600 font-mono text-xs font-bold text-white">
                      {api.name}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 border border-emerald-300 text-[10px] font-mono text-emerald-800 font-bold uppercase">
                      {api.type}
                    </span>
                  </div>
                  <pre className="p-2.5 rounded-xl bg-slate-900 text-xs font-mono text-cyan-300 overflow-x-auto">
                    {api.signature}
                  </pre>
                </div>
                <p className="text-xs text-slate-600 pt-1">{api.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* =================================================================
            7. STEP-BY-STEP PRODUCTION INTEGRATION GUIDE (COPYABLE CODE)
        ================================================================= */}
        <div className="bg-white border-2 border-indigo-100 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl shadow-indigo-500/5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-emerald-600 font-black mb-1">
                Production Integration Playbook
              </div>
              <h2 className="text-2xl font-black text-slate-900">
                Integrate <code className="text-indigo-600">{mod.namespace}</code> in {mod.integrationSteps.length} Steps
              </h2>
            </div>

            <button
              onClick={() =>
                triggerAvatarQuestion(
                  `Explain the step-by-step Django integration process for ${mod.namespace}`,
                  mod.slug
                )
              }
              className="px-4 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-xs font-mono font-bold text-indigo-700 flex items-center gap-2 transition"
            >
              <Sparkles className="w-4 h-4 text-pink-500" />
              <span>Ask ARIA to Walk Through Integration</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {mod.integrationSteps.map((st) => (
              <div
                key={st.stepNumber}
                className="bg-white border border-slate-200/90 rounded-2xl p-5 flex flex-col justify-between space-y-4 shadow-lg shadow-indigo-500/5 card-elevate rainbow-hover-ring"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span
                      className="px-2.5 py-1 rounded-lg text-white font-mono text-xs font-black shadow-sm"
                      style={{ backgroundColor: mod.accentColor }}
                    >
                      STEP 0{st.stepNumber}
                    </span>
                    <button
                      onClick={() => copyCode(st.code, st.stepNumber)}
                      className="px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-indigo-50 border border-slate-200 text-[11px] font-mono font-bold text-slate-700 flex items-center gap-1 transition active:scale-95 shadow-sm"
                    >
                      {copiedStep === st.stepNumber ? (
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

                  <h3 className="text-sm font-black text-slate-900">
                    {st.title.replace(/^Step \d+\s*[—-]\s*/i, "")}
                  </h3>
                  <p className="text-xs text-slate-600 font-normal leading-relaxed">{st.description}</p>
                </div>

                <div className="rounded-xl bg-slate-950 border border-slate-800 overflow-hidden shadow-inner">
                  <div className="px-3 py-1.5 bg-slate-900/90 border-b border-slate-800 flex items-center gap-1.5 text-[10px] font-mono text-slate-400">
                    <span className="w-2 h-2 rounded-full bg-rose-500/80" />
                    <span className="w-2 h-2 rounded-full bg-amber-500/80" />
                    <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
                    <span className="ml-1 text-slate-400">{st.language || "python"}</span>
                  </div>
                  <pre className="p-3 text-[11px] font-mono text-emerald-300 overflow-x-auto leading-relaxed">
                    <code>{st.code}</code>
                  </pre>
                </div>
              </div>
            ))}
          </div>

          {mod.troubleshooting && mod.troubleshooting.length > 0 && (
            <div className="pt-4 border-t border-slate-200 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-amber-700 font-black">
                Production Troubleshooting Checklist
              </div>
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
                    {mod.troubleshooting.map((row, tIdx) => (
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

        {/* =================================================================
            8. PREVIOUS / NEXT 3D MODULE NAVIGATION FOOTER
        ================================================================= */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          <Link
            href={`/modules/${prevMod.slug}`}
            className="w-full sm:w-auto px-5 py-4 rounded-2xl bg-white hover:bg-indigo-50 border-2 border-slate-200 hover:border-indigo-300 flex items-center gap-3 shadow-md transition"
          >
            <ArrowLeft className="w-4 h-4 text-indigo-600" />
            <div>
              <div className="text-[10px] font-mono text-slate-500 uppercase font-bold">
                Previous 3D Module
              </div>
              <div className="text-sm font-mono font-black text-slate-900">
                {prevMod.namespace} &mdash; {prevMod.shortTitle}
              </div>
            </div>
          </Link>

          <Link
            href={`/modules/${nextMod.slug}`}
            className="w-full sm:w-auto px-5 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-white flex items-center justify-end gap-3 shadow-lg transition hover:scale-[1.02]"
          >
            <div className="text-right">
              <div className="text-[10px] font-mono text-cyan-200 uppercase font-bold">
                Next 3D Module
              </div>
              <div className="text-sm font-mono font-black text-white">
                {nextMod.namespace} &mdash; {nextMod.shortTitle}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-white" />
          </Link>
        </div>
      </div>
    </div>
  );
}
