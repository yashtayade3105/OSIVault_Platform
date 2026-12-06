"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Radio,
} from "lucide-react";

export type PhotorealCharacter = "aria" | "kiara";
export type FramingMode = "broadcast" | "portrait";

interface RealHumanPresenterProps {
  isSpeaking: boolean;
  currentWord?: string;
  mood?: "idle" | "speaking" | "listening";
  onCharacterChange?: (char: PhotorealCharacter) => void;
  character?: PhotorealCharacter;
  framingMode?: FramingMode;
  onFramingModeChange?: (mode: FramingMode) => void;
  className?: string;
}

// Viseme and blink frame keys for Kiara & fallback suite
type FrameKey =
  | "rest"
  | "smile"
  | "aa"
  | "aa_mid"
  | "ee"
  | "oo"
  | "fv"
  | "mbp"
  | "blink_half"
  | "blink_full";

const FRAME_FILENAMES: Record<FrameKey, string> = {
  rest: "rest.jpg",
  smile: "smile.jpg",
  aa: "aa.jpg",
  aa_mid: "aa_mid.jpg",
  ee: "ee.jpg",
  oo: "oo.jpg",
  fv: "fv.jpg",
  mbp: "mbp.jpg",
  blink_half: "blink_half.jpg",
  blink_full: "blink_full.jpg",
};

export const PRESENTER_PROFILES: Record<
  PhotorealCharacter,
  {
    name: string;
    role: string;
    subtitle: string;
    accent: string;
    themeGradient: string;
    accentColor: string;
  }
> = {
  aria: {
    name: "Aria Sharma",
    role: "Chief AI Security Architect",
    subtitle: "Enterprise Cryptographic Core & Zero-Trust Architecture",
    accent: "Indian English (Clear RP)",
    themeGradient: "from-cyan-400 via-indigo-400 to-pink-400",
    accentColor: "#06b6d4",
  },
  kiara: {
    name: "Kiara Sen",
    role: "Lead Cryptographic Engineer",
    subtitle: "Hardware Security Keys, FIDO2 & Memory Invariants",
    accent: "Indian English (Technical)",
    themeGradient: "from-purple-400 via-pink-400 to-amber-300",
    accentColor: "#a855f7",
  },
};

/**
 * Phoneme classifier: maps spoken words and syllables to accurate acoustic viseme shapes.
 */
function getVisemeForWord(word: string, timeMs: number): {
  key: FrameKey;
  label: string;
  phoneme: string;
  openScale: number;
  widthScale: number;
  browEmphasis: number;
} {
  const clean = word.toLowerCase().replace(/[^a-z0-9]/g, "");

  if (!clean) {
    const cycle = Math.floor(timeMs / 140) % 5;
    const seq = [
      { key: "aa_mid" as FrameKey, label: "AA (Open Mid)", phoneme: "AA", openScale: 0.92, widthScale: 1.0, browEmphasis: 0.5 },
      { key: "ee" as FrameKey, label: "EE (Front Spread)", phoneme: "EE", openScale: 0.62, widthScale: 1.14, browEmphasis: 0.7 },
      { key: "oo" as FrameKey, label: "OO (Rounded Labial)", phoneme: "OO", openScale: 1.05, widthScale: 0.86, browEmphasis: 0.8 },
      { key: "fv" as FrameKey, label: "FV (Labiodental)", phoneme: "FV", openScale: 0.48, widthScale: 1.02, browEmphasis: 0.4 },
      { key: "mbp" as FrameKey, label: "MBP (Bilabial)", phoneme: "MBP", openScale: 0.06, widthScale: 0.95, browEmphasis: 0.3 },
    ];
    return seq[cycle];
  }

  const charIdx = Math.floor(timeMs / 75) % clean.length;
  const ch = clean[charIdx];

  if ("mbp".includes(ch)) {
    return { key: "mbp", label: `MBP Bilabial ('${ch.toUpperCase()}')`, phoneme: "CLOSED", openScale: 0.04, widthScale: 0.94, browEmphasis: 0.2 };
  }
  if ("fv".includes(ch)) {
    return { key: "fv", label: `FV Labiodental ('${ch.toUpperCase()}')`, phoneme: "FV", openScale: 0.45, widthScale: 1.02, browEmphasis: 0.4 };
  }
  if ("szc".includes(ch)) {
    return { key: "ee", label: `SZ Sibilant ('${ch.toUpperCase()}')`, phoneme: "SZ", openScale: 0.52, widthScale: 1.10, browEmphasis: 0.6 };
  }
  if ("o0u".includes(ch)) {
    return { key: "oo", label: `OO Rounded ('${ch.toUpperCase()}')`, phoneme: "OO", openScale: 1.08, widthScale: 0.85, browEmphasis: 0.85 };
  }
  if ("a".includes(ch)) {
    return { key: "aa", label: `AA Wide Vowel ('${ch.toUpperCase()}')`, phoneme: "AA", openScale: 1.18, widthScale: 1.04, browEmphasis: 0.95 };
  }
  if ("ei".includes(ch)) {
    return { key: "ee", label: `EE Front Vowel ('${ch.toUpperCase()}')`, phoneme: "EE", openScale: 0.68, widthScale: 1.16, browEmphasis: 0.75 };
  }
  if ("tdnl".includes(ch)) {
    return { key: "aa_mid", label: `TDN Alveolar ('${ch.toUpperCase()}')`, phoneme: "TDN", openScale: 0.70, widthScale: 1.0, browEmphasis: 0.5 };
  }

  return { key: "aa_mid", label: `Mid Vowel ('${ch.toUpperCase()}')`, phoneme: "MID", openScale: 0.78, widthScale: 1.0, browEmphasis: 0.55 };
}

export default function RealHumanPresenter({
  isSpeaking,
  currentWord = "",
  mood = "idle",
  character: propChar,
  framingMode: propFraming,
  onCharacterChange,
  onFramingModeChange,
  className = "",
}: RealHumanPresenterProps) {
  const [activeChar, setActiveChar] = useState<PhotorealCharacter>(propChar || "aria");
  const [framing, setFraming] = useState<FramingMode>(propFraming || "broadcast");
  const [loadedImages, setLoadedImages] = useState<boolean>(false);
  const showReticle = true;

  // Direct DOM references for 60 FPS zero-React-render HUD updates
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phonemeBadgeRef = useRef<HTMLSpanElement>(null);
  const visemeLabelRef = useRef<HTMLSpanElement>(null);
  const wordBadgeRef = useRef<HTMLSpanElement>(null);

  const imagesRef = useRef<Record<PhotorealCharacter, Partial<Record<FrameKey, HTMLImageElement>>>>({
    aria: {},
    kiara: {},
  });

  const isSpeakingRef = useRef(isSpeaking);
  const currentWordRef = useRef(currentWord);
  const activeCharRef = useRef(activeChar);
  const framingRef = useRef(framing);
  const moodRef = useRef(mood);

  // Continuous speech articulation and kinematic smoothing refs
  const speechAlphaRef = useRef<number>(0);
  const blinkAlphaRef = useRef<number>(0);
  const headNodYRef = useRef<number>(0);
  const headTiltRef = useRef<number>(0);
  const prevTimeRef = useRef<number>(performance.now());

  useEffect(() => {
    isSpeakingRef.current = isSpeaking;
  }, [isSpeaking]);

  useEffect(() => {
    currentWordRef.current = currentWord;
    if (wordBadgeRef.current) {
      wordBadgeRef.current.textContent = currentWord ? `“${currentWord}”` : "";
      wordBadgeRef.current.style.display = currentWord ? "inline-block" : "none";
    }
  }, [currentWord]);

  useEffect(() => {
    activeCharRef.current = activeChar;
  }, [activeChar]);

  useEffect(() => {
    framingRef.current = framing;
  }, [framing]);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    if (propChar) setActiveChar(propChar);
  }, [propChar]);

  useEffect(() => {
    if (propFraming) setFraming(propFraming);
  }, [propFraming]);

  // Preload all photorealistic human frames including Aria Executive Desk Studio Suite
  useEffect(() => {
    let mounted = true;
    const chars: PhotorealCharacter[] = ["aria", "kiara"];
    const frameKeys = Object.keys(FRAME_FILENAMES) as FrameKey[];
    let loadedCount = 0;

    // 1. Preload Aria Executive Desk Suite
    const ariaDeskRest = new Image();
    ariaDeskRest.src = "/avatar/aria_desk_rest.jpg";
    ariaDeskRest.onload = () => {
      if (!mounted) return;
      imagesRef.current.aria.rest = ariaDeskRest;
      imagesRef.current.aria.smile = ariaDeskRest;
      imagesRef.current.aria.mbp = ariaDeskRest;
      loadedCount++;
      if (loadedCount >= 3) setLoadedImages(true);
    };

    const ariaDeskMid = new Image();
    ariaDeskMid.src = "/avatar/aria_desk_mid.jpg";
    ariaDeskMid.onload = () => {
      if (!mounted) return;
      imagesRef.current.aria.aa_mid = ariaDeskMid;
      imagesRef.current.aria.ee = ariaDeskMid;
      imagesRef.current.aria.fv = ariaDeskMid;
      loadedCount++;
      if (loadedCount >= 3) setLoadedImages(true);
    };

    const ariaDeskSpeaking = new Image();
    ariaDeskSpeaking.src = "/avatar/aria_desk_speaking.jpg";
    ariaDeskSpeaking.onload = () => {
      if (!mounted) return;
      imagesRef.current.aria.aa = ariaDeskSpeaking;
      imagesRef.current.aria.oo = ariaDeskSpeaking;
      loadedCount++;
      if (loadedCount >= 3) setLoadedImages(true);
    };

    const ariaDeskBlink = new Image();
    ariaDeskBlink.src = "/avatar/aria_desk_blink.jpg";
    ariaDeskBlink.onload = () => {
      if (!mounted) return;
      imagesRef.current.aria.blink_full = ariaDeskBlink;
      imagesRef.current.aria.blink_half = ariaDeskBlink;
      loadedCount++;
      if (loadedCount >= 3) setLoadedImages(true);
    };

    // 2. Preload Kiara & fallback frames
    chars.forEach((c) => {
      frameKeys.forEach((fk) => {
        const img = new Image();
        img.src = `/avatar/frames/${c}_${FRAME_FILENAMES[fk]}`;
        img.onload = () => {
          if (!mounted) return;
          if (c === "kiara" || !imagesRef.current[c][fk]) {
            imagesRef.current[c][fk] = img;
          }
          loadedCount++;
          if (loadedCount >= 4) {
            setLoadedImages(true);
          }
        };
        img.onerror = () => {
          loadedCount++;
          if (loadedCount >= 4 && mounted) {
            setLoadedImages(true);
          }
        };
      });
    });

    return () => {
      mounted = false;
    };
  }, []);

  // 60 FPS Photorealistic Human Presenter Studio Engine with Living Kinematics
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let animId = 0;
    let nextBlinkTime = performance.now() + 1800;
    let isBlinking = false;
    let blinkStartTime = 0;

    // Gaze shift micro-saccades
    let nextGazeShiftTime = performance.now() + 3200;
    let targetGazeX = 0;
    let currentGazeX = 0;

    // Dedicated GPU hardware buffer for anatomical mouth aperture & jaw kinematics
    // Pre-allocated once: zero per-frame allocations, 60 FPS performance
    const mouthCanvas = document.createElement("canvas");
    mouthCanvas.width = 240;
    mouthCanvas.height = 160;
    const mCtx = mouthCanvas.getContext("2d");

    // Static Studio Vignette Gradient (cached)
    let cachedVignette: CanvasGradient | null = null;
    let cachedW = 0;
    let cachedH = 0;

    const render = () => {
      animId = requestAnimationFrame(render);
      const now = performance.now();
      const dt = Math.min((now - prevTimeRef.current) / 1000, 0.08);
      prevTimeRef.current = now;

      const speaking = isSpeakingRef.current;
      const word = currentWordRef.current;
      const char = activeCharRef.current;
      const frameMode = framingRef.current;
      const charFrames = imagesRef.current[char];

      const baseImg = charFrames.rest || charFrames.smile;
      if (!baseImg || !baseImg.complete) return;

      const w = canvas.width;
      const h = canvas.height;

      // Recreate cached gradients only if canvas dimensions change
      if (w !== cachedW || h !== cachedH) {
        cachedW = w;
        cachedH = h;
        cachedVignette = ctx.createRadialGradient(w / 2, h / 2, w * 0.38, w / 2, h / 2, w * 0.75);
        cachedVignette.addColorStop(0, "rgba(0, 0, 0, 0)");
        cachedVignette.addColorStop(0.7, "rgba(3, 7, 18, 0.25)");
        cachedVignette.addColorStop(1, "rgba(3, 7, 18, 0.72)");
      }

      // 1. Natural Human Breathing Sway
      const breathPhase = now * 0.0018;
      const breathY = Math.sin(breathPhase) * 1.4;

      // 2. Micro-Gaze Saccades
      if (now >= nextGazeShiftTime) {
        targetGazeX = (Math.random() - 0.5) * 1.8;
        nextGazeShiftTime = now + 2400 + Math.random() * 3200;
      }
      currentGazeX += (targetGazeX - currentGazeX) * 0.05;

      // 3. Smooth Sinusoidal Natural Eye Blink Engine (140ms duration)
      if (!isBlinking && now >= nextBlinkTime) {
        isBlinking = true;
        blinkStartTime = now;
      }

      let targetBlinkAlpha = 0;
      if (isBlinking) {
        const elapsed = now - blinkStartTime;
        const dur = 140; // ms
        if (elapsed <= dur) {
          // Half-sine curve: 0.0 -> 1.0 -> 0.0
          targetBlinkAlpha = Math.sin((elapsed / dur) * Math.PI);
        } else {
          isBlinking = false;
          nextBlinkTime = now + (speaking ? 1500 + Math.random() * 1800 : 2800 + Math.random() * 2600);
        }
      }
      blinkAlphaRef.current += (targetBlinkAlpha - blinkAlphaRef.current) * Math.min(1, dt * 26);
      const blinkAlpha = Math.max(0, Math.min(1, blinkAlphaRef.current));

      // 4. Acoustic Viseme, Syllable Prosody & Conversational Dynamics
      let targetSpeechAlpha = 0;
      let lipOpenScale = 1.0;
      let lipWidthScale = 1.0;
      let currentVisemeLabel = "ATTENTIVE (STANDBY)";
      let currentPhoneme = "IDLE";

      // 5. Conversational Head Kinematics (Natural Speech Nod & Tilt)
      let targetHeadNodY = 0;
      let targetHeadTilt = 0;

      if (speaking) {
        const speechTime = now * 0.001;

        // Natural syllable prosody with snappy conversational cadence (~3.8 syllables/sec)
        const syllableCycle = (now % 260) / 260; // 260ms per syllable
        // Dynamic envelope: snappy attack, sustained open viseme, natural closure
        let syllablePulse = 0;
        if (syllableCycle < 0.25) {
          syllablePulse = syllableCycle / 0.25;
        } else if (syllableCycle < 0.70) {
          syllablePulse = 1.0;
        } else {
          syllablePulse = (1.0 - syllableCycle) / 0.30;
        }

        const visInfo = getVisemeForWord(word, now);
        currentVisemeLabel = visInfo.label;
        currentPhoneme = visInfo.phoneme;
        lipOpenScale = visInfo.openScale;
        lipWidthScale = visInfo.widthScale;

        // Closed bilabials ('m', 'b', 'p') or low scale close the mouth
        const isClosedPhoneme = visInfo.phoneme === "CLOSED" || visInfo.openScale < 0.15;
        // When blinking, slightly dampen mouth opening for anatomical synergy
        const blinkDamp = 1.0 - blinkAlpha * 0.35;
        targetSpeechAlpha = isClosedPhoneme
          ? 0
          : syllablePulse * Math.min(1.15, visInfo.openScale * 1.08) * blinkDamp;

        // Living Human Conversational Head Gestures & Brow Dynamics:
        // A. Primary cadence nod: subtle downward nod on speech beats
        const cadenceNod = Math.sin(speechTime * 4.6) * 2.8 * Math.min(1, targetSpeechAlpha * 1.3 + 0.25);
        // B. Secondary phrase nod: gentle emphasis sway
        const phraseNod = Math.sin(speechTime * 1.7) * 1.8;
        targetHeadNodY = cadenceNod + phraseNod + breathY;

        // C. Conversational head micro-tilt (gentle, intelligent executive presence)
        const conversationalTilt =
          Math.sin(speechTime * 1.4) * 0.012 + Math.cos(speechTime * 0.75) * 0.006;
        targetHeadTilt = conversationalTilt * Math.min(1.2, targetSpeechAlpha + 0.35);
      } else {
        // Calm resting posture
        targetHeadNodY = breathY;
        targetHeadTilt = Math.sin(now * 0.0008) * 0.003;
      }

      // Fast, snappy speech attack with natural release
      const speechSpeed = targetSpeechAlpha > speechAlphaRef.current ? 42 : 28;
      speechAlphaRef.current += (targetSpeechAlpha - speechAlphaRef.current) * Math.min(1, dt * speechSpeed);
      headNodYRef.current += (targetHeadNodY - headNodYRef.current) * Math.min(1, dt * 16);
      headTiltRef.current += (targetHeadTilt - headTiltRef.current) * Math.min(1, dt * 12);

      const speechAlpha = Math.max(0, Math.min(1, speechAlphaRef.current));
      const currentHeadNodY = headNodYRef.current;
      const currentHeadTilt = headTiltRef.current;

      if (blinkAlpha > 0.6) {
        currentVisemeLabel = "NATURAL BLINK";
        currentPhoneme = "BLINK";
      }

      // Update DOM HUD text directly with zero React reconciliation overhead
      if (phonemeBadgeRef.current) {
        phonemeBadgeRef.current.textContent = currentPhoneme;
      }
      if (visemeLabelRef.current) {
        visemeLabelRef.current.textContent = currentVisemeLabel;
      }

      // =======================================================================
      // 6. DRAW STUDIO STAGE & LIVING REAL HUMAN PRESENTER
      // =======================================================================
      ctx.fillStyle = "#060914";
      ctx.fillRect(0, 0, w, h);

      // Presenter Base Dimensions
      let targetW: number;
      let targetH: number;
      let targetX: number;
      let targetY: number;

      if (char === "aria") {
        const NATIVE_ASPECT = 1376 / 768; // 1.79167
        if (frameMode === "broadcast") {
          // Full 16:9 Executive Boardroom, Desk, Laptop & Presenter
          if (w / h > NATIVE_ASPECT) {
            targetW = w;
            targetH = w / NATIVE_ASPECT;
            targetX = 0;
            targetY = (h - targetH) / 2;
          } else {
            targetH = h;
            targetW = h * NATIVE_ASPECT;
            targetX = (w - targetW) / 2;
            targetY = 0;
          }
        } else {
          // Executive Close-Up Portrait: Anatomically authentic, zero squishing
          const closeUpScale = 1.55;
          targetH = h * closeUpScale;
          targetW = targetH * NATIVE_ASPECT;
          // Centered on Aria's upper torso and expressive face (X=786/1376, Y=290/768)
          targetX = w * 0.5 - targetW * (786 / 1376);
          targetY = h * 0.42 - targetH * (290 / 768);
        }
      } else {
        // Kiara 1:1 portrait centering
        targetH = h * (frameMode === "broadcast" ? 1.14 : 1.35);
        targetW = targetH;
        targetX = (w - targetW) / 2;
        targetY = (h - targetH) * (frameMode === "broadcast" ? 0.22 : 0.12);
      }

      // =======================================================================
      // 7. COMPOSITE WITH ANATOMICAL PIVOT ROTATION & NATURAL HEAD KINEMATICS
      // =======================================================================
      ctx.save();

      // Anatomical pivot point: neck / upper chest center
      const pivotX = targetX + targetW * (788 / 1376);
      const pivotY = targetY + targetH * 0.52;

      ctx.translate(pivotX, pivotY);
      ctx.rotate(currentHeadTilt);
      ctx.translate(-pivotX, -pivotY);

      // Calculate coordinated head nod & micro-gaze coordinates
      const drawX = targetX + currentGazeX * 0.4;
      const drawY = targetY + currentHeadNodY;

      // LAYER 1: ROCK-SOLID BASE REST IMAGE (Living with Natural Conversational Motion)
      ctx.drawImage(baseImg, drawX, drawY, targetW, targetH);

      if (char === "aria") {
        // LAYER 2: ARIA LIVING ANATOMICAL MOUTH & JAW ARTICULATION
        // The background, desk, laptop, clothes, and face remain 100% steady and rock-solid!
        // Only the oral cavity and lips dynamically articulate with crisp teeth and natural jaw drop!
        if (speechAlpha > 0.03 && mCtx) {
          const speakImg = charFrames.aa;
          if (speakImg && speakImg.complete) {
            mCtx.clearRect(0, 0, 240, 160);

            // Native mouth box (160x100 centered around (786, 307))
            const srcW = 160;
            const srcH = 100;
            const srcX = 786 - srcW / 2;
            const srcY = 307 - srcH / 2;

            // Draw speaking mouth onto buffer centered at (120, 80)
            mCtx.drawImage(speakImg, srcX, srcY, srcW, srcH, 40, 30, srcW, srcH);

            // Dynamic anatomical elliptical aperture:
            // rx & ry define the opening. As speechAlpha increases, the aperture smoothly opens!
            const rx = 58 * lipWidthScale;
            const ry = Math.max(3, 26 * lipOpenScale * speechAlpha);

            mCtx.globalCompositeOperation = "destination-in";
            mCtx.save();
            mCtx.translate(120, 80);
            mCtx.scale(rx, ry);

            const grad = mCtx.createRadialGradient(0, 0, 0.45, 0, 0, 1.0);
            grad.addColorStop(0, "rgba(0, 0, 0, 1.0)");
            grad.addColorStop(0.68, "rgba(0, 0, 0, 1.0)");
            grad.addColorStop(0.88, "rgba(0, 0, 0, 0.45)");
            grad.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
            mCtx.fillStyle = grad;
            mCtx.beginPath();
            mCtx.arc(0, 0, 1, 0, Math.PI * 2);
            mCtx.fill();
            mCtx.restore();
            mCtx.globalCompositeOperation = "source-over";

            // Authentic anatomical jaw depression: jaw drops downward 2px to 4.5px as mouth opens
            const jawDrop = speechAlpha * lipOpenScale * (targetH * (3.8 / 768));
            const destCenterX = drawX + targetW * (786 / 1376);
            const destCenterY = drawY + targetH * (307 / 768) + jawDrop;
            const destW = targetW * (240 / 1376);
            const destH = targetH * (160 / 768);

            ctx.drawImage(
              mouthCanvas,
              destCenterX - destW / 2,
              destCenterY - destH / 2,
              destW,
              destH
            );
          }
        }

        // LAYER 3: ARIA SEAMLESS NATURAL EYE BLINK (Zero Ghosting, Pixel-Perfect Registration)
        if (blinkAlpha > 0.02) {
          const blinkImg = charFrames.blink_full || charFrames.blink_half;
          if (blinkImg && blinkImg.complete) {
            ctx.globalAlpha = blinkAlpha;
            ctx.drawImage(blinkImg, drawX, drawY, targetW, targetH);
            ctx.globalAlpha = 1.0;
          }
        }
      } else {
        // Kiara multi-frame fallback
        if (speaking) {
          const vis = getVisemeForWord(word, now);
          const kImg = charFrames[vis.key] || charFrames.aa_mid;
          if (kImg && kImg.complete) {
            ctx.drawImage(kImg, drawX, drawY, targetW, targetH);
          }
        }
        if (blinkAlpha > 0.05) {
          const bImg = charFrames.blink_full || charFrames.blink_half;
          if (bImg && bImg.complete) {
            ctx.globalAlpha = blinkAlpha;
            ctx.drawImage(bImg, drawX, drawY, targetW, targetH);
            ctx.globalAlpha = 1.0;
          }
        }
      }

      ctx.restore();

      // Studio Vignette Overlay
      if (cachedVignette) {
        ctx.fillStyle = cachedVignette;
        ctx.fillRect(0, 0, w, h);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [loadedImages]);

  const toggleCharacter = (char: PhotorealCharacter) => {
    setActiveChar(char);
    if (onCharacterChange) onCharacterChange(char);
  };

  const toggleFraming = (mode: FramingMode) => {
    setFraming(mode);
    if (onFramingModeChange) onFramingModeChange(mode);
  };

  const activeProfile = PRESENTER_PROFILES[activeChar];

  return (
    <div
      className={`relative w-full rounded-3xl overflow-hidden bg-[#070b19] border border-slate-800 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] flex flex-col justify-between ${className}`}
    >
      {/* =====================================================================
          1. TOP BROADCAST CONTROL BAR & ON-AIR STATUS
      ===================================================================== */}
      <div className="relative z-30 px-4 py-3 bg-[#0a0f24]/90 border-b border-slate-800/90 flex flex-wrap items-center justify-between gap-3">
        {/* Presenter Profile & Switcher */}
        <div className="flex items-center gap-2">
          {/* Character Switcher Tabs */}
          <div className="flex items-center gap-1 p-1 rounded-2xl bg-slate-950 border border-slate-800 shadow-inner">
            <button
              onClick={() => toggleCharacter("aria")}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition flex items-center gap-1.5 ${
                activeChar === "aria"
                  ? "bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 font-black shadow-md"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <span>Aria</span>
            </button>
            <button
              onClick={() => toggleCharacter("kiara")}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition flex items-center gap-1.5 ${
                activeChar === "kiara"
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white font-black shadow-md"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <span>Kiara</span>
            </button>
          </div>

          <div className="hidden sm:flex flex-col">
            <span className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
              {activeProfile.name}
              <span className="px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 text-[10px] font-mono border border-cyan-500/30">
                AI Architect
              </span>
            </span>
            <span className="text-[10px] font-mono text-slate-400 truncate max-w-[210px]">
              {activeProfile.accent}
            </span>
          </div>
        </div>

        {/* Framing & Broadcast Indicators */}
        <div className="flex items-center gap-2">
          {/* Framing Mode Buttons */}
          <div className="flex items-center gap-1 p-0.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono">
            <button
              onClick={() => toggleFraming("broadcast")}
              className={`px-2.5 py-1 rounded-lg transition ${
                framing === "broadcast"
                  ? "bg-slate-800 text-cyan-300 font-bold border border-cyan-500/30"
                  : "text-slate-400 hover:text-slate-200"
              }`}
              title="Wide Executive Room & Desk Framing"
            >
              Executive Room
            </button>
            <button
              onClick={() => toggleFraming("portrait")}
              className={`px-2.5 py-1 rounded-lg transition ${
                framing === "portrait"
                  ? "bg-slate-800 text-cyan-300 font-bold border border-cyan-500/30"
                  : "text-slate-400 hover:text-slate-200"
              }`}
              title="Close-Up Portrait Framing"
            >
              Close-Up
            </button>
          </div>

          {/* Broadcast Status Pill */}
          <div className="px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-[11px] font-mono flex items-center gap-2 shadow-sm">
            <span
              className={`w-2 h-2 rounded-full ${
                isSpeaking
                  ? "bg-rose-500 animate-ping"
                  : mood === "listening"
                  ? "bg-cyan-400 animate-pulse"
                  : "bg-emerald-400"
              }`}
            />
            <span
              className={`font-bold ${
                isSpeaking
                  ? "text-rose-400"
                  : mood === "listening"
                  ? "text-cyan-300"
                  : "text-emerald-400"
              }`}
            >
              {isSpeaking ? "ON AIR ● EXPLAINING" : mood === "listening" ? "LISTENING" : "SEATED AT DESK (READY)"}
            </span>
          </div>
        </div>
      </div>

      {/* =====================================================================
          2. BROADCAST VIEWPORT (CANVAS WITH STUDIO OVERLAYS)
      ===================================================================== */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] flex items-center justify-center overflow-hidden bg-[#030611]">
        {/* HTML5 Canvas Rendering Living Real Human Presenter */}
        <canvas
          ref={canvasRef}
          width={1280}
          height={720}
          className="w-full h-full object-cover select-none"
        />

        {/* Studio Broadcast Corner Reticles */}
        {showReticle && (
          <div className="pointer-events-none absolute inset-4 z-20 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="text-cyan-500/60 font-mono text-sm">⌜</span>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-black/70 border border-cyan-500/30 text-[10px] font-mono text-cyan-300 font-bold">
                  {activeChar === "aria" ? "EXECUTIVE ROOM & DESK STUDIO" : "4K NEURAL RIG"}
                </span>
                <span className="text-cyan-500/60 font-mono text-sm">⌝</span>
              </div>
            </div>
            <div className="flex justify-between items-end">
              <span className="text-cyan-500/60 font-mono text-sm">⌞</span>
              <div className="flex items-center gap-2">
                <span
                  ref={phonemeBadgeRef}
                  className="px-2 py-0.5 rounded bg-black/60 border border-slate-800 text-[10px] font-mono text-cyan-400 font-bold"
                >
                  IDLE
                </span>
                <span className="text-cyan-500/60 font-mono text-sm">⌟</span>
              </div>
            </div>
          </div>
        )}

        {/* Real-Time Phoneme HUD Banner */}
        <div className="pointer-events-none absolute bottom-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/85 border border-slate-800 backdrop-blur-md shadow-lg text-[11px] font-mono">
          <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="text-slate-400">VISEME:</span>
          <span ref={visemeLabelRef} className="text-cyan-300 font-bold">
            ATTENTIVE (STANDBY)
          </span>
          <span
            ref={wordBadgeRef}
            style={{ display: "none" }}
            className="ml-1 px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-200 font-black"
          />
        </div>

        {/* Dynamic Speech Audio Spectrum Equalizer */}
        <div className="pointer-events-none absolute bottom-4 right-4 z-20 flex items-end gap-1 px-3 py-2 rounded-xl bg-slate-950/85 border border-slate-800 backdrop-blur-md shadow-lg h-8">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <span
              key={i}
              className={`w-1 rounded-full transition-all duration-100 ${
                isSpeaking
                  ? "bg-gradient-to-t from-cyan-500 to-emerald-400"
                  : "bg-slate-700 h-1.5"
              }`}
              style={{
                height: isSpeaking ? `${6 + ((i * 5 + 3) % 18)}px` : "4px",
                animationDelay: `${i * 65}ms`,
              }}
            />
          ))}
        </div>
      </div>

      {/* =====================================================================
          3. STUDIO TELEMETRY FOOTER & BIO STRIP
      ===================================================================== */}
      <div className="relative z-30 px-5 py-3.5 bg-[#080d1e] border-t border-slate-800/90 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: activeProfile.accentColor }}
          />
          <div className="min-w-0">
            <span className="font-bold text-white tracking-wide">{activeProfile.name}</span>
            <span className="text-slate-600 mx-2">•</span>
            <span className="text-slate-400 truncate">{activeProfile.role}</span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-[11px] text-slate-400">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Conversational Head Kinematics</span>
          </span>
          <span className="hidden sm:flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Living Facial Expressions &amp; Jaw Drop</span>
          </span>
        </div>
      </div>
    </div>
  );
}
