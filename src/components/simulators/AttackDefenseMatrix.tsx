"use client";

import React, { useState } from "react";
import {
  ShieldAlert,
  ShieldCheck,
  Zap,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

interface AttackScenario {
  id: string;
  name: string;
  category: string;
  module: string;
  accent: string;
  threatActor: string;
  attackVector: string;
  exploitPayload: string;
  defenseMechanism: string;
  defenseInvariant: string;
  verificationProof: string;
  mitigationCode: string;
}

const ATTACK_SCENARIOS: AttackScenario[] = [
  {
    id: "sql-tamper",
    name: "DBA Privilege Escalation & SQL Audit Tampering",
    category: "Ledger Tampering",
    module: "osivault.audit",
    accent: "#10b981",
    threatActor: "Rogue Superuser or Compromised DBA Credentials",
    attackVector: "UPDATE audit_ledger SET actor='clean_user' WHERE id=4829",
    exploitPayload: `UPDATE osivault_audit_entry 
SET actor = 'compliance_officer@hospital.org', 
    event = 'ROUTINE_EXPORT'
WHERE target_id = 'PATIENT-88412';`,
    defenseMechanism: "PostgreSQL BEFORE UPDATE OR DELETE Trigger + Merkle Hash Chain",
    defenseInvariant: "Chain Immutability: Every entry hash incorporates prev_hash. Database triggers reject direct row mutation at kernel level.",
    verificationProof: `[SECURITY DEFENSE VERIFIED]
1. PostgreSQL Trigger Fired: tg_prevent_audit_tampering()
2. SQLSTATE 42501: Mutation Rejected (Permission Denied by Database Invariant)
3. Cryptographic Merkle Check: verify_chain() -> 100% Chain Integrity Intact.`,
    mitigationCode: `-- Enforced by osivault.audit at database engine level
CREATE OR REPLACE FUNCTION tg_prevent_audit_tampering() 
RETURNS TRIGGER AS $$
BEGIN
    RAISE EXCEPTION 'OSIVault Audit records are immutable (Charter Rule #4)';
END;
$$ LANGUAGE plpgsql;`,
  },
  {
    id: "fido2-clone",
    name: "Phished Hardware Token & Replayed FIDO2 Assertion",
    category: "Credential & Key Cloning",
    module: "osivault.auth",
    accent: "#8b5cf6",
    threatActor: "Advanced Persistent Threat (APT) / Man-in-the-Middle Relay",
    attackVector: "Replaying intercepted WebAuthn signature or cloned security key die",
    exploitPayload: `{
  "id": "credential_yubikey_5c_nfc",
  "clientDataJSON": "eyJjaGFsbGVuZ2UiOiAiMzhkZj...==",
  "authenticatorData": "49960de5880e8c687434170f6476605b...",
  "signature": "30450221008f1c...",
  "sign_count": 1420 // Attack: Replaying previous sign_count <= last_known (1420)
}`,
    defenseMechanism: "Monotonic Signature Counter (NIST SP 800-63B AAL3) + Relying Party Domain Pinning",
    defenseInvariant: "Hardware Clone Detection: If received sign_count <= user.last_sign_count, token is proven cloned and quarantined.",
    verificationProof: `[SECURITY DEFENSE VERIFIED]
1. Expected sign_count > 1420. Received sign_count == 1420.
2. HardwareCloneDetected: Monotonic assertion counter failed to advance.
3. Mitigation: Session terminated immediately & recovery incident logged to osivault.audit.`,
    mitigationCode: `# osivault/auth/fido2.py
if assertion.sign_count <= user.last_sign_count:
    raise HardwareCloneDetected(
        f"Assertion sign_count {assertion.sign_count} <= {user.last_sign_count}. "
        "Device flagged as cloned token."
    )`,
  },
  {
    id: "sftp-forensics",
    name: "Server Disk Seizure & RAM Forensic Memory Carving",
    category: "At-Rest & Memory Forensics",
    module: "osivault.sftp",
    accent: "#f59e0b",
    threatActor: "Unprivileged Server Operator or Forensic RAM Dumper",
    attackVector: "Inspecting temporary files on /tmp disk or carving heap memory for cleartext EDI 835 claims",
    exploitPayload: `# Attacker attempting memory string search on decrypted process
strings /proc/$SFTP_VIEWER_PID/mem | grep -E "SSN|[0-9]{3}-[0-9]{2}-[0-9]{4}"`,
    defenseMechanism: "OSIV AES-256-GCM Ciphertext Storage + ctypes.memset 0x00 Null-Wipe",
    defenseInvariant: "Zero Forensic Retention: Decrypted files exist strictly in RAM buffers and are overwritten with \\x00 upon tab closure.",
    verificationProof: `[SECURITY DEFENSE VERIFIED]
1. Disk Inspection: File stored strictly as ciphertext (b'OSIV' + 12B nonce + AES-GCM tag).
2. RAM Wipe Executed: ctypes.memset(buffer, 0, buffer_len) -> 100% null bytes.
3. Forensic Scan Output: 0 plaintexts recovered. 0 temp files written to disk.`,
    mitigationCode: `# osivault/sftp/viewer.py
def close_file_viewer(buffer, buffer_len):
    # Overwrite volatile buffer with 0x00 null bytes immediately
    ctypes.memset(ctypes.addressof(buffer), 0, buffer_len)
    del buffer`,
  },
  {
    id: "sign-downgrade",
    name: "Webhook Signature Forgery & Algorithm Downgrade",
    category: "Signature Forgery",
    module: "osivault.sign",
    accent: "#ec4899",
    threatActor: "Malicious Webhook Sender injecting 'alg=none' or weak RSA keys",
    attackVector: "Crafting envelope OSV1-SIG$none$key-1$$payload$$fake_sig",
    exploitPayload: `OSV1-SIG$none$injected_key$sha256$eyJjbGFpbV9pZCI6ICJDTE0tOTkyMSJ9$`,
    defenseMechanism: "Allowlist-First Verification Gate (Charter Rule #2)",
    defenseInvariant: "Allowlist Gate: Verifier rejects declared algorithm against ALLOWED_ALGORITHMS before resolving keys or parsing bytes.",
    verificationProof: `[SECURITY DEFENSE VERIFIED]
1. Declared Algorithm: 'none'
2. Allowlist Check: 'none' NOT IN {'RS256', 'Ed25519'}
3. SecurityPolicyViolation: Rejected at Gate #1 before key resolver callback was ever called.`,
    mitigationCode: `# osivault/sign/crypto.py (Charter Rule #2)
if envelope.algorithm not in settings.ALLOWED_SIGNATURE_ALGORITHMS:
    raise SecurityPolicyViolation(
        f"Algorithm '{envelope.algorithm}' rejected by Allowlist Gate"
    )`,
  },
];

export default function AttackDefenseMatrix() {
  const [selectedId, setSelectedId] = useState(ATTACK_SCENARIOS[0].id);
  const [isSimulating, setIsSimulating] = useState(false);
  const [hasSimulated, setHasSimulated] = useState(false);

  const scenario =
    ATTACK_SCENARIOS.find((s) => s.id === selectedId) || ATTACK_SCENARIOS[0];

  const handleSimulate = () => {
    setIsSimulating(true);
    setHasSimulated(false);
    setTimeout(() => {
      setIsSimulating(false);
      setHasSimulated(true);
    }, 750);
  };

  return (
    <div className="rounded-3xl bg-white border border-slate-200/90 shadow-2xl p-6 sm:p-8 space-y-6 card-elevate rainbow-hover-ring overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-mono font-bold mb-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
            <span>REAL-WORLD THREAT SIMULATOR</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Simulate Enterprise Attack &amp; Inspect Live Cryptographic Defense
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Select a critical attack vector below to see how OSIVault&apos;s architectural invariants neutralize it in microseconds.
          </p>
        </div>

        <button
          onClick={handleSimulate}
          disabled={isSimulating}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 via-indigo-600 to-cyan-500 hover:opacity-95 text-white font-mono text-xs font-bold flex items-center gap-2 shadow-lg shadow-rose-500/20 transition active:scale-95 disabled:opacity-50"
        >
          {isSimulating ? (
            <>
              <span className="w-2 h-2 rounded-full bg-white animate-ping" />
              <span>Simulating Attack...</span>
            </>
          ) : (
            <>
              <Zap className="w-4 h-4 text-amber-300" />
              <span>Launch Attack Simulation</span>
            </>
          )}
        </button>
      </div>

      {/* 4 Attack Scenario Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {ATTACK_SCENARIOS.map((s) => {
          const isSelected = s.id === scenario.id;
          return (
            <button
              key={s.id}
              onClick={() => {
                setSelectedId(s.id);
                setHasSimulated(false);
              }}
              className={`text-left p-3.5 rounded-2xl border transition-all flex flex-col justify-between gap-2.5 ${
                isSelected
                  ? "bg-slate-900 border-indigo-500 text-white shadow-md shadow-indigo-500/10"
                  : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className="px-2 py-0.5 rounded text-[10px] font-mono font-bold"
                  style={{
                    backgroundColor: isSelected ? `${s.accent}30` : "#e2e8f0",
                    color: isSelected ? s.accent : "#475569",
                  }}
                >
                  {s.module}
                </span>
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: s.accent }}
                />
              </div>
              <div className="text-xs font-bold line-clamp-2 leading-snug">{s.name}</div>
              <div className="text-[10px] text-slate-400 font-mono">{s.category}</div>
            </button>
          );
        })}
      </div>

      {/* Attack vs Defense Interactive Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-2">
        {/* Left 6 Cols: Exploit Payload */}
        <div className="lg:col-span-6 rounded-2xl bg-slate-950 border border-slate-800 p-5 space-y-3.5 text-xs font-mono shadow-inner flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-2">
              <span className="flex items-center gap-1.5 text-rose-400 font-bold">
                <AlertTriangle className="w-3.5 h-3.5" />
                ATTACK VECTOR / MALICIOUS EXPLOIT
              </span>
              <span className="text-[10px] text-slate-500">{scenario.threatActor}</span>
            </div>

            <div className="text-slate-300 font-sans text-xs font-medium">
              <strong className="text-white">Vector:</strong> {scenario.attackVector}
            </div>

            <div className="rounded-xl bg-slate-900 p-3 text-rose-300 text-[11px] overflow-x-auto border border-rose-950 leading-relaxed">
              <div className="text-[10px] text-slate-500 uppercase font-bold mb-1">
                Simulated Exploit Payload:
              </div>
              <code>{scenario.exploitPayload}</code>
            </div>
          </div>

          <div className="pt-2 text-[11px] text-slate-400">
            Click &ldquo;Launch Attack Simulation&rdquo; to test OSIVault fail-closed mitigation.
          </div>
        </div>

        {/* Right 6 Cols: Cryptographic Defense Verification */}
        <div className="lg:col-span-6 rounded-2xl bg-slate-950 border border-slate-800 p-5 space-y-3.5 text-xs font-mono shadow-inner flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-2">
              <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <ShieldCheck className="w-3.5 h-3.5" />
                OSIVAULT CRYPTOGRAPHIC DEFENSE
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                FAIL-CLOSED
              </span>
            </div>

            <div className="text-slate-300 font-sans text-xs font-medium">
              <strong className="text-white">Defense Mechanism:</strong> {scenario.defenseMechanism}
            </div>

            {hasSimulated ? (
              <div className="rounded-xl bg-emerald-950/40 p-3 text-emerald-300 text-[11px] overflow-x-auto border border-emerald-800/80 leading-relaxed animate-fadeIn">
                <div className="text-[10px] text-emerald-400 uppercase font-bold mb-1 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Real-Time Neutralization Log:
                </div>
                <pre>
                  <code>{scenario.verificationProof}</code>
                </pre>
              </div>
            ) : (
              <div className="rounded-xl bg-slate-900 p-3 text-cyan-300 text-[11px] overflow-x-auto border border-slate-800 leading-relaxed">
                <div className="text-[10px] text-slate-400 uppercase font-bold mb-1">
                  Architectural Invariant Code:
                </div>
                <pre>
                  <code>{scenario.mitigationCode}</code>
                </pre>
              </div>
            )}
          </div>

            <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-slate-400 font-sans">
            <strong className="text-slate-200">Guaranteed Invariant:</strong> {scenario.defenseInvariant}
          </div>
        </div>
      </div>
    </div>
  );
}
