"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  X,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Sparkles,
  BookOpen,
  Play,
  Square,
  Code2,
  CheckCircle2,
} from "lucide-react";
import Avatar3DCanvas from "./Avatar3DCanvas";
import RealHumanPresenter from "./RealHumanPresenter";
import { useAvatar } from "@/context/AvatarContext";
import {
  queryOSIVaultBrain,
  AvatarResponse,
  buildModuleDeepExplainResponse,
} from "@/lib/avatar-brain";
import { OSIVAULT_MODULES } from "@/data/osivault-data";

interface ChatMessage {
  id: string;
  sender: "user" | "avatar";
  text: string;
  response?: AvatarResponse;
  timestamp: string;
}

// Normalize technical identifiers so TTS pronounces every word in crystal-clear English
function formatForClearSpeech(rawText: string): string {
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

export default function AIAvatarAgent() {
  const {
    isOpen,
    setIsOpen,
    language,
    activeModuleSlug,
    setActiveModuleSlug,
    pendingQuery,
    clearPendingQuery,
  } = useAvatar();

  const [input, setInput] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentWord, setCurrentWord] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [agentViewMode, setAgentViewMode] = useState<"photoreal" | "3d">("photoreal");
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-1",
      sender: "avatar",
      text: "Hello! I am ARIA — your OSIVault Chief AI Security Architect. I provide complete architectural guidance and live voice walkthroughs across all eight zero-trust cryptographic modules in OSIVault. Click any of the eight modules above or ask me any question!",
      timestamp: "Just now",
    },
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const speechSynthRef = useRef<SpeechSynthesis | null>(null);
  const wordTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hasGreetedRef = useRef(false);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      speechSynthRef.current = window.speechSynthesis;
      // Pre-warm voice list in browsers
      window.speechSynthesis.getVoices();
    }
    return () => {
      if (wordTimerRef.current) clearInterval(wordTimerRef.current);
    };
  }, []);

  const stopSpeech = useCallback(() => {
    if (wordTimerRef.current) {
      clearInterval(wordTimerRef.current);
      wordTimerRef.current = null;
    }
    if (speechSynthRef.current) {
      speechSynthRef.current.cancel();
    }
    setIsSpeaking(false);
    setCurrentWord("");
  }, []);

  const speakText = useCallback(
    (textToSpeak: string) => {
      if (!voiceEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) {
        return;
      }
      const synth = window.speechSynthesis;
      synth.cancel();
      if (wordTimerRef.current) {
        clearInterval(wordTimerRef.current);
        wordTimerRef.current = null;
      }

      const cleanText = formatForClearSpeech(textToSpeak);
      const words = cleanText.split(/\s+/).filter(Boolean);
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = "en-IN";

      const voices = synth.getVoices();

      // Priority 1: Natural Indian English Female Voices (en-IN)
      // Priority 2: High-clarity Global English Female Voices
      const indianFemaleVoice =
        voices.find(
          (v) =>
            v.lang.toLowerCase().includes("en-in") &&
            (v.name.toLowerCase().includes("neerja") ||
              v.name.toLowerCase().includes("heera") ||
              v.name.toLowerCase().includes("veena") ||
              v.name.toLowerCase().includes("female") ||
              v.name.toLowerCase().includes("google"))
        ) ||
        voices.find((v) => v.lang.toLowerCase().includes("en-in")) ||
        voices.find((v) =>
          ["neerja", "heera", "veena", "aria", "jenny", "samantha", "zira", "google uk english female"].some(
            (kw) => v.name.toLowerCase().includes(kw)
          )
        ) ||
        voices.find((v) => v.lang.toLowerCase().startsWith("en")) ||
        voices[0];

      if (indianFemaleVoice) {
        utterance.voice = indianFemaleVoice;
      }

      // Calm, articulate, crystal-clear Indian corporate presenter cadence
      utterance.rate = 0.93;
      utterance.pitch = 1.03;

      let boundaryFired = false;
      let wordIdx = 0;

      // Guaranteed fallback word-progression timer so lip-sync always articulates every word
      // even in browsers/voices where SpeechSynthesis onboundary is not emitted
      wordTimerRef.current = setInterval(() => {
        if (!boundaryFired && words.length > 0) {
          setCurrentWord(words[wordIdx % words.length]);
          wordIdx++;
          if (wordIdx >= words.length * 1.15 && !synth.speaking) {
            if (wordTimerRef.current) clearInterval(wordTimerRef.current);
            setIsSpeaking(false);
            setCurrentWord("");
          }
        }
      }, 280);

      utterance.onstart = () => {
        setIsSpeaking(true);
        if (words[0]) setCurrentWord(words[0]);
      };
      utterance.onboundary = (event) => {
        if (event.name === "word" || typeof event.charIndex === "number") {
          boundaryFired = true;
          const idx = event.charIndex || 0;
          const nextSpace = cleanText.indexOf(" ", idx);
          const word =
            nextSpace === -1
              ? cleanText.slice(idx, idx + 14)
              : cleanText.slice(idx, nextSpace);
          setCurrentWord(word);
        }
      };
      utterance.onend = () => {
        if (wordTimerRef.current) {
          clearInterval(wordTimerRef.current);
          wordTimerRef.current = null;
        }
        setIsSpeaking(false);
        setCurrentWord("");
      };
      utterance.onerror = () => {
        if (wordTimerRef.current) {
          clearInterval(wordTimerRef.current);
          wordTimerRef.current = null;
        }
        setIsSpeaking(false);
        setCurrentWord("");
      };

      setIsSpeaking(true);
      if (words[0]) setCurrentWord(words[0]);
      synth.speak(utterance);
    },
    [voiceEnabled]
  );

  const handleAskQuery = useCallback(
    async (queryText: string, moduleOverride?: string) => {
      const q = queryText.trim();
      if (!q) return;

      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        sender: "user",
        text: q,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, userMsg]);
      setInput("");

      let ragResult: AvatarResponse;

      try {
        // Query Python Django REST Framework Backend directly
        const res = await fetch("/api/avatar", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            query: q,
            activeModuleSlug: moduleOverride || activeModuleSlug,
          }),
        });
        if (res.ok) {
          const payload = await res.json();
          ragResult = payload.data || queryOSIVaultBrain(q, language, moduleOverride || activeModuleSlug);
        } else {
          ragResult = queryOSIVaultBrain(q, language, moduleOverride || activeModuleSlug);
        }
      } catch {
        ragResult = queryOSIVaultBrain(q, language, moduleOverride || activeModuleSlug);
      }

      if (ragResult.matchedModuleSlug) {
        setActiveModuleSlug(ragResult.matchedModuleSlug);
        setActiveChapterIdx(0);
      }

      const avatarMsg: ChatMessage = {
        id: `a-${Date.now() + 1}`,
        sender: "avatar",
        text: ragResult.answerMarkdown,
        response: ragResult,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, avatarMsg]);
      speakText(ragResult.spokenText);
    },
    [language, activeModuleSlug, setActiveModuleSlug, speakText]
  );

  useEffect(() => {
    if (pendingQuery) {
      handleAskQuery(pendingQuery.text, pendingQuery.moduleSlug);
      clearPendingQuery();
    }
  }, [pendingQuery, handleAskQuery, clearPendingQuery]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const handleSelectModuleToTeach = (slug: string) => {
    setActiveModuleSlug(slug);
    setActiveChapterIdx(0);
    const mod = OSIVAULT_MODULES.find((m) => m.slug === slug);
    if (!mod) return;

    const userPrompt = `Explain ${mod.namespace} (${mod.shortTitle}) architecture, APIs, and tests.`;
    const res = buildModuleDeepExplainResponse(mod, language);

    setMessages((prev) => [
      ...prev,
      {
        id: `u-mod-${Date.now()}`,
        sender: "user",
        text: userPrompt,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
      {
        id: `a-mod-${Date.now() + 1}`,
        sender: "avatar",
        text: res.answerMarkdown,
        response: res,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);

    speakText(res.spokenText);
  };

  const toggleMicInput = () => {
    if (typeof window === "undefined") return;
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition;

    if (!SpeechRec) {
      alert("Speech Recognition is supported in Chrome / Edge browsers.");
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    stopSpeech();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition = new (SpeechRec as any)();
    recognition.lang = "en-IN";
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setIsListening(false);
      if (transcript) {
        handleAskQuery(transcript);
      }
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  const currentTaughtModule = OSIVAULT_MODULES.find((m) => m.slug === activeModuleSlug);

  return (
    <>
      {/* Floating Launcher Button (Bottom-Right) */}
      {!isOpen && (
        <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2">
          <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border-2 border-indigo-200 text-xs font-mono font-bold text-indigo-700 shadow-lg backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-pink-500 animate-pulse" />
            <span>Ask ARIA • AI Architecture Voice Guide</span>
          </div>

          <button
            onClick={() => {
              setIsOpen(true);
              if (!hasGreetedRef.current) {
                hasGreetedRef.current = true;
                setTimeout(() => {
                  speakText(
                    "Hello and welcome to OSIVault! I am ARIA, your Chief AI Security Architect. Click any of the eight modules above or ask me any question, and I will walk you through our zero-trust and post-quantum cryptographic implementation!"
                  );
                }, 250);
              }
            }}
            className="group relative flex items-center gap-2.5 sm:gap-3.5 px-3 py-2 sm:px-4 sm:py-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white font-semibold shadow-2xl shadow-indigo-500/30 hover:scale-105 transition-all duration-200 border-2 border-white/40"
          >
            <div className="relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-slate-950 border-2 border-cyan-400 shadow-md shrink-0">
              <Sparkles className="w-6 h-6 text-cyan-300 animate-pulse" />
              <span className="absolute bottom-0.5 right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-950 animate-ping" />
            </div>
            <div className="text-left pr-1">
              <div className="text-[11px] font-mono uppercase tracking-wider text-cyan-200 flex items-center gap-1.5 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-ping" />
                ARIA • 3D Character AI
              </div>
              <div className="text-sm font-black text-white">Talk to ARIA (3D AI)</div>
            </div>
          </button>
        </div>
      )}

      {/* Expanded 3D AI Avatar & Doc Explainer Drawer */}
      {isOpen && (
        <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[460px] md:w-[500px] bg-slate-950/95 backdrop-blur-2xl border-l border-indigo-500/30 shadow-2xl flex flex-col">
          {/* Top Header */}
          <div className="p-3.5 border-b border-slate-800 flex items-center justify-between bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-slate-900 border-2 border-cyan-400 flex items-center justify-center shrink-0 shadow-lg">
                <Sparkles className="w-5 h-5 text-cyan-300" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  ARIA — 3D Executive AI Architect
                  <span className="px-2 py-0.5 text-[10px] font-mono rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    72 Blendshapes
                  </span>
                </h3>
                <p className="text-[11px] text-slate-300 font-mono">
                  Real 3D Rigged WebGL &bull; Natural Lip-Sync &bull; Zero API Keys
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {/* 1-Click Live Speech & Lip-Sync Demo Button */}
              <button
                onClick={() => {
                  if (isSpeaking) {
                    stopSpeech();
                  } else {
                    speakText(
                      "Hello! I am ARIA, your OSIVault 3D AI Security Architect. I protect your applications with eight zero-trust defense modules, from AES 256 field encryption and tamper-evident audit chains to post-quantum hybrid signatures. Ask me about any module!"
                    );
                  }
                }}
                className={`px-2.5 py-1.5 rounded-xl border text-xs font-mono font-bold flex items-center gap-1 transition ${
                  isSpeaking
                    ? "bg-rose-500/20 border-rose-400/50 text-rose-300"
                    : "bg-gradient-to-r from-emerald-500/25 to-cyan-500/25 border-emerald-400/50 text-emerald-300 hover:bg-emerald-500/35"
                }`}
                title="Test Live 3D Character Speech, Blinking & Lip-Sync"
              >
                {isSpeaking ? (
                  <>
                    <Square className="w-3 h-3 fill-current" />
                    Stop
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 fill-current" />
                    Speak
                  </>
                )}
              </button>

              {/* Mute / Unmute TTS */}
              <button
                onClick={() => {
                  if (voiceEnabled) stopSpeech();
                  setVoiceEnabled(!voiceEnabled);
                }}
                className={`p-2 rounded-xl border transition ${
                  voiceEnabled
                    ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                    : "bg-slate-800 border-slate-700 text-slate-400"
                }`}
                title={voiceEnabled ? "Voice Output On" : "Voice Output Muted"}
              >
                {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              <button
                onClick={() => {
                  stopSpeech();
                  setIsOpen(false);
                }}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* AI Presenter Stage: Photorealistic Real Human AI or 3D WebGL */}
          <div className="p-3 border-b border-slate-800 bg-slate-900/50">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1 p-0.5 rounded-xl bg-slate-950 border border-slate-800">
                <button
                  onClick={() => setAgentViewMode("photoreal")}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition ${
                    agentViewMode === "photoreal"
                      ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-black shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Real Human
                </button>
                <button
                  onClick={() => setAgentViewMode("3d")}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition ${
                    agentViewMode === "3d"
                      ? "bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-black shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  3D Mesh Rig
                </button>
              </div>

              <span className="text-[10px] font-mono text-cyan-300 font-bold">
                {agentViewMode === "photoreal" ? "Real Human Neural AI" : "3D Mesh WebGL"}
              </span>
            </div>

            <div className="h-[320px]">
              {agentViewMode === "photoreal" ? (
                <RealHumanPresenter
                  isSpeaking={isSpeaking}
                  currentWord={currentWord}
                  mood={isSpeaking ? "speaking" : isListening ? "listening" : "idle"}
                  framingMode="portrait"
                />
              ) : (
                <Avatar3DCanvas
                  isSpeaking={isSpeaking}
                  currentWord={currentWord}
                  mood={isSpeaking ? "speaking" : isListening ? "listening" : "idle"}
                />
              )}
            </div>

            {/* Audio Narration Controls + 1-Click Module Teacher Bar */}
            <div className="mt-3">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-mono text-cyan-300 flex items-center gap-1 font-semibold">
                  <BookOpen className="w-3.5 h-3.5" />
                  Click Any Module for Full Architectural Walkthrough:
                </span>
                {isSpeaking && (
                  <button
                    onClick={stopSpeech}
                    className="px-2.5 py-0.5 rounded-lg bg-rose-500/25 border border-rose-400/50 text-rose-200 text-[10px] font-mono font-bold flex items-center gap-1"
                  >
                    <Square className="w-2.5 h-2.5 fill-current" /> Stop Voice
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {OSIVAULT_MODULES.map((mod) => (
                  <button
                    key={mod.slug}
                    onClick={() => handleSelectModuleToTeach(mod.slug)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition flex items-center gap-1 ${
                      activeModuleSlug === mod.slug
                        ? "bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold shadow"
                        : "bg-slate-900 border border-slate-800 text-slate-300 hover:border-cyan-500/50"
                    }`}
                  >
                    <Play className="w-2.5 h-2.5 text-cyan-300" />
                    .{mod.slug}
                  </button>
                ))}
              </div>

              {/* Chapter-by-Chapter Audio Player in Clear Indian English */}
              {currentTaughtModule && (
                <div className="mt-2.5 p-2.5 rounded-xl bg-slate-900/95 border border-cyan-500/30">
                  <div className="text-[11px] font-mono text-slate-300 mb-1.5 flex items-center justify-between">
                    <span>
                      Explaining:{" "}
                      <strong className="text-cyan-300">{currentTaughtModule.namespace}</strong>
                    </span>
                    <span className="text-[10px] text-emerald-400 font-bold">
                      3 Clear English Audio Chapters
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {currentTaughtModule.avatarChapters.map((ch, idx) => (
                      <button
                        key={ch.id}
                        onClick={() => {
                          setActiveChapterIdx(idx);
                          speakText(ch.speechEnglish);
                        }}
                        className={`p-1.5 rounded-lg text-[10px] font-mono text-left border transition truncate ${
                          activeChapterIdx === idx
                            ? "bg-emerald-500/25 border-emerald-400 text-emerald-200 font-bold"
                            : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                        }`}
                      >
                        Ch {idx + 1}: {ch.title.split("(")[0]}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Chat & Explanation Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[94%] rounded-2xl p-3.5 text-xs leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-indigo-600 to-cyan-600 text-white font-medium"
                      : "bg-slate-900/95 border border-slate-800 text-slate-200"
                  }`}
                >
                  <div className="whitespace-pre-line space-y-1.5">{msg.text}</div>

                  {msg.response?.codeSnippet && (
                    <div className="mt-3 rounded-xl bg-slate-950 border border-slate-800 p-2.5 font-mono text-[11px]">
                      <div className="flex items-center justify-between text-cyan-400 mb-1 pb-1 border-b border-slate-800">
                        <span className="flex items-center gap-1">
                          <Code2 className="w-3.5 h-3.5" /> {msg.response.codeSnippet.title}
                        </span>
                        <button
                          onClick={() => speakText(msg.response!.spokenText)}
                          className="text-[10px] text-emerald-400 hover:underline flex items-center gap-1"
                        >
                          <Volume2 className="w-3 h-3" /> Speak Again
                        </button>
                      </div>
                      <pre className="overflow-x-auto text-slate-300">
                        {msg.response.codeSnippet.code}
                      </pre>
                    </div>
                  )}

                  {msg.response && (
                    <div className="mt-3 pt-2.5 border-t border-slate-800/80 space-y-2">
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono text-slate-400">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>Verified Repo Source:</span>
                        {msg.response.sources.map((src) => (
                          <span
                            key={src}
                            className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-300"
                          >
                            {src}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {msg.response.suggestedFollowUps.map((f) => (
                          <button
                            key={f}
                            onClick={() => handleAskQuery(f)}
                            className="text-left px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-cyan-500/15 border border-slate-800 hover:border-cyan-500/40 text-[11px] text-cyan-300 transition"
                          >
                            &rarr; {f}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <span className="text-[10px] text-slate-500 mt-1 px-1 font-mono">
                  {msg.sender === "user" ? "You" : "ARIA (Executive AI)"} &bull; {msg.timestamp}
                </span>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Bottom Input & Voice Mic Bar */}
          <div className="p-3.5 border-t border-slate-800 bg-slate-900/90">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAskQuery(input);
              }}
              className="flex items-center gap-2"
            >
              <button
                type="button"
                onClick={toggleMicInput}
                className={`p-3 rounded-xl border transition shrink-0 ${
                  isListening
                    ? "bg-rose-500/30 border-rose-400 text-rose-300 animate-pulse"
                    : "bg-slate-800 hover:bg-slate-700 border-slate-700 text-cyan-300"
                }`}
                title="Speak your question via Microphone"
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything: 'What is OSIVault?' or 'Explain osivault.fields'..."
                className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
              />

              <button
                type="submit"
                className="p-3 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 text-white font-bold transition shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
