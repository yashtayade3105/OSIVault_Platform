"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, BookOpen, Volume2, Cpu, ShieldCheck, Sparkles } from "lucide-react";
import { OSIVAULT_MODULES } from "@/data/osivault-data";
import { useAvatar } from "@/context/AvatarContext";

const ModuleScene3D = dynamic(() => import("@/components/three/ModuleScene3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[360px] rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center font-mono text-xs text-cyan-400 animate-pulse">
      Loading 3D Module Core...
    </div>
  ),
});

export default function ModulesHubPage() {
  const { triggerModuleLecture } = useAvatar();

  return (
    <div className="relative cyber-grid-bg py-14 overflow-hidden">
      {/* Vibrant Multi-Color Aurora Orbs */}
      <div className="pointer-events-none absolute -top-20 left-1/4 w-[600px] h-[450px] bg-gradient-to-r from-cyan-400/20 via-indigo-500/20 to-pink-500/20 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-100 border border-indigo-300 text-xs font-mono font-black text-indigo-800">
            <Cpu className="w-3.5 h-3.5 text-indigo-600" /> {OSIVAULT_MODULES.length} STANDALONE CRYPTOGRAPHIC MODULES (3D SUITE)
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            OSIVault{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-cyan-500 to-pink-500 bg-clip-text text-transparent">
              3D Module Directory
            </span>
          </h1>
          <p className="text-base text-slate-600 leading-relaxed font-medium">
            Every OSIVault module is strictly decoupled, fail-closed, and verified by our 473-test
            conformance suite (472 Passed, 1 PG-only Skipped). Explore each module&apos;s interactive 3D WebGL visual page or click{" "}
            <strong className="text-indigo-700">&ldquo;Ask ARIA 3D AI Architect&rdquo;</strong> to have
            ARIA explain the architecture and integration aloud in clear English.
          </p>
        </div>

        {/* 8 Modules Full-Width Showcase Cards with Live 3D Previews */}
        <div className="space-y-12">
          {OSIVAULT_MODULES.map((mod, idx) => (
            <div
              key={mod.slug}
              className="bg-white/95 backdrop-blur-xl border border-slate-200/90 hover:border-indigo-400 rounded-3xl p-6 sm:p-8 shadow-xl shadow-indigo-500/5 transition-all duration-300 card-elevate rainbow-hover-ring"
              style={{
                background: `radial-gradient(circle at 90% 10%, ${mod.accentColor}0d 0%, transparent 65%), #ffffff`,
              }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* 3D Animation Column (Alternates Left/Right for visual rhythm) */}
                <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                  <ModuleScene3D
                    slug={mod.slug}
                    accentColor={mod.accentColor}
                    namespace={mod.namespace}
                    complianceCode={mod.complianceCode}
                  />
                </div>

                {/* Module Details Column */}
                <div className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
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
                    <span className="px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-xs font-mono font-bold text-emerald-800 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> {mod.testCount} Tests Passed
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900">{mod.name}</h2>

                  <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-50/80 to-cyan-50/70 border border-indigo-200/70 space-y-1.5">
                    <div className="text-xs font-mono text-indigo-700 font-black flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-pink-500" /> Core Architectural Motto:
                    </div>
                    <p className="text-xs text-slate-900 font-bold">{mod.motto}</p>
                    <p className="text-[11px] text-indigo-800 font-mono pt-1">
                      Envelope Spec: {mod.envelopeSpec}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                    {mod.architecturalSolution}
                  </p>

                  {/* 4 Key Features Mini Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                    {mod.keyFeatures.map((kf) => (
                      <div
                        key={kf.title}
                        className="p-2.5 rounded-xl bg-slate-50 border border-slate-200"
                      >
                        <div
                          className="text-xs font-mono font-black"
                          style={{ color: mod.accentColor }}
                        >
                          {kf.metric}
                        </div>
                        <div className="text-[11px] text-slate-700 font-bold mt-0.5 line-clamp-1">
                          {kf.title}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-3">
                    <Link
                      href={`/modules/${mod.slug}`}
                      className="px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-cyan-500 to-emerald-500 hover:scale-[1.02] text-white font-black text-xs flex items-center gap-2 shadow-lg shadow-indigo-500/20 transition"
                    >
                      <span>Open Dedicated 3D Module Page</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <button
                      onClick={() => triggerModuleLecture(mod.slug)}
                      className="px-4 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold text-xs font-mono flex items-center gap-1.5 shadow-md transition hover:scale-[1.02]"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Ask ARIA 3D AI Architect</span>
                    </button>

                    <Link
                      href={`/docs?module=${mod.slug}`}
                      className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-indigo-50 border border-slate-200 text-slate-800 font-bold text-xs font-mono flex items-center gap-1.5 transition"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Read Docs</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
