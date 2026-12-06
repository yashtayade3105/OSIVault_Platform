"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  ShieldAlert,
  KeyRound,
  RefreshCw,
  Terminal,
  Lock,
  FileCode,
  CheckCircle2,
  AlertTriangle,
  Fingerprint,
  Trash2,
} from "lucide-react";

function simpleHashHex(input: string, seed = 0x811c9dc5): string {
  let out = "";
  for (let round = 0; round < 8; round++) {
    let h = (seed ^ (round * 0x9e3779b9)) >>> 0;
    for (let i = 0; i < input.length; i++) {
      h ^= input.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    out += h.toString(16).padStart(8, "0");
  }
  return out;
}

export default function ModuleInteractiveLab({ slug }: { slug: string }) {
  // 1. fields state
  const [plainInput, setPlainInput] = useState("123-45-6789");
  const [contextInput, setContextInput] = useState("patient_ssn");
  const [keyId, setKeyId] = useState("default");
  const [nonceCounter, setNonceCounter] = useState(1);

  // 2. audit state
  const [auditChain, setAuditChain] = useState([
    {
      pk: 1,
      actor: "dr_sharma",
      action: "CREATE_PATIENT",
      resource: "PAT-1001",
      prevHash: "",
      entryHash: "8f4a2e9c1b7d6034a912c8e4d05f7b3a91c2e4f68a0b1d3e5f7a9c1b3d5e7f90",
      tampered: false,
    },
    {
      pk: 2,
      actor: "claims_bot",
      action: "CLAIM_SUBMITTED",
      resource: "CLM-8821",
      prevHash: "8f4a2e9c1b7d6034a912c8e4d05f7b3a91c2e4f68a0b1d3e5f7a9c1b3d5e7f90",
      entryHash: "3c9d1a7e5b2f8046d123e9f5a16b8c4d02e3f5a79b1c2e4f6a8b0d2e4f6a8b01",
      tampered: false,
    },
    {
      pk: 3,
      actor: "adjudicator_01",
      action: "CLAIM_APPROVED ($4,250)",
      resource: "CLM-8821",
      prevHash: "3c9d1a7e5b2f8046d123e9f5a16b8c4d02e3f5a79b1c2e4f6a8b0d2e4f6a8b01",
      entryHash: "7e2b9f4c6a1d3085f456b2c8d49e1f7a35b6c8d01e4f5a7b9d1e3f5a7b9d1e34",
      tampered: false,
    },
  ]);
  const [pgTriggerBlocked, setPgTriggerBlocked] = useState<string | null>(null);

  // 3. auth state
  const [yubikeySignCount, setYubikeySignCount] = useState(14);
  const [authStatus, setAuthStatus] = useState<string>(
    "Ready: Touch YubiKey 5C NFC Golden Sensor or Test TOTP Replay Guard"
  );
  const [authSuccess, setAuthSuccess] = useState<boolean>(true);
  const [totpUsedInWindow, setTotpUsedInWindow] = useState<boolean>(false);
  const [recoveryCodes, setRecoveryCodes] = useState<string[]>([
    "9F4A2-8C1B7",
    "3D6E0-5A9C2",
    "7B1E4-2F8D9",
    "6C3A8-1E5F0",
  ]);

  // 4. sftp state
  const [sftpStep, setSftpStep] = useState<"scan" | "yubikey" | "notepad" | "wiped">("scan");
  const selectedEdiFiles = [
    "remittance_835_hospA.edi",
    "claims_837_batch42.edi",
  ];

  // 5. tokens state
  const [tokenAlg, setTokenAlg] = useState<"RS256" | "Ed25519" | "none">("RS256");
  const [tokenKid, setTokenKid] = useState("key-8f9a1b2c");
  const tokenSubject = "doctor@onesmarter.com";

  // 6. sign state
  const signPayload =
    "Doctor Jane Smith authorizes surgical procedure #9901 for PAT-1001";
  const [signAlg, setSignAlg] = useState<"Ed25519" | "RS256" | "HS256-ATTACK">("Ed25519");
  const [tamperPayloadBit, setTamperPayloadBit] = useState(false);

  // 7. watch state
  const [simulateMissingPkg, setSimulateMissingPkg] = useState(false);

  // Render module-specific interactive lab
  if (slug === "fields") {
    const ivDek = simpleHashHex(`${plainInput}-${nonceCounter}-dek`).slice(0, 16);
    const edek = simpleHashHex(`master-${plainInput}-${nonceCounter}`).slice(0, 32);
    const ivPayload = simpleHashHex(`${plainInput}-${nonceCounter}-iv`).slice(0, 16);
    const ct = simpleHashHex(`${plainInput}-${contextInput}-${nonceCounter}`).slice(0, 40);
    const envelopeJson = JSON.stringify({
      v: 1,
      alg: "AES-256-GCM",
      kid: keyId,
      iv_dek: ivDek,
      edek,
      iv: ivPayload,
      ct,
    });
    const b64Envelope =
      typeof window !== "undefined"
        ? btoa(envelopeJson).replace(/=/g, "")
        : "eyJ2IjoxLCJhbGciOiJBRVMtMjU2LUdDTSJ9";
    const fullEnvelope = `OSV1$AES-256-GCM$${keyId}$${b64Envelope}`;
    const blindIndexHash = simpleHashHex(`OSIVAULT_SEARCH_SALT:${plainInput}`);

    return (
      <div className="bg-slate-950/90 border border-cyan-500/30 rounded-2xl p-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-800">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" /> Interactive AES-256-GCM Envelope & Blind Index Simulator
            </span>
            <h3 className="text-lg font-bold text-white mt-1">
              Test Live <code className="text-cyan-300">osivault.fields.encrypt()</code> &{" "}
              <code className="text-cyan-300">SearchHash()</code>
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setNonceCounter((c) => c + 1)}
              className="px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-200 text-xs font-mono flex items-center gap-1.5 transition"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Re-Encrypt (Fresh 256-Bit DEK)
            </button>
            <button
              onClick={() => {
                setKeyId((k) => (k === "default" ? "k2-rotated-2026" : "default"));
                setNonceCounter((c) => c + 1);
              }}
              className="px-3 py-1.5 rounded-xl bg-violet-500/20 hover:bg-violet-500/30 border border-violet-400/40 text-violet-200 text-xs font-mono flex items-center gap-1.5 transition"
            >
              <KeyRound className="w-3.5 h-3.5" /> Run rotate_dek()
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1.5">
              Plaintext ePHI / PII Value (e.g. Patient SSN or Diagnosis):
            </label>
            <input
              type="text"
              value={plainInput}
              onChange={(e) => setPlainInput(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1.5">
              Authenticated Context AAD (Additional Authenticated Data):
            </label>
            <input
              type="text"
              value={contextInput}
              onChange={(e) => setContextInput(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5">
            <div className="flex items-center justify-between text-xs font-mono text-cyan-400 mb-1">
              <span>1. Self-Describing AES-256-GCM Ciphertext Envelope (Changes on every write via fresh 32B DEK):</span>
              <span className="text-emerald-400">Key ID: {keyId}</span>
            </div>
            <div className="text-xs font-mono text-slate-200 break-all bg-slate-950 p-2.5 rounded-lg border border-slate-800/80">
              {fullEnvelope}
            </div>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5">
            <div className="flex items-center justify-between text-xs font-mono text-emerald-400 mb-1">
              <span>2. HMAC-SHA-256 Blind Index Digest — SearchHash() (Deterministic O(1) SQL B-Tree Index):</span>
              <span>Constant O(1) Lookup</span>
            </div>
            <div className="text-xs font-mono text-emerald-300 break-all bg-slate-950 p-2.5 rounded-lg border border-emerald-500/20">
              {blindIndexHash}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "audit") {
    const isIntact = !auditChain.some((r) => r.tampered);
    const failedRow = auditChain.find((r) => r.tampered);

    const handleAppendRow = () => {
      setPgTriggerBlocked(null);
      const last = auditChain[auditChain.length - 1];
      const newPk = last.pk + 1;
      const newHash = simpleHashHex(`${last.entryHash}-${newPk}-${Date.now()}`);
      setAuditChain([
        ...auditChain,
        {
          pk: newPk,
          actor: "dr_patel",
          action: `DISCHARGE_APPROVED (#${1000 + newPk})`,
          resource: `PAT-${1000 + newPk}`,
          prevHash: last.entryHash,
          entryHash: newHash,
          tampered: false,
        },
      ]);
    };

    const handleSimulateSqlTriggerBlock = () => {
      setPgTriggerBlocked(
        "psycopg2.errors.RaiseException: OSIVault audit entries are immutable and cannot be updated or deleted from table claim_audit_log (Blocked by BEFORE UPDATE OR DELETE trigger trg_osivault_immutable!)"
      );
    };

    const handleSimulateRawDiskTamper = () => {
      setPgTriggerBlocked(null);
      setAuditChain((prev) =>
        prev.map((row, idx) =>
          idx === 1 ? { ...row, action: "CLAIM_APPROVED ($999,999 - TAMPERED)", tampered: true } : row
        )
      );
    };

    const handleRestoreChain = () => {
      setPgTriggerBlocked(null);
      setAuditChain((prev) =>
        prev.map((row, idx) =>
          idx === 1 ? { ...row, action: "CLAIM_SUBMITTED", tampered: false } : { ...row, tampered: false }
        )
      );
    };

    return (
      <div className="bg-slate-950/90 border border-emerald-500/30 rounded-2xl p-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-800">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> Interactive Merkle Hash-Chain & PostgreSQL Trigger Simulator
            </span>
            <h3 className="text-lg font-bold text-white mt-1">
              Test <code className="text-emerald-300">append()</code>, PostgreSQL Trigger Lock &{" "}
              <code className="text-emerald-300">verify_chain()</code>
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleAppendRow}
              className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-xs font-mono transition"
            >
              + osivault.audit.append()
            </button>
            <button
              onClick={handleSimulateSqlTriggerBlock}
              className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 text-xs font-mono transition"
            >
              Simulate SQL DELETE (PG Trigger)
            </button>
            {isIntact ? (
              <button
                onClick={handleSimulateRawDiskTamper}
                className="px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-rose-200 text-xs font-mono transition"
              >
                Simulate Row #2 Payload Tamper
              </button>
            ) : (
              <button
                onClick={handleRestoreChain}
                className="px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-200 text-xs font-mono transition"
              >
                Restore Valid Merkle Chain
              </button>
            )}
          </div>
        </div>

        {pgTriggerBlocked && (
          <div className="mb-4 p-3.5 rounded-xl bg-amber-950/60 border border-amber-500/50 text-amber-200 text-xs font-mono flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-amber-300">DATABASE ENGINE TRIGGER BLOCKED OPERATION:</div>
              <div>{pgTriggerBlocked}</div>
            </div>
          </div>
        )}

        <div
          className={`mb-4 p-3.5 rounded-xl border text-xs font-mono flex items-center justify-between ${
            isIntact
              ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-300"
              : "bg-rose-950/60 border-rose-500/60 text-rose-200"
          }`}
        >
          <div className="flex items-center gap-2">
            {isIntact ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-rose-400" />
            )}
            <span>
              {isIntact
                ? `AuditVerificationReport(is_intact=True, total_count=${auditChain.length}, failed_pk=None)`
                : `AuditVerificationReport(is_intact=False, failed_pk=${failedRow?.pk}, failure_reason="MAC verification failed at pk=${failedRow?.pk}: HMAC-SHA-256 signature mismatch!")`}
            </span>
          </div>
        </div>

        <div className="space-y-2.5">
          {auditChain.map((row) => (
            <div
              key={row.pk}
              className={`p-3 rounded-xl border text-xs font-mono transition ${
                row.tampered
                  ? "bg-rose-950/40 border-rose-500/60 text-rose-200"
                  : "bg-slate-900/90 border-slate-800 text-slate-300"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <span className="font-bold text-white">
                  [PK #{row.pk}] Actor: <span className="text-cyan-300">{row.actor}</span> | Action:{" "}
                  <span className={row.tampered ? "text-rose-400 font-bold" : "text-emerald-300"}>
                    {row.action}
                  </span>
                </span>
                <span className="text-[11px] text-slate-400">Resource: {row.resource}</span>
              </div>
              <div className="text-[11px] text-slate-400 truncate">
                prev_hash: <span className="text-slate-500">{row.prevHash || "(GENESIS_ROW_EMPTY)"}</span>
              </div>
              <div className="text-[11px] text-emerald-400/90 truncate">
                entry_hash (HMAC-SHA-256): {row.entryHash}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slug === "auth") {
    return (
      <div className="bg-slate-950/90 border border-violet-500/30 rounded-2xl p-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-800">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-violet-400 flex items-center gap-1.5">
              <Fingerprint className="w-3.5 h-3.5" /> Interactive FIDO2 YubiKey & Monotonic TOTP Simulator
            </span>
            <h3 className="text-lg font-bold text-white mt-1">
              Test Hardware Sensor Touch, Clone Detection & TOTP Replay Guard
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          <button
            onClick={() => {
              setYubikeySignCount((c) => c + 1);
              setAuthSuccess(true);
              setAuthStatus(
                `[VERIFIED] YubiKey 5C NFC Golden Sensor Touch Verified! Monotonic sign_count incremented to ${
                  yubikeySignCount + 1
                }.`
              );
            }}
            className="p-3.5 rounded-xl bg-violet-500/20 hover:bg-violet-500/30 border border-violet-400/50 text-left transition"
          >
            <div className="text-xs font-mono text-violet-300 font-bold flex items-center gap-1.5">
              <Fingerprint className="w-4 h-4 text-amber-400" /> 1. Touch YubiKey Sensor
            </div>
            <div className="text-[11px] text-slate-300 mt-1">
              Executes WebAuthnAsserter.verify_assertion_response() (sign_count: {yubikeySignCount})
            </div>
          </button>

          <button
            onClick={() => {
              setAuthSuccess(false);
              setAuthStatus(
                `[CLONE DETECTED — BLOCKED!] Presented authenticator returned sign_count=${
                  yubikeySignCount - 1
                } <= registered sign_count=${yubikeySignCount}. Hardware key lock triggered!`
              );
            }}
            className="p-3.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/40 text-left transition"
          >
            <div className="text-xs font-mono text-rose-300 font-bold flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-rose-400" /> 2. Simulate Cloned Key Attack
            </div>
            <div className="text-[11px] text-slate-300 mt-1">
              Sends stale sign_count to test WebAuthn clone detection guard
            </div>
          </button>

          <button
            onClick={() => {
              if (!totpUsedInWindow) {
                setTotpUsedInWindow(true);
                setAuthSuccess(true);
                setAuthStatus(
                  `[TOTP ACCEPTED (1st Use)] Code 492817 verified! TOTPVerifier updated monotonic last_counter = 59482104.`
                );
              } else {
                setAuthSuccess(false);
                setAuthStatus(
                  `[REPLAY ATTACK BLOCKED!] Code 492817 replayed within the same 30s window (current_counter <= last_counter). TOTPVerifier rejected!`
                );
              }
            }}
            className="p-3.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-left transition"
          >
            <div className="text-xs font-mono text-cyan-300 font-bold flex items-center gap-1.5">
              <KeyRound className="w-4 h-4 text-cyan-400" />{" "}
              {totpUsedInWindow ? "3. Replay Same TOTP Code (Within 30s)" : "3. Verify TOTP Code (492817)"}
            </div>
            <div className="text-[11px] text-slate-300 mt-1">
              {totpUsedInWindow
                ? "Click again to see TOTPVerifier block same-window replay!"
                : "Click once to verify, then click again to test Replay Attack"}
            </div>
          </button>
        </div>

        <div
          className={`p-3.5 rounded-xl border text-xs font-mono mb-4 ${
            authSuccess
              ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-300"
              : "bg-rose-950/50 border-rose-500/50 text-rose-200"
          }`}
        >
          {authStatus}
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-mono text-slate-300">
            <span className="text-violet-300 font-semibold">Zero-Knowledge SHA-256 RecoveryCodes:</span>{" "}
            {recoveryCodes.map((c) => (
              <span key={c} className="inline-block bg-slate-950 border border-slate-700 px-2 py-0.5 rounded mx-1">
                {c}
              </span>
            ))}
          </div>
          <button
            onClick={() => {
              setTotpUsedInWindow(false);
              setRecoveryCodes(["8A2F1-9D4C3", "5E7B0-1C8A4", "2D9E6-4F1B8", "7C3A5-8E2D1"]);
            }}
            className="text-xs font-mono text-cyan-400 hover:underline"
          >
            Regenerate Codes & Reset Window
          </button>
        </div>
      </div>
    );
  }

  if (slug === "sftp") {
    return (
      <div className="bg-slate-950/90 border border-amber-500/30 rounded-2xl p-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-800">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" /> Interactive Hardware-Gated SFTP & Zero-Wipe Viewer Terminal
            </span>
            <h3 className="text-lg font-bold text-white mt-1">
              Simulate <code className="text-amber-300">python manage.py sftp_view_file /var/vault/sftp_storage/</code>
            </h3>
          </div>
          <div className="flex items-center gap-2">
            {(["scan", "yubikey", "notepad", "wiped"] as const).map((st, idx) => (
              <button
                key={st}
                onClick={() => setSftpStep(st)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono transition ${
                  sftpStep === st
                    ? "bg-amber-500/25 border border-amber-400 text-amber-200"
                    : "bg-slate-900 border border-slate-800 text-slate-400"
                }`}
              >
                Step {idx + 1}: {st.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-slate-900/95 border border-slate-800 rounded-xl p-4 font-mono text-xs space-y-3">
          <div className="text-cyan-400 font-bold">
            [ OSIVAULT ZERO-TRUST CORE v0.1.0 — Enterprise Hardware-Gated SFTP Decryption Terminal ]
          </div>

          {sftpStep === "scan" && (
            <div className="space-y-2">
              <div className="text-slate-300">
                TARGET DIRECTORY: <span className="text-amber-300">/var/vault/sftp_storage/</span> (Max 3 Superusers Enforced)
              </div>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1.5">
                <div className="text-slate-400">Index | Format Badge      | File Name                   | Disk State</div>
                <div className="text-emerald-300">
                  [01]  | <span className="text-rose-400 font-bold">[OSIV CIPHERTEXT]</span> | remittance_835_hospA.edi    | b&apos;OSIV&apos; + 12B Nonce + AES-256-GCM
                </div>
                <div className="text-emerald-300">
                  [02]  | <span className="text-rose-400 font-bold">[OSIV CIPHERTEXT]</span> | claims_837_batch42.edi      | b&apos;OSIV&apos; + 12B Nonce + AES-256-GCM
                </div>
              </div>
              <button
                onClick={() => setSftpStep("yubikey")}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition"
              >
                Select All Files (A) & Proceed to Superuser YubiKey Gate &rarr;
              </button>
            </div>
          )}

          {sftpStep === "yubikey" && (
            <div className="space-y-3">
              <div className="text-emerald-400">
                [STEP 01/02] Superuser Identity &apos;sftp_admin&apos; (Slot 1 of 3 Allowed) Password Verified.
              </div>
              <div className="p-3 rounded-lg bg-amber-950/40 border border-amber-500/40 text-amber-200">
                <div>[USB/NFC PORT] &lt;===================&gt; [PRIMARY YUBIKEY 5C NFC HARDWARE]</div>
                <div className="text-pink-400 font-bold mt-1">
                  Status: WAITING FOR PHYSICAL GOLDEN SENSOR TOUCH...
                </div>
              </div>
              <button
                onClick={() => setSftpStep("notepad")}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold transition flex items-center gap-2"
              >
                <Fingerprint className="w-4 h-4" /> Touch Golden YubiKey Sensor to Decrypt in RAM &rarr;
              </button>
            </div>
          )}

          {sftpStep === "notepad" && (
            <div className="space-y-3">
              <div className="text-emerald-400">
                [SUCCESS] YUBIKEY HARDWARE TOUCH VERIFIED! Launching Multi-Tab Notepad Viewer in Volatile RAM...
              </div>
              <div className="bg-slate-950 border border-cyan-500/40 rounded-xl p-3">
                <div className="flex items-center gap-2 border-b border-slate-800 pb-2 mb-2">
                  {selectedEdiFiles.map((f) => (
                    <span
                      key={f}
                      className="px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[11px]"
                    >
                      <FileCode className="w-3 h-3 inline mr-1" />
                      view_decrypted_{f}
                    </span>
                  ))}
                </div>
                <pre className="text-[11px] text-slate-200 overflow-x-auto">
                  {`ISA*00*          *00*          *ZZ*OSIVAULT_PAYER *ZZ*MIR_HOSPITAL   *261020*1420*^*00501*000000901*0*P*:~
GS*HP*OSIVAULT_PAYER*MIR_HOSPITAL*20261020*1420*1*X*005010X221A1~
ST*835*0001~
BPR*I*4250.00*C*ACH*CCP*01*021000021*DA*9988776655*1234567890**01*026009593*DA*1122334455*20261020~
N1*PR*ONE SMARTER HEALTHCARE PAYER~`}
                </pre>
              </div>
              <button
                onClick={() => setSftpStep("wiped")}
                className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-bold transition flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" /> Close Notepad Window (Trigger 0x00 Null-Byte Zero-Wipe)
              </button>
            </div>
          )}

          {sftpStep === "wiped" && (
            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-500/50 text-emerald-300 space-y-1">
                <div className="font-bold text-white">[ZERO-TRUST PURGE VERIFIED [2/2 FILES]]:</div>
                <div>[+] Temporary Plaintext RAM Buffer: OVERWRITTEN WITH 0x00 BYTES & PURGED</div>
                <div>[+] Original Disk Ciphertext: &apos;remittance_835_hospA.edi&apos; (100% ENCRYPTED OSIV CIPHERTEXT)</div>
                <div>[+] Cryptographic Audit Trail: LOGGED TO OSIVAULT.AUDIT HASH CHAIN (RE_ENCRYPT_CLOSE)</div>
              </div>
              <button
                onClick={() => setSftpStep("scan")}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs transition"
              >
                Restart Terminal Simulation
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (slug === "tokens") {
    const isBlockedAlg = tokenAlg === "none";
    const sampleJwt = `eyJhbGciOiAi${tokenAlg}IiwgInR5cCI6ICJKV1QiLCAia2lkIjogIiR7dG9rZW5LaWR9In0.eyJzdWIiOiAi${tokenSubject}IiwgInJvbGUiOiAiYXR0ZW5kaW5nX3BoeXNpY2lhbiIsICJleHAiOiAxNzkzNTQwMDAwfQ.${simpleHashHex(
      `${tokenAlg}-${tokenKid}-${tokenSubject}`
    )}`;

    return (
      <div className="bg-slate-950/90 border border-blue-500/30 rounded-2xl p-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-800">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-blue-400">
              Interactive Asymmetric JWT & RFC 7517/8037 JWKS Studio
            </span>
            <h3 className="text-lg font-bold text-white mt-1">
              Test <code className="text-blue-300">issue()</code>, <code className="text-blue-300">rotate()</code>,{" "}
              <code className="text-blue-300">jwks_document()</code> & Allowlist Gate
            </h3>
          </div>
          <div className="flex items-center gap-2">
            {(["RS256", "Ed25519", "none"] as const).map((a) => (
              <button
                key={a}
                onClick={() => setTokenAlg(a)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono transition ${
                  tokenAlg === a
                    ? a === "none"
                      ? "bg-rose-500/30 border border-rose-400 text-rose-200"
                      : "bg-blue-500/30 border border-blue-400 text-blue-200"
                    : "bg-slate-900 border border-slate-800 text-slate-400"
                }`}
              >
                alg: &quot;{a}&quot;
              </button>
            ))}
            <button
              onClick={() => setTokenKid(`key-${simpleHashHex(String(Date.now())).slice(0, 8)}`)}
              className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-mono"
            >
              rotate() Keypair
            </button>
          </div>
        </div>

        {isBlockedAlg ? (
          <div className="p-4 rounded-xl bg-rose-950/60 border border-rose-500/60 text-rose-200 text-xs font-mono">
            <div className="font-bold text-rose-300 mb-1">
              TokenError: Allowlist check failed: Algorithm &apos;none&apos; is disallowed!
            </div>
            <div>
              Charter Rule #2 (Allowlist-First) rejected the token BEFORE resolving keys or parsing cryptographic signatures. Allowed: {`{"RS256", "Ed25519"}`}.
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5">
              <div className="text-blue-400 mb-1.5 font-semibold">
                Issued Signed JWT ({tokenAlg}, kid=&quot;{tokenKid}&quot;):
              </div>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 break-all text-slate-300">
                {sampleJwt}
              </div>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5">
              <div className="text-emerald-400 mb-1.5 font-semibold">
                Published /.well-known/jwks.json ({tokenAlg === "RS256" ? "RFC 7517 RSA" : "RFC 8037 OKP Ed25519"}):
              </div>
              <pre className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 overflow-x-auto text-emerald-300 text-[11px]">
                {JSON.stringify(
                  {
                    keys: [
                      tokenAlg === "RS256"
                        ? { kty: "RSA", use: "sig", alg: "RS256", kid: tokenKid, n: "x9K2mP8vL...", e: "AQAB" }
                        : { kty: "OKP", crv: "Ed25519", use: "sig", alg: "Ed25519", kid: tokenKid, x: "7uX9kQ2m..." },
                    ],
                  },
                  null,
                  2
                )}
              </pre>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (slug === "sign") {
    const isBadAlg = signAlg === "HS256-ATTACK";
    const b64Payload =
      typeof window !== "undefined" ? btoa(signPayload).replace(/=/g, "") : "RG9jdG9yIEphbmUgU21pdGg";
    const sigPart = simpleHashHex(`${signPayload}-${signAlg}`).slice(0, 48);
    const envelopeStr = `OSV1-SIG$${signAlg}$doc-jane-smith-key$SHA256$${b64Payload}$${sigPart}`;

    return (
      <div className="bg-slate-950/90 border border-pink-500/30 rounded-2xl p-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-800">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-pink-400">
              Interactive Self-Describing OSV1-SIG Signature Studio
            </span>
            <h3 className="text-lg font-bold text-white mt-1">
              Test 6-Part <code className="text-pink-300">OSV1-SIG</code> Envelopes & Allowlist-First Verification
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(["Ed25519", "RS256", "HS256-ATTACK"] as const).map((a) => (
              <button
                key={a}
                onClick={() => setSignAlg(a)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono transition ${
                  signAlg === a
                    ? a === "HS256-ATTACK"
                      ? "bg-rose-500/30 border border-rose-400 text-rose-200"
                      : "bg-pink-500/30 border border-pink-400 text-pink-200"
                    : "bg-slate-900 border border-slate-800 text-slate-400"
                }`}
              >
                {a}
              </button>
            ))}
            <button
              onClick={() => setTamperPayloadBit((v) => !v)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono border transition ${
                tamperPayloadBit
                  ? "bg-amber-500/30 border-amber-400 text-amber-200"
                  : "bg-slate-900 border-slate-700 text-slate-300"
              }`}
            >
              {tamperPayloadBit ? "Restore Payload Byte" : "Tamper 1 Byte in Payload"}
            </button>
          </div>
        </div>

        <div className="space-y-3 text-xs font-mono">
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5">
            <div className="text-pink-400 mb-1">Emitted 6-Part Self-Describing Signature Envelope:</div>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 break-all text-slate-200">
              {envelopeStr}
            </div>
          </div>

          {isBadAlg ? (
            <div className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-500/60 text-rose-200">
              <strong>SignatureVerificationError:</strong> Allowlist check failed: Signature algorithm &apos;HS256-ATTACK&apos; is disallowed. Allowed: {`{'RS256', 'Ed25519'}`} (Rejected BEFORE calling key_resolver!)
            </div>
          ) : tamperPayloadBit ? (
            <div className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-500/60 text-rose-200">
              <strong>SignatureVerificationError:</strong> Signature verification failed: invalid signature or tampered payload bytes detected!
            </div>
          ) : (
            <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300">
              <strong>Verified Envelope Dataclass:</strong> Envelope(sig_alg=&apos;{signAlg}&apos;, fmt_ver=1, hash_alg=&apos;SHA256&apos;, key_id=&apos;doc-jane-smith-key&apos;, payload=b&quot;{signPayload}&quot;)
            </div>
          )}
        </div>
      </div>
    );
  }

  // 8: pqc
  if (slug === "pqc") {
    const pqcHash = simpleHashHex(`${signPayload}:${signAlg}:slh-dsa`, 0x9e3779b9);
    const blockedLattice = signAlg === "HS256-ATTACK";
    return (
      <div className="bg-slate-950/90 border border-purple-500/30 rounded-2xl p-6 shadow-2xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-purple-400">
              Interactive Post-Quantum Hybrid &amp; KEM Policy Simulator
            </span>
            <h3 className="text-lg font-bold text-white mt-1">
              Test <code className="text-purple-300">HYBRID-ED25519-SLH-DSA</code> &amp;{" "}
              <code className="text-cyan-300">POLICY_POST_ANTHROPIC_STRICT</code>
            </h3>
          </div>
          <button
            onClick={() =>
              setSignAlg(blockedLattice ? "Ed25519" : "HS256-ATTACK")
            }
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono border transition ${
              blockedLattice
                ? "bg-emerald-500/20 border-emerald-400 text-emerald-200"
                : "bg-rose-500/20 border-rose-400 text-rose-200"
            }`}
          >
            {blockedLattice ? "Restore HYBRID-ED25519-SLH-DSA" : "Inject Lattice-Only Scheme (ML-DSA-65)"}
          </button>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 text-xs font-mono space-y-2">
          <div className="text-purple-300">
            Policy Gate: POLICY_POST_ANTHROPIC_STRICT (lattice_free_only=True, require_hybrid=True)
          </div>
          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 break-all text-slate-200">
            OSV2-PQC$HYBRID-ED25519-SLH-DSA$treasury-hyb-v1$SHA256$dHJhbnNmZXI=${pqcHash}
          </div>
          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 break-all text-cyan-300">
            OSV2-KEM$X25519-AES-256-GCM$tenant:clinic-1${simpleHashHex(pqcHash, 0x1337)}
          </div>
        </div>

        {blockedLattice ? (
          <div className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-500/60 text-rose-200 text-xs font-mono">
            <strong>PQCAlgorithmError:</strong> Algorithm uses structured lattices; blocked by
            PQCPolicy(lattice_free_only=True). Use HYBRID-ED25519-SLH-DSA, SLH-DSA-*, or HQC-128.
          </div>
        ) : (
          <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs font-mono">
            <strong>Dual Hybrid Proof Verified:</strong> Both Ed25519 + pure-Python SLH-DSA-SHA2-128f
            signatures passed &amp; OSV2-KEM$ unsealed with HKDF-SHA-256 context AAD!
          </div>
        )}
      </div>
    );
  }

  // Default 7: watch
  return (
    <div className="bg-slate-950/90 border border-teal-500/30 rounded-2xl p-6 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-800">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-teal-400">
            Interactive Compliance Posture & Runtime Inventory Auditor
          </span>
          <h3 className="text-lg font-bold text-white mt-1">
            Execute Live <code className="text-teal-300">osivault.watch.report()</code> &{" "}
            <code className="text-teal-300">inventory()</code>
          </h3>
        </div>
        <button
          onClick={() => setSimulateMissingPkg((v) => !v)}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-mono border transition ${
            simulateMissingPkg
              ? "bg-emerald-500/20 border-emerald-400 text-emerald-200"
              : "bg-rose-500/20 border-rose-400 text-rose-200"
          }`}
        >
          {simulateMissingPkg ? "Restore 'cryptography' Package" : "Simulate Missing 'cryptography' Drift"}
        </button>
      </div>

      <pre className="bg-slate-900/95 border border-slate-800 rounded-xl p-4 text-xs font-mono text-teal-300 overflow-x-auto">
        {JSON.stringify(
          {
            is_compliant: !simulateMissingPkg,
            summary: simulateMissingPkg ? "NON-COMPLIANT" : "COMPLIANT",
            passed_checks_count: simulateMissingPkg ? 6 : 7,
            violations_count: simulateMissingPkg ? 1 : 0,
            passed_checks: [
              ...(!simulateMissingPkg ? ["Cryptography library present (42.0.8)"] : []),
              "PostgreSQL connector psycopg2 present (2.9.9)",
              "WebAuthn FIDO2 library present (2.1.0)",
              "Python runtime compliant (3.12.6)",
              "Field Encryption (AES-256-GCM) Primitive Validated",
              "Audit Trail (HMAC-SHA-256 Merkle Chain) Primitive Validated",
              "Tokens (RS256 JWT + JWKS) Primitive Validated",
            ],
            violations: simulateMissingPkg ? ["Cryptography package is missing from environment."] : [],
          },
          null,
          2
        )}
      </pre>
    </div>
  );
}
