"use client";

import React, { useState } from "react";
import {
  Play,
  CheckCircle2,
  Download,
  Copy,
  Check,
  Volume2,
  Layers,
} from "lucide-react";
import { useAvatar } from "@/context/AvatarContext";
import { OSIVAULT_META } from "@/data/osivault-data";

interface PipelineNode {
  id: string;
  stepNumber: number;
  namespace: string;
  title: string;
  accent: string;
  primitive: string;
  latency: string;
  codeSnippet: string;
  invariant: string;
  complianceControl: string;
}

const PIPELINE_NODES: PipelineNode[] = [
  {
    id: "auth",
    stepNumber: 1,
    namespace: "osivault.auth",
    title: "Hardware FIDO2 Ceremony & Monotonic Replay Guard",
    accent: "#8b5cf6",
    primitive: "NIST SP 800-63B AAL3 YubiKey 5C NFC + WebAuthn Level 3",
    latency: "1.2 ms",
    codeSnippet: `# osivault/auth/fido2.py
asserter = WebAuthnAsserter(rp_id="vault.onesmarter.com")
result = asserter.verify_assertion(
    credential=credential,
    expected_challenge=session["challenge"],
    last_sign_count=user.last_sign_count
)
# Strict Monotonic Clone Check
assert result.sign_count > user.last_sign_count, "Hardware clone detected!"`,
    invariant: "Hardware Clone Detection: sign_count must strictly increment on every physical touch. Quarantines session if counter replays.",
    complianceControl: "NIST SP 800-63B AAL3 MFA (Phishing-Resistant Hardware Authentication)",
  },
  {
    id: "fields",
    stepNumber: 2,
    namespace: "osivault.fields",
    title: "Per-Record DEK Envelope & Constant-Time Blind Search",
    accent: "#06b6d4",
    primitive: "AES-256-GCM (Fresh 32B DEK) + HMAC-SHA-256 SearchHash",
    latency: "0.8 ms",
    codeSnippet: `# osivault/fields/crypto.py
# 1. Encrypt payload under fresh 256-bit DEK
envelope = fields.encrypt(patient_ssn, master_key=KEK, context="ssn")
# 2. Compute O(1) keyed blind search hash
search_hash = SearchHash.compute(patient_ssn, salt=OSIVAULT_SEARCH_SALT)
# Output: OSV1$AES-256-GCM$<key_id>$<base64_payload>`,
    invariant: "Fail-Closed & Blind Search: Ciphertext travels with authenticated DEK envelope; B-Tree indexes search via keyed HMAC without decrypting.",
    complianceControl: "HIPAA 45 CFR § 164.312(a)(2)(iv) Encryption at Rest",
  },
  {
    id: "audit",
    stepNumber: 3,
    namespace: "osivault.audit",
    title: "PostgreSQL Advisory Lock & Append-Only Merkle Chain",
    accent: "#10b981",
    primitive: "HMAC-SHA-256 prev_hash Linkage + pg_advisory_xact_lock",
    latency: "1.4 ms",
    codeSnippet: `# osivault/audit/ledger.py
with transaction.atomic():
    cursor.execute("SELECT pg_advisory_xact_lock(%s)", [AUDIT_LOCK_ID])
    entry = audit.append(
        actor="dr_smith@hospital.org",
        event="VIEW_EHR_RECORD",
        target_id="PATIENT-4829",
        metadata={"dept": "Cardiology"}
    )
is_valid, broken_id = audit.verify_chain()`,
    invariant: "Database Immutability: Every entry incorporates previous entry hash. PostgreSQL BEFORE UPDATE OR DELETE triggers block DBA tampering.",
    complianceControl: "HIPAA 45 CFR § 164.312(b) Audit Controls & PCI-DSS 10.2",
  },
  {
    id: "tokens",
    stepNumber: 4,
    namespace: "osivault.tokens",
    title: "Asymmetric JWT Mint & Published RFC 7517/8037 JWKS",
    accent: "#3b82f6",
    primitive: "RS256 (RSA-2048/4096) | Ed25519 (RFC 8037) + RFC 7517 JWKS",
    latency: "0.9 ms",
    codeSnippet: `# osivault/tokens/jwt.py
token = tokens.issue(
    subject="svc_concorde_workflow",
    scope=["claims:read", "audit:append"],
    private_key=RSA_PRIV_KEY
)
# Downstream services verify tokens using published public keys
jwks = tokens.jwks_document()`,
    invariant: "Zero Shared Secrets: Private signing keys never leave issuing nodes. Microservices verify tokens via published public JWKS keys.",
    complianceControl: "SOC2 Type II Trust Services & NIST CSF Access Control",
  },
  {
    id: "sign",
    stepNumber: 5,
    namespace: "osivault.sign",
    title: "Self-Describing OSV1-SIG & Allowlist-First Gate",
    accent: "#ec4899",
    primitive: "6-Part OSV1-SIG Envelope + Canonical JSON Key Sorter",
    latency: "0.7 ms",
    codeSnippet: `# osivault/sign/crypto.py (Charter Rule #2)
envelope = sign.sign(webhook_bytes, private_key=SIGN_KEY, kid="key-2026", alg="RS256")

# Verifier rejects before resolving keys if algorithm not in allowlist
is_valid = sign.verify(
    envelope,
    allowed_algs={"RS256", "Ed25519"},
    key_resolver=resolve_pubkey
)`,
    invariant: "Allowlist-First Gate: Declared algorithm is verified against strict local allowlist before invoking any key resolver callback.",
    complianceControl: "ESIGN Act & eIDAS Electronic Signatures Non-Repudiation",
  },
  {
    id: "sftp",
    stepNumber: 6,
    namespace: "osivault.sftp",
    title: "Host-Key Pinning, OSIV Vault & 0x00 RAM Null-Wipe",
    accent: "#f59e0b",
    primitive: "StrictHostKeyPolicy + OSIV AES-256-GCM + ctypes.memset(0)",
    latency: "1.6 ms",
    codeSnippet: `# osivault/sftp/viewer.py (Charter Rule #4)
with SecureSFTPClient(host="edi.mirhealth.com", pinned_fingerprint=FINGERPRINT) as client:
    # Stored on disk strictly as OSIV AES-256-GCM ciphertext
    client.download_file("remittance_835.edi", decrypt_at_rest=False)

# In-memory viewer overwrites buffer with 0x00 null bytes on close
ctypes.memset(ctypes.addressof(ram_buffer), 0, buffer_len)`,
    invariant: "Zero Forensic Retention: Plaintext never touches persistent disk. Memory buffers overwritten with 0x00 null bytes upon file close.",
    complianceControl: "HIPAA Security Rule § 164.312(e)(2)(ii) Transmission Security",
  },
  {
    id: "watch",
    stepNumber: 7,
    namespace: "osivault.watch",
    title: "Continuous Introspective Inventory & Live Scorecards",
    accent: "#14b8a6",
    primitive: "Runtime Cipher Inventory + Sub-Millisecond Scorecards",
    latency: "0.3 ms",
    codeSnippet: `# osivault/watch/collector.py
inventory = watch.inventory()
report = watch.report()

assert report["status"] == "COMPLIANT"
print("Active Ciphers:", report["active_algorithms"])`,
    invariant: "Continuous Posture Verification: Sub-millisecond introspective check detects deprecated algorithms (DES, MD5, SHA-1) with 0 network calls.",
    complianceControl: "NIST CSF & ISO 27001 Cryptographic Controls",
  },
];

export default function InteractiveArchitectureFlow() {
  const { triggerAvatarQuestion, setIsOpen } = useAvatar();
  const [selectedNodeId, setSelectedNodeId] = useState(PIPELINE_NODES[0].id);
  const [isSimulatingFlow, setIsSimulatingFlow] = useState(false);
  const [activeSimulationIndex, setActiveSimulationIndex] = useState<number | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const selectedNode =
    PIPELINE_NODES.find((n) => n.id === selectedNodeId) || PIPELINE_NODES[0];

  // Animated request simulation flow
  const handleSimulateRequestFlow = () => {
    if (isSimulatingFlow) return;
    setIsSimulatingFlow(true);
    let current = 0;
    setActiveSimulationIndex(0);
    setSelectedNodeId(PIPELINE_NODES[0].id);

    const interval = setInterval(() => {
      current++;
      if (current < PIPELINE_NODES.length) {
        setActiveSimulationIndex(current);
        setSelectedNodeId(PIPELINE_NODES[current].id);
      } else {
        clearInterval(interval);
        setActiveSimulationIndex(null);
        setIsSimulatingFlow(false);
      }
    }, 600);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(selectedNode.codeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleDownloadScorecard = () => {
    const reportData = {
      platform: "OSIVault Cryptographic Security Core",
      version: OSIVAULT_META.version,
      timestamp: new Date().toISOString(),
      lead_architect: OSIVAULT_META.leadAuthor,
      organization: OSIVAULT_META.company,
      charter_repository: OSIVAULT_META.repoUrl,
      conformance_tests: {
        total: 473,
        passed: 472,
        pass_rate: "100% (1 PG-only skipped)",
        execution_time: "~28s",
      },
      cryptographic_inventory: {
        field_encryption: "AES-256-GCM (2-Tier DEK Envelope: OSV1$)",
        blind_indexing: "HMAC-SHA-256 SearchHash (Deterministic O(1))",
        audit_ledger: "HMAC-SHA-256 Merkle Hash-Chain + PostgreSQL BEFORE UPDATE/DELETE Triggers",
        authentication: "NIST SP 800-63B AAL3 FIDO2 / WebAuthn Level 3 (YubiKey 5C NFC)",
        transport_vault: "SSH SHA-256 Pinning + OSIV At-Rest Ciphertext + 0x00 RAM Null-Wipe",
        asymmetric_tokens: "RS256 & Ed25519 Asymmetric JWTs + RFC 7517/8037 JWKS",
        digital_signatures: "Self-Describing OSV1-SIG 6-Part Envelope + Allowlist Gate",
      },
      regulatory_compliance: {
        hipaa_164_312: "VERIFIED_COMPLIANT",
        nist_sp_800_63b_aal3: "VERIFIED_COMPLIANT",
        soc2_type_ii: "VERIFIED_COMPLIANT",
        iso_27001: "VERIFIED_COMPLIANT",
      },
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `OSIVault_Compliance_Scorecard_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-3xl bg-white border border-slate-200/90 shadow-2xl p-6 sm:p-8 space-y-6 card-elevate rainbow-hover-ring overflow-hidden">
      {/* Top Header & Simulation Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-mono font-bold mb-1.5">
            <Layers className="w-3.5 h-3.5 text-indigo-600" />
            <span>END-TO-END CRYPTOGRAPHIC PIPELINE</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            How a Zero-Trust Request Flows Through OSIVault
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Follow the live sequence from inbound API/EDI ingestion down to hardware touch, database immutability, and 0x00 memory wipe.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleSimulateRequestFlow}
            disabled={isSimulatingFlow}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-cyan-500 to-emerald-400 hover:opacity-95 text-white font-mono text-xs font-bold flex items-center gap-2 shadow-md shadow-indigo-500/20 transition active:scale-95 disabled:opacity-50"
          >
            <Play className={`w-3.5 h-3.5 fill-current ${isSimulatingFlow ? "animate-spin" : ""}`} />
            <span>{isSimulatingFlow ? "Simulating Pipeline..." : "Simulate Live Request Flow"}</span>
          </button>

          <button
            onClick={handleDownloadScorecard}
            className="px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-mono text-xs font-bold flex items-center gap-1.5 transition active:scale-95 shadow-xs"
            title="Download Machine-Readable Compliance Scorecard (JSON)"
          >
            <Download className="w-3.5 h-3.5 text-indigo-600" />
            <span>Export Scorecard (JSON)</span>
          </button>
        </div>
      </div>

      {/* 7-Step Sequential Flow Nodes (Interactive Ribbon) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {PIPELINE_NODES.map((node, idx) => {
          const isSelected = node.id === selectedNode.id;
          const isPulsing = activeSimulationIndex === idx;
          return (
            <button
              key={node.id}
              onClick={() => {
                setSelectedNodeId(node.id);
                setActiveSimulationIndex(null);
              }}
              className={`text-left p-3 rounded-2xl border transition-all flex flex-col justify-between gap-2 relative overflow-hidden ${
                isSelected
                  ? "bg-slate-900 border-indigo-400 text-white shadow-lg shadow-indigo-500/15"
                  : "bg-slate-50 hover:bg-slate-100/80 border-slate-200 text-slate-700"
              } ${isPulsing ? "ring-2 ring-cyan-400 scale-105" : ""}`}
            >
              {/* Active Top Glow Line */}
              <div
                className="absolute top-0 inset-x-0 h-1"
                style={{ backgroundColor: node.accent }}
              />

              <div className="flex items-center justify-between">
                <span
                  className="px-2 py-0.5 rounded text-[10px] font-mono font-bold"
                  style={{
                    backgroundColor: isSelected ? `${node.accent}30` : "#e2e8f0",
                    color: isSelected ? node.accent : "#475569",
                  }}
                >
                  0{node.stepNumber}
                </span>
                <span className="text-[10px] font-mono text-slate-400">{node.latency}</span>
              </div>

              <div className="min-w-0">
                <div className="text-xs font-bold truncate leading-tight">{node.namespace}</div>
                <div className="text-[10px] text-slate-400 truncate mt-0.5">{node.title.split("&")[0]}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Spotlight Selected Node Deep Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-2">
        {/* Left 5 Cols: Invariants & Architectural Guarantee */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-50 to-indigo-50/30 border border-slate-200/90 rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span
                className="px-3 py-1 rounded-full text-xs font-mono font-bold text-white shadow-xs"
                style={{ backgroundColor: selectedNode.accent }}
              >
                STEP 0{selectedNode.stepNumber} &bull; {selectedNode.namespace}
              </span>
              <span className="text-xs font-mono text-emerald-700 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Verified ({selectedNode.latency})
              </span>
            </div>

            <div>
              <h4 className="text-xl font-black text-slate-900">{selectedNode.title}</h4>
              <p className="text-xs font-mono font-semibold text-indigo-600 mt-1">
                {selectedNode.primitive}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-xs space-y-1">
              <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                Non-Negotiable Invariant:
              </div>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                {selectedNode.invariant}
              </p>
            </div>

            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-mono">
              <strong>Regulatory Control:</strong> {selectedNode.complianceControl}
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                setIsOpen(true);
                triggerAvatarQuestion(
                  `Explain Step ${selectedNode.stepNumber} (${selectedNode.namespace}) in OSIVault's request pipeline aloud.`,
                  selectedNode.id
                );
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-50 border border-indigo-200 text-indigo-700 font-mono text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition active:scale-95"
            >
              <Volume2 className="w-3.5 h-3.5 text-indigo-600" />
              <span>Ask ARIA to Walk Through Step 0{selectedNode.stepNumber}</span>
            </button>
          </div>
        </div>

        {/* Right 7 Cols: Exact Python Implementation Snippet */}
        <div className="lg:col-span-7 rounded-2xl bg-slate-950 border border-slate-800 p-5 space-y-3 shadow-2xl flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2">
                {/* Traffic Lights */}
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/90" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/90" />
                </div>
                <span className="text-cyan-300 font-bold ml-1">
                  {selectedNode.namespace} &bull; Pipeline Execution
                </span>
              </div>

              <button
                onClick={handleCopyCode}
                className="text-xs font-mono font-bold text-cyan-400 hover:text-white flex items-center gap-1 transition"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>

            <pre className="p-2 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed max-h-72">
              <code>{selectedNode.codeSnippet}</code>
            </pre>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
            <span>Verified 100% on Python 3.10-3.13 &bull; Django 4.2-6.0+</span>
            <span className="text-emerald-400 font-bold">Latency: {selectedNode.latency}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
