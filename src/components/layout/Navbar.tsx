"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import {
  Shield,
  BookOpen,
  Cpu,
  Github,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  ArrowUpRight,
  Radio,
  Search,
} from "lucide-react";
import { OSIVAULT_MODULES, OSIVAULT_META } from "@/data/osivault-data";
import { useAvatar } from "@/context/AvatarContext";

const CommandPalette = dynamic(() => import("./CommandPalette"), {
  ssr: false,
});

export default function Navbar() {
  const pathname = usePathname();
  const [isWeeklyTabActive, setIsWeeklyTabActive] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const checkTab = () => {
        setIsWeeklyTabActive(
          window.location.pathname === "/news" && window.location.search.includes("tab=weekly")
        );
      };
      checkTab();
      window.addEventListener("popstate", checkTab);
      return () => window.removeEventListener("popstate", checkTab);
    }
  }, [pathname]);

  const { setIsOpen, triggerAvatarQuestion } = useAvatar();
  const [modulesDropdown, setModulesDropdown] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl border-b bg-white/95 border-slate-200/80 shadow-sm text-slate-800">
      {/* Top Colorful Rainbow Accent Ribbon */}
      <div className="h-1 w-full bg-gradient-to-r from-indigo-600 via-cyan-500 via-emerald-400 via-amber-500 to-pink-500" />

      <div className="max-w-[1400px] mx-auto px-3 sm:px-5 lg:px-6 h-16 flex items-center justify-between gap-2">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-indigo-600 via-cyan-500 to-pink-500 p-[2px] shadow-md shadow-indigo-500/20 group-hover:scale-105 transition">
            <div className="w-full h-full rounded-[14px] flex items-center justify-center bg-white">
              <Shield className="w-4 h-4 text-indigo-600" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-base xl:text-lg font-black tracking-tight text-slate-900">
                OSI<span className="bg-gradient-to-r from-indigo-600 via-cyan-500 to-pink-500 bg-clip-text text-transparent">Vault</span>
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold rounded-full flex items-center gap-1 shadow-sm bg-indigo-50 text-indigo-700 border border-indigo-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                v{OSIVAULT_META.version}
              </span>
            </div>
            <div className="text-[10px] font-mono font-semibold -mt-0.5 text-slate-500 hidden 2xl:block">
              One Smarter Inc. &bull; Security Suite
            </div>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0">
          <Link
            href="/"
            className={`px-2 xl:px-2.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              pathname === "/"
                ? "bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
            }`}
          >
            Home
          </Link>

          {/* 8 Modules Mega Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setModulesDropdown(true)}
            onMouseLeave={() => setModulesDropdown(false)}
          >
            <button
              className={`px-2 xl:px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition whitespace-nowrap ${
                pathname.startsWith("/modules")
                  ? "bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
              }`}
            >
              <Cpu className="w-3.5 h-3.5 text-indigo-600" />
              <span>8 Modules</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {modulesDropdown && (
              <div className="absolute left-0 mt-2 w-[580px] bg-white/95 backdrop-blur-2xl border border-slate-200/90 rounded-3xl shadow-2xl p-4 z-50 animate-fadeIn">
                <div className="px-2.5 py-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between border-b border-slate-100 pb-2.5 mb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                    <span className="font-bold text-slate-700">8 Core Cryptographic Namespaces</span>
                  </div>
                  <Link href="/modules" className="text-indigo-600 hover:text-indigo-800 font-extrabold flex items-center gap-1">
                    <span>Explore All 8 &rarr;</span>
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {OSIVAULT_MODULES.map((mod) => (
                    <Link
                      key={mod.slug}
                      href={`/modules/${mod.slug}`}
                      onClick={() => setModulesDropdown(false)}
                      className="p-2.5 rounded-2xl hover:bg-slate-50/90 border border-transparent hover:border-slate-200 transition flex items-center justify-between gap-2.5 group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="w-8 h-8 rounded-xl flex items-center justify-center text-white font-mono text-xs font-black shadow-sm shrink-0"
                          style={{ backgroundColor: mod.accentColor }}
                        >
                          0{mod.id}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-mono font-black text-slate-900 group-hover:text-indigo-600 truncate">
                              {mod.namespace}
                            </span>
                            <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 shrink-0">
                              {mod.testCount}T
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 truncate mt-0.5">
                            {mod.shortTitle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 transition shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/modules"
            className={`px-2 xl:px-2.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              pathname === "/modules"
                ? "bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
            }`}
          >
            Modules Hub
          </Link>

          <Link
            href="/news"
            onClick={() => setIsWeeklyTabActive(false)}
            className={`px-2 xl:px-2.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 whitespace-nowrap ${
              pathname === "/news" && !isWeeklyTabActive
                ? "bg-rose-50 text-rose-700 border border-rose-300 shadow-sm"
                : "text-slate-700 hover:text-rose-700 hover:bg-rose-50/70"
            }`}
          >
            <Radio className="w-3.5 h-3.5 text-rose-600 animate-pulse" />
            <span>Cyber Wire</span>
            <span className="px-1.5 py-0.2 text-[9px] font-mono font-bold bg-rose-600 text-white rounded-full">
              LIVE
            </span>
          </Link>

          <Link
            href="/news?tab=weekly"
            onClick={() => setIsWeeklyTabActive(true)}
            className={`px-2 xl:px-2.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 whitespace-nowrap ${
              isWeeklyTabActive
                ? "bg-gradient-to-r from-rose-600 to-indigo-600 text-white border border-rose-600 shadow-md"
                : "text-slate-700 hover:text-indigo-800 hover:bg-indigo-50/80"
            }`}
            title="Weekly AI Threat Intelligence Analysis & OSIVault Cryptographic Solutions"
          >
            <Sparkles
              className={`w-3.5 h-3.5 animate-pulse ${
                isWeeklyTabActive ? "text-amber-300" : "text-amber-600"
              }`}
            />
            <span>Weekly AI</span>
            <span className="px-1.5 py-0.2 text-[9px] font-mono font-black bg-gradient-to-r from-amber-500 to-rose-500 text-white rounded-full shadow-xs hidden xl:inline">
              Top 20
            </span>
          </Link>

          <Link
            href="/#enterprise-soc"
            className="px-2 xl:px-2.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 text-slate-600 hover:text-cyan-700 hover:bg-cyan-50/70 whitespace-nowrap hidden xl:flex"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            <span>SOC Radar</span>
          </Link>

          <Link
            href="/docs"
            className={`px-2 xl:px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition whitespace-nowrap ${
              pathname.startsWith("/docs")
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-sm"
                : "text-slate-600 hover:text-emerald-700 hover:bg-slate-100/70"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
            <span>Docs &amp; Charter</span>
          </Link>
        </nav>

        {/* Right Action Buttons */}
        <div className="hidden lg:flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-mono transition shadow-xs group bg-slate-100 hover:bg-slate-200/80 border-slate-200/80 text-slate-600"
            title="Search modules, charter invariants & commands (Ctrl+K / Cmd+K)"
            aria-label="Quick Search"
          >
            <Search className="w-3.5 h-3.5 text-slate-500 group-hover:text-indigo-600 transition" />
            <span className="hidden 2xl:inline text-slate-700">Search</span>
            <kbd className="px-1.5 py-0.5 rounded text-[10px] font-mono shadow-2xs bg-white border border-slate-300 text-slate-600">
              ⌘K
            </kbd>
          </button>

          <a
            href={OSIVAULT_META.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="px-2.5 py-1.5 rounded-xl border text-xs font-mono font-bold shadow-sm flex items-center gap-1.5 transition rainbow-hover-ring bg-white hover:bg-slate-50 border-slate-200 text-slate-800"
            aria-label="GitHub Repository"
          >
            <Github className="w-3.5 h-3.5 text-slate-800" />
            <span className="hidden 2xl:inline">GitHub</span>
          </a>

          <button
            onClick={() => {
              setIsOpen(true);
              triggerAvatarQuestion("What is OSIVault and how do its 8 cryptographic security modules work together?");
            }}
            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow-sm transition active:scale-95 whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-200" />
            <span>Talk to ARIA</span>
          </button>
        </div>

        {/* Mobile & Tablet Action Buttons */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="p-2 rounded-xl border text-xs font-mono transition bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200"
            title="Search (Ctrl+K)"
            aria-label="Open quick search"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="p-2 rounded-xl border transition bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100"
            aria-label="Toggle navigation menu"
          >
            {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Responsive Drawer */}
      {mobileMenu && (
        <div className="lg:hidden border-b px-4 py-4 space-y-3 shadow-2xl max-h-[85vh] overflow-y-auto bg-white border-indigo-100 text-slate-800">
          <Link
            href="/"
            onClick={() => setMobileMenu(false)}
            className="block px-3.5 py-2.5 rounded-xl text-sm font-bold bg-indigo-50 text-indigo-900"
          >
            Flagship Platform Home
          </Link>
          <Link
            href="/modules"
            onClick={() => setMobileMenu(false)}
            className="block px-3.5 py-2.5 rounded-xl text-sm font-bold bg-cyan-50 text-cyan-900"
          >
            8 Security Modules (3D Animated Pages)
          </Link>
          <div className="grid grid-cols-2 gap-1.5 pl-1">
            {OSIVAULT_MODULES.map((m) => (
              <Link
                key={m.slug}
                href={`/modules/${m.slug}`}
                onClick={() => setMobileMenu(false)}
                className="px-2.5 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 bg-slate-50 border border-slate-200 text-slate-800"
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: m.accentColor }}
                />
                {m.namespace}
              </Link>
            ))}
          </div>
          <Link
            href="/news"
            onClick={() => {
              setIsWeeklyTabActive(false);
              setMobileMenu(false);
            }}
            className="px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-800 font-bold flex items-center justify-between"
          >
            <span className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-rose-600 animate-pulse" />
              <span>Cyber Threat Wire (Hourly)</span>
            </span>
            <span className="px-2 py-0.5 rounded-full bg-rose-600 text-[10px] text-white font-mono font-bold">
              LIVE
            </span>
          </Link>
          <Link
            href="/news?tab=weekly"
            onClick={() => {
              setIsWeeklyTabActive(true);
              setMobileMenu(false);
            }}
            className="px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-amber-50 to-rose-50 border border-amber-200 text-sm text-slate-900 font-bold flex items-center justify-between"
          >
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-600 animate-pulse" />
              <span>Weekly AI Analysis &amp; Solutions</span>
            </span>
            <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-[10px] text-white font-mono font-black">
              Top 20
            </span>
          </Link>
          <Link
            href="/#enterprise-soc"
            onClick={() => setMobileMenu(false)}
            className="block px-3.5 py-2.5 rounded-xl bg-indigo-50/70 border border-indigo-200 text-sm text-indigo-900 font-bold"
          >
            Global SOC Threat Radar
          </Link>
          <Link
            href="/#multi-lang-sdk"
            onClick={() => setMobileMenu(false)}
            className="block px-3.5 py-2.5 rounded-xl bg-slate-100 text-sm text-slate-900 font-bold"
          >
            Multi-Language SDK Studio
          </Link>
          <Link
            href="/docs"
            onClick={() => setMobileMenu(false)}
            className="block px-3.5 py-2.5 rounded-xl bg-emerald-50 text-sm text-emerald-900 font-bold"
          >
            Full Documentation &amp; Integration Guide
          </Link>
          <button
            onClick={() => {
              setMobileMenu(false);
              setIsOpen(true);
            }}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-cyan-500 to-pink-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg"
          >
            <Sparkles className="w-4 h-4" /> Talk to ARIA Real Human AI Presenter
          </button>
        </div>
      )}

      {/* Lazy-mounted Global Command Palette Modal */}
      {commandPaletteOpen && (
        <CommandPalette
          isOpen={commandPaletteOpen}
          onClose={() => setCommandPaletteOpen(false)}
        />
      )}
    </header>
  );
}
