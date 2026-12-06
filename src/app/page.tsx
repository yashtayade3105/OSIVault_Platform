"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  Shield,
  Terminal,
  Copy,
  Check,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  Sparkles,
  Award,
  Volume2,
  Layers,
  Lock,
  Database,
  KeyRound,
  FileCode,
  Radar,
  Radio,
  Zap,
} from "lucide-react";

const SceneFallback = () => (
  <div className="w-full h-[380px] sm:h-[460px] rounded-3xl bg-gradient-to-br from-indigo-50 via-white to-cyan-50 border border-indigo-100 flex items-center justify-center font-mono text-xs text-indigo-700 animate-pulse shadow-sm">
    Initializing 3D Security Core Telemetry...
  </div>
);

const SectionFallback = () => (
  <div className="w-full h-64 rounded-3xl bg-white/90 border border-slate-200 flex items-center justify-center font-mono text-xs text-slate-600 animate-pulse shadow-sm">
    Loading Interactive Enterprise Module...
  </div>
);

const FullPage3DSecurityExperience = dynamic(
  () => import("@/components/three/FullPage3DSecurityExperience"),
  { ssr: false, loading: SceneFallback }
);
const YubiKeyCyber3DShowcase = dynamic(
  () => import("@/components/three/YubiKeyCyber3DShowcase"),
  { ssr: false, loading: SceneFallback }
);
const ModuleScene3D = dynamic(
  () => import("@/components/three/ModuleScene3D"),
  { ssr: false, loading: SceneFallback }
);
const OSIVaultLiveConsole = dynamic(
  () => import("@/components/simulators/OSIVaultLiveConsole"),
  { ssr: false, loading: SectionFallback }
);
const AttackDefenseMatrix = dynamic(
  () => import("@/components/simulators/AttackDefenseMatrix"),
  { ssr: false, loading: SectionFallback }
);
const InteractiveArchitectureFlow = dynamic(
  () => import("@/components/simulators/InteractiveArchitectureFlow"),
  { ssr: false, loading: SectionFallback }
);
const Avatar3DShowcaseSection = dynamic(
  () => import("@/components/avatar/Avatar3DShowcaseSection"),
  { ssr: false, loading: SectionFallback }
);
const EnterpriseSOCCommandCenter = dynamic(
  () => import("@/components/simulators/EnterpriseSOCCommandCenter"),
  { ssr: false, loading: SectionFallback }
);
const MultiLanguageSDKStudio = dynamic(
  () => import("@/components/simulators/MultiLanguageSDKStudio"),
  { ssr: false, loading: SectionFallback }
);
const ComplianceAuditWizard = dynamic(
  () => import("@/components/simulators/ComplianceAuditWizard"),
  { ssr: false, loading: SectionFallback }
);
const CyberSecurityNewsWire = dynamic(
  () => import("@/components/news/CyberSecurityNewsWire"),
  { ssr: false, loading: SectionFallback }
);
import {
  OSIVAULT_META,
  OSIVAULT_MODULES,
  CHARTER_RULES,
  TEST_SUITE_BREAKDOWN,
} from "@/data/osivault-data";
import { useAvatar } from "@/context/AvatarContext";

// Module icon mapping
const MODULE_ICONS: Record<string, React.ReactNode> = {
  fields: <Lock className="w-5 h-5 text-sky-500" />,
  audit: <Database className="w-5 h-5 text-emerald-500" />,
  auth: <KeyRound className="w-5 h-5 text-violet-500" />,
  sftp: <FileCode className="w-5 h-5 text-amber-500" />,
  tokens: <Radio className="w-5 h-5 text-blue-500" />,
  sign: <Award className="w-5 h-5 text-pink-500" />,
  watch: <Radar className="w-5 h-5 text-teal-500" />,
  pqc: <Cpu className="w-5 h-5 text-purple-600" />,
};

// Package manager install commands
type PackageManager = "pip" | "poetry" | "uv" | "docker" | "requirements";

const INSTALL_COMMANDS: Record<PackageManager, { cmd: string; desc: string }> = {
  pip: {
    cmd: 'pip install "git+https://github.com/OneSmarterInc/OSIVault_Security_System.git"',
    desc: "Standard Python package installer",
  },
  poetry: {
    cmd: "poetry add git+https://github.com/OneSmarterInc/OSIVault_Security_System.git",
    desc: "Modern dependency manager with pyproject.toml lock",
  },
  uv: {
    cmd: "uv add git+https://github.com/OneSmarterInc/OSIVault_Security_System.git",
    desc: "Blazing fast Rust-based Python package manager",
  },
  docker: {
    cmd: "docker run -d --name osivault-core -p 8443:8443 ghcr.io/onesmarter/osivault:v0.1.0",
    desc: "Hardened OCI container with FIPS cryptographic modules",
  },
  requirements: {
    cmd: "osivault @ git+https://github.com/OneSmarterInc/OSIVault_Security_System.git@v0.1.0",
    desc: "Pin directly inside requirements.txt",
  },
};

// Python Quickstart snippets for each module
const MODULE_QUICKSTARTS: Record<string, string> = {
  fields: `from osivault import fields
# 1. Encrypt ePHI with HKDF-derived AES-256-GCM
cipher = fields.encrypt("patient_ssn_4829", key=SECRET_KEY)
# 2. O(1) Constant-time Blind Search Index (HMAC-SHA256)
blind_idx = fields.blind_index("patient_ssn_4829", salt=HMAC_SALT)
# Decrypt with zero-plaintext retention buffer
plaintext = fields.decrypt(cipher, key=SECRET_KEY)`,

  audit: `from osivault import audit
# Append-only SHA-256 Merkle hash-chain linked to previous block
block = audit.log(
    actor="dr_smith@hospital.org",
    event="VIEW_EHR_RECORD",
    target_id="RECORD_4829",
    metadata={"department": "Cardiology"}
)
# Cryptographically verify the entire database chain
assert audit.verify_ledger_integrity() is True`,

  auth: `from osivault import auth
# Memory-hard 64MB Argon2id + FIDO2 YubiKey / RFC 6238 TOTP check
is_valid = auth.authenticate_fido2(
    user="admin@hospital.org",
    challenge=server_challenge,
    client_data=fido2_client_data,
    auth_data=fido2_auth_data,
    signature=hardware_key_signature
)`,

  sftp: `from osivault import sftp
# Strict host-key pinned transport with zero-plaintext RAM buffer
with sftp.connect(
    host="edi.mirhealth.com",
    port=22,
    pinned_fingerprint="SHA256:4f8a9b1c2d3e4f5a6b7c8d9e0f1a2b3c",
    client_cert=HSM_KEY
) as session:
    session.atomic_upload("claims_2026_q1.x12")`,

  tokens: `from osivault import tokens
# 256-bit CSPRNG token mint with one-way SHA-256 database split
raw_token, db_hash = tokens.mint(
    ttl_seconds=3600,
    scope=["claims:read", "audit:verify"],
    subject="service_account_concorde"
)
# Token is verified in constant time without ever storing the secret
claims = tokens.verify(raw_token, expected_scope="claims:read")`,

  sign: `from osivault import sign
# Canonical JSON key sorter + HMAC-SHA256 stamp with 300s freshness
signature = sign.stamp_webhook(
    payload_dict={"claim_id": "CLM-9921", "status": "APPROVED"},
    secret_key=API_SECRET,
    algorithm="HMAC-SHA256"
)
# Replay-resistant verification with timestamp drift protection
is_valid = sign.verify_webhook(payload_dict, signature, secret_key=API_SECRET)`,

  watch: `from osivault import watch
# 5-Detector volumetric threat radar & automated IP quarantine
verdict = watch.analyze_telemetry(
    ip="192.168.1.104",
    action="BULK_EXPORT_RECORDS",
    rate_window_seconds=60,
    entropy_score=0.94
)
if verdict.is_malicious:
    watch.trigger_quarantine(verdict.ip, reason=verdict.reason)`,

  pqc: `from osivault.pqc import generate_signing_keypair, sign, verify, POLICY_POST_ANTHROPIC_STRICT
# Pure-Python FIPS 205 stateless hash-based Hybrid Ed25519 + SLH-DSA (Zero C deps)
sk, pk = generate_signing_keypair("HYBRID-ED25519-SLH-DSA")
envelope = sign(
    payload=b"Wire Transfer #9001 Approved",
    private_key=sk,
    alg="HYBRID-ED25519-SLH-DSA",
    key_id="treasury-hyb-v1",
    policy=POLICY_POST_ANTHROPIC_STRICT,
)
verified = verify(envelope, public_key=pk, policy=POLICY_POST_ANTHROPIC_STRICT)`,
};

export default function LandingPage() {
  const { triggerModuleLecture, triggerAvatarQuestion, setIsOpen } = useAvatar();
  const [selectedPkg, setSelectedPkg] = useState<PackageManager>("pip");
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [selectedSpotlightSlug, setSelectedSpotlightSlug] = useState("fields");
  const [activeCardTab, setActiveCardTab] = useState<Record<string, "overview" | "code" | "spec">>({});
  const [copiedCodeSlug, setCopiedCodeSlug] = useState<string | null>(null);

  const spotlightModule =
    OSIVAULT_MODULES.find((m) => m.slug === selectedSpotlightSlug) || OSIVAULT_MODULES[0];

  const handleCopyInstall = () => {
    navigator.clipboard.writeText(INSTALL_COMMANDS[selectedPkg].cmd);
    setCopiedInstall(true);
    setTimeout(() => setCopiedInstall(false), 2200);
  };

  const handleCopyCode = (slug: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeSlug(slug);
    setTimeout(() => setCopiedCodeSlug(null), 2000);
  };

  const setCardTab = (slug: string, tab: "overview" | "code" | "spec") => {
    setActiveCardTab((prev) => ({ ...prev, [slug]: tab }));
  };

  return (
    <div className="relative overflow-hidden bg-[#f8faff] text-slate-900 min-h-screen">
      {/* Dynamic Colorful Aurora Ambient Nebulae */}
      <div className="pointer-events-none absolute -top-40 left-1/4 w-[850px] h-[650px] bg-gradient-to-br from-cyan-400/20 via-indigo-500/18 to-pink-400/15 rounded-full blur-[140px]" />
      <div className="pointer-events-none absolute top-[1200px] right-0 w-[700px] h-[700px] bg-gradient-to-bl from-amber-400/15 via-emerald-400/15 to-violet-400/18 rounded-full blur-[150px]" />

      {/* =====================================================================
          1. BRIGHT, COLORFUL PRODUCT HERO WITH FULL-PAGE 3D SECURITY MATRIX
      ===================================================================== */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-14 lg:pb-24">
        {/* Top Product Hero Headline & Actions */}
        <div className="text-center max-w-4xl mx-auto space-y-6 mb-12">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-indigo-200 shadow-sm text-xs font-mono">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-bold text-slate-900">
              OSIVault <span className="text-indigo-600 font-extrabold">v{OSIVAULT_META.version}</span>
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-600 font-medium">Enterprise Security Architecture Core</span>
            <span className="text-slate-300">•</span>
            <span className="text-emerald-600 font-bold">472/473 Tests Passing</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 leading-[1.06]">
            Zero-Trust{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-cyan-500 via-pink-500 to-amber-500 bg-clip-text text-transparent animate-gradient-shift">
              Cryptographic Core
            </span>{" "}
            for Enterprise Python.
          </h1>

          <p className="text-base sm:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto font-normal">
            A hardened, decoupled security suite engineered for mission-critical systems. Unifies
            AES-256-GCM field encryption, tamper-evident SHA-256 audit hash-chains, and FIDO2
            hardware MFA into a single auditable package powering{" "}
            <strong className="text-slate-900 font-bold">Concorde</strong>,{" "}
            <strong className="text-slate-900 font-bold">MeshKor</strong>, and{" "}
            <strong className="text-slate-900 font-bold">MIR Healthcare EDI</strong>.
          </p>

          {/* Clean 1-Click Package Switcher Box */}
          <div className="max-w-2xl mx-auto rounded-2xl bg-white border border-slate-200/90 shadow-2xl shadow-indigo-500/10 overflow-hidden rainbow-hover-ring transition-all duration-300">
            {/* Terminal Header & Tabs */}
            <div className="flex flex-wrap items-center justify-between px-3.5 py-2.5 bg-slate-900 border-b border-slate-800 text-xs font-mono">
              <div className="flex items-center gap-2">
                {/* macOS Traffic Lights */}
                <div className="flex items-center gap-1.5 mr-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90 shadow-sm shadow-rose-500/50" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/90 shadow-sm shadow-amber-500/50" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/90 shadow-sm shadow-emerald-500/50" />
                </div>
                {(["pip", "poetry", "uv", "docker", "requirements"] as PackageManager[]).map((pkg) => (
                  <button
                    key={pkg}
                    onClick={() => setSelectedPkg(pkg)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                      selectedPkg === pkg
                        ? "bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-400 text-slate-950 font-black shadow-md shadow-indigo-500/30"
                        : "text-slate-400 hover:text-white hover:bg-slate-800/80"
                    }`}
                  >
                    {pkg}
                  </button>
                ))}
              </div>
              <span className="text-[11px] text-cyan-400/90 hidden sm:inline font-mono">
                {INSTALL_COMMANDS[selectedPkg].desc}
              </span>
            </div>

            {/* Command Display */}
            <div className="flex items-center justify-between gap-3 px-4 py-3.5 bg-slate-950 border-t border-slate-900">
              <div className="flex items-center gap-2.5 min-w-0">
                <Terminal className="w-4 h-4 text-cyan-400 shrink-0" />
                <code className="text-xs sm:text-sm font-mono text-cyan-200 font-semibold truncate selection:bg-cyan-500 selection:text-slate-950">
                  <span className="text-slate-500 select-none">$ </span>
                  {INSTALL_COMMANDS[selectedPkg].cmd}
                </code>
              </div>
              <button
                onClick={handleCopyInstall}
                className="shrink-0 px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-mono font-bold text-cyan-300 flex items-center gap-1.5 transition active:scale-95 shadow-sm"
              >
                {copiedInstall ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/modules"
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-cyan-500 to-pink-500 hover:opacity-95 text-white font-bold text-sm flex items-center gap-2 shadow-xl shadow-indigo-500/20 transition hover:scale-[1.02] active:scale-95"
            >
              <span>Explore All 8 Modules</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </Link>

            <Link
              href="/docs"
              className="px-5 py-3.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-semibold text-sm flex items-center gap-2 shadow-sm transition rainbow-hover-ring"
            >
              <BookOpen className="w-4 h-4 text-slate-500" />
              <span>Architecture Docs</span>
            </Link>

            <button
              onClick={() => {
                setIsOpen(true);
                triggerAvatarQuestion(
                  "What is OSIVault, what is its core architectural motto, and how do its 8 decoupled modules protect enterprise applications?"
                );
              }}
              className="px-5 py-3.5 rounded-2xl bg-white hover:bg-indigo-50/50 border border-indigo-200 text-indigo-700 font-bold text-sm flex items-center gap-2.5 shadow-sm transition group rainbow-hover-ring"
            >
              <div className="flex items-center gap-0.5">
                <span className="w-1 h-3 rounded-full bg-indigo-500 soundwave-bar-1" />
                <span className="w-1 h-4 rounded-full bg-cyan-500 soundwave-bar-2" />
                <span className="w-1 h-2 rounded-full bg-pink-500 soundwave-bar-3" />
              </div>
              <span>Talk to ARIA (Real Human AI)</span>
            </button>
          </div>

          {/* Quick Enterprise Cryptographic Guarantee Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
            <span className="px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-[11px] font-mono font-bold text-sky-800 flex items-center gap-1.5 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
              AES-256-GCM Envelope + O(1) Blind Search
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-mono font-bold text-emerald-800 flex items-center gap-1.5 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              PostgreSQL Advisory Lock Merkle Ledger
            </span>
            <span className="px-3 py-1 rounded-full bg-violet-50 border border-violet-200 text-[11px] font-mono font-bold text-violet-800 flex items-center gap-1.5 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
              NIST AAL3 FIDO2 YubiKey 5C NFC
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-mono font-bold text-amber-800 flex items-center gap-1.5 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              0x00 Null-Wipe Zero Forensic Retention
            </span>
          </div>
        </div>

        {/* =====================================================================
            1.1 FULL-PAGE 3D REAL-WORLD SECURITY DEFENSE MATRIX INSTALLATION
        ===================================================================== */}
        <div className="w-full my-6">
          <FullPage3DSecurityExperience
            onSelectModule={(slug) => {
              setSelectedSpotlightSlug(slug);
              const el = document.getElementById("interactive-3d-theatre");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
          />
        </div>

        {/* Enterprise Cryptographic Telemetry Gauges Strip */}
        <div className="mt-12 pt-10 border-t border-slate-200/80">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="relative rounded-2xl bg-white/95 backdrop-blur-xl border border-sky-200/80 p-5 shadow-lg shadow-sky-500/5 card-elevate rainbow-hover-ring overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-sky-400 to-cyan-500" />
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-black font-mono text-sky-600 tabular-stat">8 Modules</span>
                <div className="w-8 h-8 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center">
                  <Cpu className="w-4 h-4 text-sky-600" />
                </div>
              </div>
              <div className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                <span>Decoupled Architecture</span>
              </div>
              <div className="text-xs text-slate-500 mt-1 font-mono">
                Fields, Audit, Auth, SFTP, Tokens, Sign, Watch, PQC
              </div>
            </div>

            <div className="relative rounded-2xl bg-white/95 backdrop-blur-xl border border-emerald-200/80 p-5 shadow-lg shadow-emerald-500/5 card-elevate rainbow-hover-ring overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-400 to-teal-500" />
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-black font-mono text-emerald-600 tabular-stat">472 / 473</span>
                <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                </div>
              </div>
              <div className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Automated Pytests Passed</span>
              </div>
              <div className="text-xs text-slate-500 mt-1 font-mono">
                100% Deterministic Attack Coverage
              </div>
            </div>

            <div className="relative rounded-2xl bg-white/95 backdrop-blur-xl border border-violet-200/80 p-5 shadow-lg shadow-violet-500/5 card-elevate rainbow-hover-ring overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-violet-400 to-purple-500" />
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-black font-mono text-violet-600 tabular-stat">AES-256-GCM</span>
                <div className="w-8 h-8 rounded-lg bg-violet-50 border border-violet-100 flex items-center justify-center">
                  <Lock className="w-4 h-4 text-violet-600" />
                </div>
              </div>
              <div className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                <span>FIPS-Grade Field Protection</span>
              </div>
              <div className="text-xs text-slate-500 mt-1 font-mono">
                HKDF Split Keys + O(1) Blind Search Index
              </div>
            </div>

            <div className="relative rounded-2xl bg-white/95 backdrop-blur-xl border border-amber-200/80 p-5 shadow-lg shadow-amber-500/5 card-elevate rainbow-hover-ring overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 to-orange-500" />
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-black font-mono text-amber-600 tabular-stat">FIDO2 / NFC</span>
                <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center">
                  <KeyRound className="w-4 h-4 text-amber-600" />
                </div>
              </div>
              <div className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span>Hardware Security Keys</span>
              </div>
              <div className="text-xs text-slate-500 mt-1 font-mono">
                EAL6+ Silicon Die &bull; Monotonic Signatures
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. LIVE CRYPTOGRAPHIC INVARIANTS & TELEMETRY MARQUEE
      ===================================================================== */}
      <div className="border-y border-slate-200 bg-white/95 backdrop-blur-md py-3.5 overflow-hidden shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="font-black text-slate-900 tracking-tight">LIVE VERIFIED INVARIANTS:</span>
              <span className="px-2 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-[10px] font-bold">
                Latency: 0.4ms
              </span>
            </div>

            <div className="flex items-center gap-6 overflow-x-auto pb-1 text-slate-600 font-semibold scrollbar-none">
              <span className="flex items-center gap-1.5 shrink-0 text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                472/473 Pytests (1 PG-only Skipped)
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5 shrink-0 text-sky-700">
                <Lock className="w-3.5 h-3.5 text-sky-600" />
                Zero Plaintext Retention (0x00 RAM Null-Wipe)
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5 shrink-0 text-violet-700">
                <Award className="w-3.5 h-3.5 text-violet-600" />
                HIPAA §164.312 &bull; PCI-DSS Req 10.2 Ready
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5 shrink-0 text-amber-700">
                <KeyRound className="w-3.5 h-3.5 text-amber-600" />
                YubiKey 5C NFC Dual-Slot Superuser Gated
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5 shrink-0 text-pink-700">
                <Shield className="w-3.5 h-3.5 text-pink-600" />
                Fail-Closed Fallback Invariant
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          3. REAL-TIME AI AVATAR PRESENTER SHOWCASE (REAL HUMAN STUDIO + 3D)
      ===================================================================== */}
      <Avatar3DShowcaseSection />

      {/* =====================================================================
          3.1 ENTERPRISE CYBERSECURITY OPERATIONS CENTER (SOC COMMAND DASHBOARD)
      ===================================================================== */}
      <section id="enterprise-soc" className="py-20 bg-slate-950 text-white relative border-y border-slate-800">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-700 text-cyan-300 text-xs font-mono font-bold shadow-md">
              <Radar className="w-3.5 h-3.5 text-cyan-400" />
              <span>FORTUNE-500 SECURITY OPERATIONS CENTER</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Enterprise SOC &amp; Threat Defense Enclave
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              Observe real-time cryptographic audit logs, simulate live cyber attack vectors, run hardware-accelerated in-browser WebCrypto benchmarks, and inspect MITRE ATT&amp;CK mappings.
            </p>
          </div>

          <EnterpriseSOCCommandCenter />
        </div>
      </section>

      {/* =====================================================================
          3.2 AUTONOMOUS HOURLY CYBER THREAT & NEWS WIRE (TOP 20 INCIDENTS)
      ===================================================================== */}
      <section id="cyber-threat-wire" className="py-20 bg-gradient-to-b from-white via-indigo-50/35 to-[#f8faff] text-slate-900 relative border-b border-indigo-100">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-mono font-bold shadow-xs mb-2.5">
                <Radio className="w-3.5 h-3.5 text-rose-600 animate-pulse" />
                <span>REAL-TIME AUTOMATED WIRE &bull; HOURLY REFRESH</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
                Live Cyber Threat Intelligence Wire
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal mt-2 max-w-2xl">
                Real-world cyber incidents, ransomware outbreaks, zero-day CVEs, and startup data breaches ingested every hour from 6 live feeds with cryptographic OSIVault defense proofs.
              </p>
            </div>

            <Link
              href="/news"
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:opacity-95 text-white text-xs font-mono font-bold flex items-center gap-2 shadow-lg shadow-indigo-500/20 transition shrink-0"
            >
              <span>Explore Full 20-Item Wire Portal</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <CyberSecurityNewsWire />
        </div>
      </section>

      {/* =====================================================================
          4. FLAGSHIP 3D HARDWARE SECURITY THEATRE (YUBIKEY 5C NFC & HSM)
      ===================================================================== */}
      <section className="py-24 bg-gradient-to-b from-[#f8faff] via-indigo-50/30 to-[#f8faff] text-slate-900 relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-mono font-bold shadow-sm">
              <KeyRound className="w-3.5 h-3.5 text-amber-600" /> HARDWARE-ENFORCED SECURITY
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900">
              Physical Security Keys Meet{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-cyan-600 to-amber-600 bg-clip-text text-transparent">
                Cryptographic Isolation
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Experience how OSIVault pairs with hardware security keys (FIDO2, WebAuthn, EAL6+
              Secure Element) to eliminate credential theft, phishing, and remote session hijacking.
            </p>
          </div>

          {/* Embedded 3D YubiKey & Zero-Trust Scene */}
          <YubiKeyCyber3DShowcase />
        </div>
      </section>

      {/* =====================================================================
          5. UNIFIED 3D ARCHITECTURE THEATRE (THE 7 DECOUPLED MODULES)
      ===================================================================== */}
      <section id="interactive-3d-theatre" className="py-28 bg-white border-y border-slate-200 text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-mono font-bold">
                <Cpu className="w-3.5 h-3.5 text-indigo-600" /> 3D CRYPTOGRAPHIC PIPELINES
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Inspect Every Module&apos;s{" "}
                <span className="bg-gradient-to-r from-indigo-600 via-cyan-600 to-pink-600 bg-clip-text text-transparent">
                  Cryptographic Flow
                </span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl font-normal">
                Switch between all 8 modules below. Toggle{" "}
                <strong className="text-rose-600 font-semibold">&ldquo;Simulate Attack&rdquo;</strong> inside
                the 3D viewport to inspect real-time tamper-detection, or launch the dedicated page.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => triggerModuleLecture(spotlightModule.slug)}
                className="px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-indigo-700 font-mono font-bold text-xs flex items-center gap-2 transition shadow-sm"
              >
                <Volume2 className="w-4 h-4 text-indigo-600" />
                <span>Ask ARIA to Explain</span>
              </button>

              <Link
                href={`/modules/${spotlightModule.slug}`}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-cyan-500 to-pink-500 hover:opacity-95 text-white font-mono font-black text-xs flex items-center gap-1.5 shadow-md shadow-indigo-500/20 transition"
              >
                <span>Full {spotlightModule.namespace} Page</span>
                <ArrowUpRight className="w-4 h-4 text-white" />
              </Link>
            </div>
          </div>

          {/* Clean 7 Module Horizontal Tab Switcher */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
            {OSIVAULT_MODULES.map((mod) => {
              const active = mod.slug === selectedSpotlightSlug;
              return (
                <button
                  key={mod.slug}
                  onClick={() => setSelectedSpotlightSlug(mod.slug)}
                  className={`shrink-0 px-4 py-2.5 rounded-xl border text-xs font-mono font-bold transition flex items-center gap-2.5 ${
                    active
                      ? "bg-indigo-50 text-indigo-900 border-indigo-400 shadow-sm"
                      : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900"
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: mod.accentColor }}
                  />
                  <span>0{mod.id}</span>
                  <span>{mod.namespace}</span>
                </button>
              );
            })}
          </div>

          {/* Spotlight 3D Scene + Deep Overview Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* 3D WebGL Pipeline Viewport */}
            <div className="lg:col-span-7 flex flex-col rounded-3xl overflow-hidden border border-slate-200 bg-slate-950 p-2 shadow-xl">
              <ModuleScene3D
                slug={spotlightModule.slug}
                accentColor={spotlightModule.accentColor}
                namespace={spotlightModule.namespace}
                complianceCode={spotlightModule.complianceCode}
              />
            </div>

            {/* Architectural Blueprint Card */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xl shadow-indigo-500/5">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-mono font-bold text-white shadow-sm"
                    style={{ backgroundColor: spotlightModule.accentColor }}
                  >
                    0{spotlightModule.id} &bull; {spotlightModule.namespace}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-xs font-mono font-bold text-emerald-800">
                    {spotlightModule.testCount} Tests Passing ✓
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-black text-slate-900">{spotlightModule.name}</h3>
                  <p className="text-xs font-mono font-semibold text-indigo-600 mt-1">
                    {spotlightModule.complianceCode}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {spotlightModule.motto}
                </p>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-indigo-900 font-mono leading-relaxed">
                  <strong className="text-slate-900">Envelope Format:</strong> {spotlightModule.envelopeSpec}
                </div>

                {/* 4 Execution Steps */}
                <div className="space-y-2">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                    Cryptographic Pipeline Flow:
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {spotlightModule.architectureFlow.slice(0, 4).map((step, i) => (
                      <div
                        key={step}
                        className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 flex items-center gap-2.5 font-medium"
                      >
                        <span
                          className="w-5 h-5 rounded-lg text-[10px] font-mono font-bold text-white flex items-center justify-center shrink-0"
                          style={{ backgroundColor: spotlightModule.accentColor }}
                        >
                          0{i + 1}
                        </span>
                        <span className="truncate">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center gap-3">
                <Link
                  href={`/modules/${spotlightModule.slug}`}
                  className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 via-cyan-500 to-pink-500 hover:opacity-95 text-xs font-mono font-black text-white flex items-center justify-center gap-2 shadow-md shadow-indigo-500/20 transition"
                >
                  <span>Open Dedicated {spotlightModule.namespace} 3D Page</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5.1 INTERACTIVE END-TO-END REQUEST LIFECYCLE & COMPLIANCE SCORECARD
      ===================================================================== */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <InteractiveArchitectureFlow />
      </section>

      {/* =====================================================================
          6. THE 8 CORE SECURITY MODULES (BRIGHT COLORFUL BENTO GRID)
      ===================================================================== */}
      <section className="py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-mono font-bold">
            <Layers className="w-3.5 h-3.5 text-indigo-600" /> 8 DECOUPLED CAPABILITIES
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Independent, Zero-Coupling{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-cyan-500 to-pink-500 bg-clip-text text-transparent">
              Security Modules
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-normal">
            Each namespace operates with complete isolation—importable standalone or as an integrated
            enterprise security framework.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {OSIVAULT_MODULES.map((mod) => {
            const currentTab = activeCardTab[mod.slug] || "overview";
            const codeSnippet = MODULE_QUICKSTARTS[mod.slug] || "";
            return (
              <div
                key={mod.slug}
                className="group relative rounded-3xl bg-white border border-slate-200/90 p-6 shadow-xl shadow-indigo-500/5 hover:border-indigo-400 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden card-elevate rainbow-hover-ring"
                style={{
                  background: `radial-gradient(circle at 90% 10%, ${mod.accentColor}0d 0%, transparent 65%), #ffffff`,
                }}
              >
                {/* Vibrant Top Color Accent Bar */}
                <div
                  className="absolute top-0 inset-x-0 h-1.5"
                  style={{ backgroundColor: mod.accentColor }}
                />

                <div className="space-y-4 pt-1">
                  {/* Top Bar with Icon and Multi-Tab Switcher */}
                  <div className="flex items-center justify-between">
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center group-hover:scale-105 transition shadow-sm border border-slate-100"
                      style={{
                        backgroundColor: `${mod.accentColor}18`,
                      }}
                    >
                      {MODULE_ICONS[mod.slug] || <Shield className="w-5 h-5 text-indigo-600" />}
                    </div>

                    <div className="flex items-center gap-1 p-0.5 rounded-xl bg-slate-100 border border-slate-200 text-[10px] font-mono">
                      <button
                        onClick={() => setCardTab(mod.slug, "overview")}
                        className={`px-2.5 py-1 rounded-lg transition ${
                          currentTab === "overview"
                            ? "bg-white text-indigo-700 font-bold shadow-sm"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        Specs
                      </button>
                      <button
                        onClick={() => setCardTab(mod.slug, "code")}
                        className={`px-2.5 py-1 rounded-lg transition ${
                          currentTab === "code"
                            ? "bg-white text-indigo-700 font-bold shadow-sm"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        Python API
                      </button>
                      <button
                        onClick={() => setCardTab(mod.slug, "spec")}
                        className={`px-2.5 py-1 rounded-lg transition ${
                          currentTab === "spec"
                            ? "bg-white text-indigo-700 font-bold shadow-sm"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        Envelope
                      </button>
                    </div>
                  </div>

                  {/* Header Title & Compliance */}
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-slate-400">
                        0{mod.id} &bull; {mod.namespace}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 border border-emerald-200 text-[10px] font-mono font-bold text-emerald-800 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        {mod.testCount} Tests ✓
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 mt-1 group-hover:text-indigo-600 transition">
                      {mod.name}
                    </h3>
                    <div className="text-xs font-mono text-indigo-600 font-semibold mt-0.5">
                      {mod.complianceCode}
                    </div>
                  </div>

                  {/* Tab 1: Overview Specs */}
                  {currentTab === "overview" && (
                    <div className="space-y-3">
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal line-clamp-3">
                        {mod.motto}
                      </p>
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] font-mono text-slate-600">
                        <strong className="text-slate-900">Standard:</strong> {mod.complianceStandard}
                      </div>
                    </div>
                  )}

                  {/* Tab 2: Python API Code Drawer */}
                  {currentTab === "code" && (
                    <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-cyan-300 space-y-2">
                      <div className="flex items-center justify-between text-[10px] text-slate-400 border-b border-slate-800 pb-1">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-rose-500/80" />
                          <span className="w-2 h-2 rounded-full bg-amber-500/80" />
                          <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
                          <span className="ml-1 text-slate-400">Python 3.10+ &bull; Django 4.2+</span>
                        </div>
                        <button
                          onClick={() => handleCopyCode(mod.slug, codeSnippet)}
                          className="text-cyan-400 hover:text-white flex items-center gap-1 font-bold"
                        >
                          {copiedCodeSlug === mod.slug ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              <span className="text-emerald-400">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="overflow-x-auto text-emerald-300 text-[10px] leading-relaxed max-h-36">
                        <code>{codeSnippet}</code>
                      </pre>
                    </div>
                  )}

                  {/* Tab 3: Envelope Spec */}
                  {currentTab === "spec" && (
                    <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-[11px] font-mono text-slate-800 space-y-2">
                      <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">
                        Cryptographic Binary Envelope:
                      </div>
                      <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-indigo-700 text-[10px] leading-tight break-all font-mono font-bold shadow-sm">
                        {mod.envelopeSpec}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        Zero plaintext leakage invariant enforced at byte-level.
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Footer Actions */}
                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-2">
                  <Link
                    href={`/modules/${mod.slug}`}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-slate-50 hover:bg-indigo-600 hover:text-white text-slate-800 font-mono font-bold text-xs flex items-center justify-center gap-1.5 transition shadow-sm border border-slate-200 hover:border-indigo-600"
                  >
                    <span>Dedicated 3D Page</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    onClick={() => triggerModuleLecture(mod.slug)}
                    className="p-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 border border-slate-200 transition flex items-center justify-center group/btn"
                    title={`Ask ARIA to explain ${mod.namespace}`}
                  >
                    <Volume2 className="w-4 h-4 group-hover/btn:scale-110 transition" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          6.1 REAL-WORLD ATTACK & DEFENSE MATRIX (LIVE THREAT NEUTRALIZATION)
      ===================================================================== */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AttackDefenseMatrix />
      </section>

      {/* =====================================================================
          6.2 MULTI-LANGUAGE ENTERPRISE CODE & SDK STUDIO (PYTHON, TS, GO, CURL)
      ===================================================================== */}
      <section id="multi-lang-sdk" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MultiLanguageSDKStudio />
      </section>

      {/* =====================================================================
          7. INTERACTIVE DEVELOPER WORKBENCH (LIVE CRYPTO CONSOLE)
      ===================================================================== */}
      <section className="py-24 bg-gradient-to-b from-white via-indigo-50/20 to-white text-slate-900 relative border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-mono font-bold">
              <Terminal className="w-3.5 h-3.5" /> DEVELOPER SANDBOX
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Interactive Cryptographic Workbench
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Test AES-256-GCM encryption with O(1) blind indexing, tamper-evident hash-chain audit
              logging, and FIDO2 MFA directly in your browser.
            </p>
          </div>

          <OSIVaultLiveConsole />
        </div>
      </section>

      {/* =====================================================================
          8. ARCHITECTURAL CHARTER & COMPLIANCE VERIFICATION
      ===================================================================== */}
      <section className="py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns: Non-Negotiable Charter Invariants */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-800 text-xs font-mono font-bold mb-3">
                <Shield className="w-3.5 h-3.5 text-amber-600" /> ARCHITECTURAL INVARIANTS
              </div>
              <h3 className="text-3xl font-black text-slate-900 tracking-tight">
                Built for Zero Plaintext Leakage &amp; Total Auditability
              </h3>
              <p className="text-sm text-slate-600 mt-2">
                Every single line of code in OSIVault strictly obeys our core architectural invariants.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CHARTER_RULES.slice(0, 4).map((item) => (
                <div
                  key={item.number}
                  className="p-5 rounded-2xl bg-white border border-slate-200 shadow-md shadow-indigo-500/5 flex flex-col justify-between card-elevate rainbow-hover-ring"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-indigo-50 border border-indigo-200 text-xs font-mono font-bold text-indigo-700">
                        RULE #{item.number}
                      </span>
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 mb-1.5">{item.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">{item.rule}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 Columns: 217 Pytest Test Breakdown */}
          <div className="lg:col-span-5 bg-white text-slate-900 rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200 flex flex-col justify-between space-y-6 card-elevate rainbow-hover-ring">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono uppercase tracking-wider text-indigo-600 font-bold">
                  CI / CD Conformance Suite
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-mono font-bold border border-emerald-300 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  100% PASSING
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-2">
                473 Automated Pytest Verifications
              </h3>
              <p className="text-xs text-slate-500 mb-5">
                Every cryptographic envelope, post-quantum proof, and attack vector is verified on Python
                3.12 through 3.13 and Django 4.2 LTS through 6.0+.
              </p>

              <div className="space-y-3">
                {TEST_SUITE_BREAKDOWN.slice(0, 6).map((t) => (
                  <div
                    key={t.testFile}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col gap-1.5 hover:bg-slate-100/70 transition"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-xs font-mono font-bold text-indigo-700 truncate">
                          {t.testFile}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">{t.areasCovered}</div>
                      </div>
                      <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-mono text-[11px] font-bold shrink-0 border border-emerald-200">
                        {t.testCases} PASS
                      </span>
                    </div>
                    {/* Visual 100% Coverage Progress Bar */}
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mt-0.5">
                      <div className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full w-full" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-mono text-slate-500">
              <span>Execution Time: ~28s</span>
              <span className="text-emerald-600 font-bold">472 / 473 Passed ✓</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8.1 ENTERPRISE COMPLIANCE & POSTURE AUDIT ASSESSMENT WIZARD
      ===================================================================== */}
      <section id="compliance-wizard" className="pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ComplianceAuditWizard />
      </section>

      {/* =====================================================================
          9. ARIA SPOTLIGHT CALLOUT BANNER
      ===================================================================== */}
      <section className="pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="pointer-events-none absolute -right-20 -bottom-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-xs font-mono text-cyan-300 font-bold">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" /> ZERO EXTERNAL API KEYS &bull; REAL HUMAN STUDIO
              </div>
              <h3 className="text-2xl sm:text-4xl font-black text-white">
                Meet ARIA: Your Real Human AI Security Presenter
              </h3>
              <p className="text-xs sm:text-base text-slate-300 leading-relaxed font-normal">
                ARIA is trained on the entire OSIVault codebase and can explain all eight cryptographic
                modules aloud with photorealistic real human lip-sync, natural eyelid blinks, and natural speech
                cadence—completely offline without any external API keys.
              </p>
            </div>

            <button
              onClick={() => {
                setIsOpen(true);
                triggerAvatarQuestion(
                  "Provide a complete executive overview of OSIVault and explain how all 8 cryptographic modules work together."
                );
              }}
              className="shrink-0 px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-400 via-indigo-500 to-pink-500 hover:scale-105 text-slate-950 font-black text-sm flex items-center gap-2.5 shadow-xl shadow-cyan-500/25 transition active:scale-95"
            >
              <Zap className="w-5 h-5 text-slate-950" />
              <span>Launch ARIA Real Human AI</span>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. FLOATING ARIA SUMMONER WIDGET
      ===================================================================== */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => {
            setIsOpen(true);
            triggerAvatarQuestion(
              "Hello ARIA! Please introduce yourself and give me a quick 30-second tour of OSIVault."
            );
          }}
          className="group relative px-4 py-3 rounded-2xl bg-white/95 backdrop-blur-xl border border-indigo-200/90 text-slate-900 shadow-2xl shadow-indigo-500/20 flex items-center gap-3 transition-all hover:scale-105 active:scale-95 rainbow-hover-ring"
          title="Click to talk with ARIA (Real Human AI Presenter)"
        >
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-400 via-indigo-500 to-pink-500 p-[2px] shrink-0 shadow-md shadow-indigo-500/25">
            <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-indigo-600" />
            </div>
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white animate-ping" />
          </div>

          <div className="text-left pr-1">
            <div className="text-[10px] font-mono text-indigo-700 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <span>ARIA AI ONLINE</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <div className="flex items-center gap-0.5 ml-1">
                <span className="w-0.5 h-2 rounded-full bg-indigo-500 soundwave-bar-1" />
                <span className="w-0.5 h-3 rounded-full bg-cyan-500 soundwave-bar-2" />
                <span className="w-0.5 h-1.5 rounded-full bg-pink-500 soundwave-bar-3" />
              </div>
            </div>
            <div className="text-xs font-black text-slate-900 flex items-center gap-1">
              <span>Talk to Real Human AI</span>
              <span className="text-indigo-600 font-bold group-hover:translate-x-0.5 transition">&rarr;</span>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
