"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Volume2,
  VolumeX,
  Play,
  Square,
  Send,
  CheckCircle2,
  MessageSquare,
  Radio,
} from "lucide-react";
import Avatar3DCanvas from "./Avatar3DCanvas";
import RealHumanPresenter, { PhotorealCharacter, FramingMode } from "./RealHumanPresenter";
import { queryOSIVaultBrain } from "@/lib/avatar-brain";

function cleanForSpeech(rawText: string): string {
  return rawText
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/https?:\/\/[^\s)]+/g, "")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/osivault\.fields/gi, "O S I Vault dot fields")
    .replace(/osivault\.audit/gi, "O S I Vault dot audit")
    .replace(/osivault\.auth/gi, "O S I Vault dot auth")
    .replace(/osivault\.sftp/gi, "O S I Vault dot S F T P")
    .replace(/osivault\.tokens/gi, "O S I Vault dot tokens")
    .replace(/osivault\.sign/gi, "O S I Vault dot sign")
    .replace(/osivault\.watch/gi, "O S I Vault dot watch")
    .replace(/OSIVault/gi, "O S I Vault")
    .replace(/AES-256-GCM/gi, "A E S 256 G C M")
    .replace(/HMAC-SHA-256|HMAC-SHA256/gi, "H-MAC SHA 256")
    .replace(/SHA-256/gi, "SHA 256")
    .replace(/O\(1\)/gi, "instant constant-time")
    .replace(/\bePHI\b/g, "electronic patient health data")
    .replace(/\bDEK\b/g, "Data Encryption Key")
    .replace(/\bJWKS\b/g, "J W K S")
    .replace(/\bTOTP\b/g, "T O T P")
    .replace(/\bSFTP\b/g, "S F T P")
    .replace(/\bFIDO2\b/g, "FIDO 2")
    .replace(/v0\.1\.0/gi, "version 0.1.0")
    .replace(/0x00|\\x00/g, "zero bytes")
    .replace(/[`#*>-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const PRESET_DEMOS = [
  {
    id: "overview",
    number: "01",
    title: "Executive Architecture Tour",
    query: "What is OSIVault and how do its eight cryptographic modules work together?",
    summary: "Complete tour of the 8 decoupled modules including Post-Quantum PQC.",
    accent: "#06b6d4",
  },
  {
    id: "fields",
    number: "02",
    title: "AES-256-GCM & Blind Indexing",
    query: "How does osivault.fields protect ePHI with AES-256-GCM and blind indexing?",
    summary: "HKDF-derived DEK, 12-byte nonces, and HMAC-SHA256 O(1) blind search.",
    accent: "#06b6d4",
  },
  {
    id: "audit",
    number: "03",
    title: "Tamper-Evident SHA-256 Chain",
    query: "Explain the osivault.audit module and how the Merkle hash-chain detects SQL tampering.",
    summary: "prev_hash ledger linkage, 5-block demonstration, and immutability.",
    accent: "#10b981",
  },
  {
    id: "auth",
    number: "04",
    title: "YubiKey 5C NFC & Argon2id",
    query: "How does osivault.auth implement FIDO2 hardware keys and Argon2id password hashing?",
    summary: "Physical presence check, monotonic sign_count, and rate shields.",
    accent: "#8b5cf6",
  },
  {
    id: "charter",
    number: "05",
    title: "Zero Forensic Retention (RAM Wipe)",
    query: "What is the zero forensic retention rule in OSIVault?",
    summary: "Immediate overwriting of temporary buffers with 0x00 null bytes.",
    accent: "#f59e0b",
  },
];

const SUGGESTED_QUESTIONS = [
  "How does blind indexing work in Django?",
  "Explain the 0x00 RAM memory null-wipe",
  "Why use YubiKey FIDO2 hardware tokens?",
  "How does osivault.watch detect volumetric threats?",
];

export default function Avatar3DShowcaseSection() {
  const [presenterMode, setPresenterMode] = useState<"photoreal" | "3d">("photoreal");
  const [selectedChar, setSelectedChar] = useState<PhotorealCharacter>("aria");
  const [framingMode, setFramingMode] = useState<FramingMode>("broadcast");
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [currentWord, setCurrentWord] = useState<string>("");
  const [inputText, setInputText] = useState<string>("");
  const [activeSpeechText, setActiveSpeechText] = useState<string>(
    "Hello! I am ARIA, your Chief AI Security Architect. You can talk with me right now—I speak with real human lip-sync, natural eye blinking, golden-ratio broadcast studio framing, and deep architectural mastery of OSIVault!"
  );
  const [selectedDemoId, setSelectedDemoId] = useState<string>("overview");
  const [voiceMuted, setVoiceMuted] = useState<boolean>(false);

  const wordTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopVoice = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (wordTimerRef.current) {
      clearInterval(wordTimerRef.current);
      wordTimerRef.current = null;
    }
    setIsSpeaking(false);
    setCurrentWord("");
  }, []);

  const speak = useCallback(
    (textToSpeak: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      stopVoice();

      const synth = window.speechSynthesis;
      const clean = cleanForSpeech(textToSpeak);
      setActiveSpeechText(textToSpeak);

      if (voiceMuted) return;

      const words = clean.split(/\s+/).filter(Boolean);
      const utterance = new SpeechSynthesisUtterance(clean);
      utterance.lang = "en-IN";
      utterance.rate = 1.0;
      utterance.pitch = 1.04;

      const voices = synth.getVoices();
      const indianVoice = voices.find(
        (v) =>
          v.lang.toLowerCase().includes("en-in") ||
          v.name.toLowerCase().includes("neerja") ||
          v.name.toLowerCase().includes("heera") ||
          v.name.toLowerCase().includes("veena") ||
          v.name.toLowerCase().includes("google")
      );
      if (indianVoice) utterance.voice = indianVoice;

      let wordIdx = 0;
      utterance.onstart = () => {
        setIsSpeaking(true);
        if (words.length > 0) {
          setCurrentWord(words[0]);
          wordTimerRef.current = setInterval(() => {
            wordIdx++;
            if (wordIdx < words.length) {
              setCurrentWord(words[wordIdx]);
            } else {
              if (wordTimerRef.current) clearInterval(wordTimerRef.current);
            }
          }, 180);
        }
      };

      utterance.onend = () => {
        stopVoice();
      };

      utterance.onerror = () => {
        stopVoice();
      };

      synth.speak(utterance);
    },
    [stopVoice, voiceMuted]
  );

  useEffect(() => {
    return () => {
      stopVoice();
    };
  }, [stopVoice]);

  const handleRunPreset = async (demo: (typeof PRESET_DEMOS)[number]) => {
    setSelectedDemoId(demo.id);
    try {
      const res = await fetch("/api/avatar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: demo.query }),
      });
      if (res.ok) {
        const payload = await res.json();
        if (payload.data?.spokenText) {
          speak(payload.data.spokenText);
          return;
        }
      }
    } catch {}
    const resp = queryOSIVaultBrain(demo.query, "english");
    speak(resp.spokenText);
  };

  const handleAskQuestion = async (questionText: string) => {
    const q = questionText.trim();
    if (!q) return;
    setInputText("");
    try {
      const res = await fetch("/api/avatar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q }),
      });
      if (res.ok) {
        const payload = await res.json();
        if (payload.data?.spokenText) {
          speak(payload.data.spokenText);
          return;
        }
      }
    } catch {}
    const resp = queryOSIVaultBrain(q, "english");
    speak(resp.spokenText);
  };

  return (
    <section className="py-24 bg-[#050814] text-white relative overflow-hidden border-y border-slate-800">
      {/* Background Studio Key Ambient Lights */}
      <div className="pointer-events-none absolute top-1/4 left-1/4 w-[600px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-700 text-cyan-300 text-xs font-mono font-bold shadow-md">
            <Radio className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
            <span>BROADCAST STUDIO PRESENTATION &bull; 60 FPS NEURAL RIG</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Meet Your AI Security Presenter:{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-pink-400 bg-clip-text text-transparent">
              ARIA
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
            Real human facial expressions, natural eye blinking, smooth alpha lip-sync phonemes, and
            deep architectural mastery of OSIVault. Operates completely in-browser with zero external
            API keys.
          </p>
        </div>

        {/* 2-Column Fortune-500 Studio Console: Stage on Left, Control Drawer on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Columns: Broadcast Presenter Stage */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl bg-[#090d1c] border border-slate-800 shadow-2xl p-4 sm:p-6 relative">
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between pb-3.5 border-b border-slate-800 gap-2.5">
              {/* Dual Mode Switcher */}
              <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-950 border border-slate-800">
                <button
                  onClick={() => setPresenterMode("photoreal")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition flex items-center gap-1.5 ${
                    presenterMode === "photoreal"
                      ? "bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 shadow-md font-black"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <span>Real Human Studio</span>
                </button>
                <button
                  onClick={() => setPresenterMode("3d")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition flex items-center gap-1.5 ${
                    presenterMode === "3d"
                      ? "bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-md font-black"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <span>3D WebGL Orbit</span>
                </button>
              </div>

              {/* Mute and Voice Toggle */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setVoiceMuted(!voiceMuted)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition flex items-center gap-1.5 ${
                    voiceMuted
                      ? "bg-slate-900 border-slate-800 text-slate-400"
                      : "bg-emerald-500/20 border-emerald-400/40 text-emerald-300 shadow-sm"
                  }`}
                >
                  {voiceMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  <span>{voiceMuted ? "Audio Muted" : "Audio On"}</span>
                </button>
              </div>
            </div>

            {/* Presenter Stage Viewport */}
            <div className="my-3 flex-1 flex flex-col justify-center">
              {presenterMode === "photoreal" ? (
                <RealHumanPresenter
                  isSpeaking={isSpeaking}
                  currentWord={currentWord}
                  mood={isSpeaking ? "speaking" : "idle"}
                  character={selectedChar}
                  onCharacterChange={setSelectedChar}
                  framingMode={framingMode}
                  onFramingModeChange={setFramingMode}
                />
              ) : (
                <div className="rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 p-2">
                  <Avatar3DCanvas
                    isSpeaking={isSpeaking}
                    currentWord={currentWord}
                    mood={isSpeaking ? "speaking" : "idle"}
                  />
                </div>
              )}
            </div>

            {/* Live Subtitle & Transcript Console */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/90 text-xs font-mono text-slate-300 leading-relaxed shadow-inner">
              <div className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
                  Live Spoken Audio Transcript (English):
                </span>
                {isSpeaking && (
                  <span className="text-rose-400 animate-pulse font-mono font-bold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-rose-500" />
                    Speaking Now
                  </span>
                )}
              </div>
              <p className="line-clamp-2 text-slate-200 font-sans sm:text-xs">
                {isSpeaking ? activeSpeechText : "Select any architectural topic on the right or type a custom question to hear ARIA present aloud with real-time lip-sync!"}
              </p>
            </div>
          </div>

          {/* Right 5 Columns: Interactive Topic Studio & Question Console */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 bg-[#090d1c] border border-slate-800 rounded-3xl p-6 sm:p-7 shadow-2xl">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider">
                  Select Architectural Topic:
                </span>
                {isSpeaking && (
                  <button
                    onClick={stopVoice}
                    className="px-2.5 py-1 rounded-xl bg-rose-500/20 border border-rose-400/40 text-rose-300 text-xs font-mono font-bold flex items-center gap-1.5 hover:bg-rose-500/30 transition"
                  >
                    <Square className="w-3 h-3 fill-current" /> Stop Audio
                  </button>
                )}
              </div>

              {/* 5 Spoken Topic Cards */}
              <div className="space-y-2">
                {PRESET_DEMOS.map((demo) => {
                  const isSelected = selectedDemoId === demo.id;
                  return (
                    <button
                      key={demo.id}
                      onClick={() => handleRunPreset(demo)}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 group ${
                        isSelected
                          ? "bg-slate-900 border-cyan-400 text-white shadow-lg"
                          : "bg-slate-950/70 hover:bg-slate-900 border-slate-800 text-slate-300"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded"
                            style={{
                              backgroundColor: `${demo.accent}20`,
                              color: demo.accent,
                            }}
                          >
                            {demo.number}
                          </span>
                          <span className="text-xs font-mono font-bold text-white group-hover:text-cyan-300 transition truncate">
                            {demo.title}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400 truncate mt-1">
                          {demo.summary}
                        </div>
                      </div>

                      <div className="shrink-0 p-2 rounded-xl bg-slate-800 group-hover:bg-cyan-500 group-hover:text-slate-950 transition">
                        <Play className="w-3.5 h-3.5 fill-current" />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Instant Suggested Quick Questions */}
              <div className="pt-2">
                <div className="text-[11px] font-mono text-slate-400 font-bold uppercase tracking-wider mb-2">
                  Instant Prompt Suggestions:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      onClick={() => handleAskQuestion(q)}
                      className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 text-[11px] font-mono text-slate-300 hover:text-cyan-300 transition text-left"
                    >
                      &ldquo;{q}&rdquo;
                    </button>
                  ))}
                </div>
              </div>

              {/* Ask Custom Question Input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAskQuestion(inputText);
                }}
                className="pt-2"
              >
                <div className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider mb-2">
                  Or Ask ARIA Any Custom Question:
                </div>
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-2xl p-1.5 focus-within:border-cyan-400 transition shadow-inner">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="e.g. How does blind indexing work in Django?"
                    className="w-full bg-transparent px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none font-mono"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-slate-950 font-mono font-black text-xs flex items-center gap-1.5 shrink-0 transition shadow-md active:scale-95"
                  >
                    <span>Ask</span>
                    <Send className="w-3 h-3" />
                  </button>
                </div>
              </form>
            </div>

            {/* 4 Architectural Guarantees Pill Grid */}
            <div className="pt-4 border-t border-slate-800 grid grid-cols-2 gap-2.5 text-[11px] font-mono text-slate-300">
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-950 border border-slate-800/80">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Smooth Alpha Visemes</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-950 border border-slate-800/80">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Zero External API Keys</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-950 border border-slate-800/80">
                <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                <span>Clear Indian English RP</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-950 border border-slate-800/80">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>60 FPS Real-Time Render</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
