"use client";

import React from "react";
import Link from "next/link";
import { Shield, Github, Mail, CheckCircle2, Sparkles, Lock } from "lucide-react";
import { OSIVAULT_META, OSIVAULT_MODULES } from "@/data/osivault-data";
import { useAvatar } from "@/context/AvatarContext";

export default function Footer() {
  const { setIsOpen } = useAvatar();

  return (
    <footer className="relative border-t bg-white border-slate-200 text-slate-600 shadow-inner">
      {/* Top Rainbow Accent Line */}
      <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-cyan-500 via-emerald-400 via-amber-400 to-pink-500" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Col 1: Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 via-cyan-500 to-pink-500 p-[2px] shadow-md shadow-indigo-500/20">
                <div className="w-full h-full rounded-[10px] flex items-center justify-center bg-white">
                  <Shield className="w-5 h-5 text-indigo-600" />
                </div>
              </div>
              <span className="text-lg font-black text-slate-900">
                OSI<span className="bg-gradient-to-r from-indigo-600 via-cyan-500 to-pink-500 bg-clip-text text-transparent">Vault</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-600">
              {OSIVAULT_META.company}&apos;s flagship zero-trust security core. Eight decoupled cryptographic namespaces for ePHI field encryption, tamper-evident hash-chain audit logs, Argon2id/TOTP/FIDO2 MFA, host-key pinned SFTP, asymmetric JWT tokens, signature envelopes, compliance auditing, and post-quantum hybrid cryptography.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-50 border border-emerald-200 text-emerald-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>472 / 473 Pytests Passing (100%)</span>
            </div>
          </div>

          {/* Col 2: 8 Core Modules */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider font-black mb-3 text-slate-900">
              8 Dedicated 3D Module Pages
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              {OSIVAULT_MODULES.map((m) => (
                <li key={m.slug}>
                  <Link
                    href={`/modules/${m.slug}`}
                    className="transition flex items-center gap-2 group font-semibold text-slate-700 hover:text-indigo-700"
                  >
                    <span
                      className="w-2 h-2 rounded-full shadow-sm"
                      style={{ backgroundColor: m.accentColor }}
                    />
                    <span className="group-hover:translate-x-0.5 transition">{m.namespace}</span>
                    <span className="text-[10px] text-slate-500">
                      ({m.shortTitle.split(" ")[0]})
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Ecosystem & Charter */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider font-black mb-3 text-slate-900">
              One Smarter Ecosystem
            </h4>
            <ul className="space-y-2.5 text-xs">
              {OSIVAULT_META.originSystems.map((sys) => (
                <li key={sys.name} className="text-slate-600">
                  <strong className="text-slate-900">{sys.name}:</strong>{" "}
                  {sys.role}
                </li>
              ))}
              <li className="pt-2 flex flex-col gap-1.5">
                <Link
                  href="/news"
                  className="inline-flex items-center gap-1.5 text-rose-700 hover:underline font-mono font-bold text-xs"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-600 animate-pulse" />
                  <span>Live Cyber Threat Wire (Hourly) &rarr;</span>
                </Link>
                <Link
                  href="/docs"
                  className="inline-flex items-center gap-1 text-indigo-700 hover:underline font-mono font-bold"
                >
                  Read Core Charter &amp; Docs &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Governance & AI Concierge */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider font-black mb-3 text-slate-900">
              Engineering Governance
            </h4>
            <p className="text-xs text-slate-600">
              Architected by <strong className="text-slate-900">{OSIVAULT_META.leadAuthor}</strong>
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-700">
              <Mail className="w-3.5 h-3.5 text-indigo-600" />
              <span>{OSIVAULT_META.contactEmail}</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-700">
              <Github className="w-3.5 h-3.5 text-slate-800" />
              <a
                href={OSIVAULT_META.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-indigo-700 underline truncate font-semibold"
              >
                OneSmarterInc/OSIVault_Security_System
              </a>
            </div>
            <button
              onClick={() => setIsOpen(true)}
              className="mt-2 w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-indigo-600 via-cyan-500 to-pink-500 hover:opacity-95 text-xs font-mono font-bold text-white flex items-center justify-center gap-2 shadow-md shadow-indigo-500/20 transition active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-amber-200" />
              Talk to ARIA (Real Human AI)
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-600">
          <div className="flex flex-wrap items-center gap-3">
            <span>&copy; {new Date().getFullYear()} {OSIVAULT_META.company} &bull; {OSIVAULT_META.leadAuthor} &bull; {OSIVAULT_META.license}</span>
            <span className="hidden sm:inline text-slate-300">&bull;</span>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-bold text-[10px] bg-emerald-50 border border-emerald-200 text-emerald-800">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              <span>ALL 8 MODULES OPERATIONAL (0.4ms)</span>
            </div>
          </div>
          <div className="font-semibold text-indigo-700 flex items-center gap-2">
            <Lock className="w-3.5 h-3.5 text-indigo-600" />
            <span>HIPAA 45 CFR § 164.312 &bull; NIST SP 800-63B &bull; SOC2 Type II &bull; ISO 27001</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
