"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Sparkles, Eye, Loader2, Monitor, ShieldCheck } from "lucide-react";

export type VisemeType =
  | "REST"
  | "viseme_aa"
  | "viseme_E"
  | "viseme_I"
  | "viseme_O"
  | "viseme_U"
  | "viseme_PP"
  | "viseme_FF"
  | "viseme_SS"
  | "viseme_DD";

type AvatarModelId = "aria-3d" | "kiara-3d";
type CameraFraming = "room" | "portrait";

interface Avatar3DCanvasProps {
  isSpeaking: boolean;
  mood?: "idle" | "speaking" | "listening";
  currentWord?: string;
  defaultFraming?: CameraFraming;
}

const ALL_OCULUS_VISEMES = [
  "viseme_sil",
  "viseme_PP",
  "viseme_FF",
  "viseme_TH",
  "viseme_DD",
  "viseme_kk",
  "viseme_CH",
  "viseme_SS",
  "viseme_nn",
  "viseme_RR",
  "viseme_aa",
  "viseme_E",
  "viseme_I",
  "viseme_O",
  "viseme_U",
] as const;

/**
 * Maps the current spoken word and millisecond clock to exact 3D Oculus Viseme
 * MorphTarget weights + jawOpen + smile + brow lift for real 3D character lip-sync.
 */
function compute3DVisemeTargets(
  word: string,
  timeMs: number
): {
  viseme: string;
  weight: number;
  jawOpen: number;
  smile: number;
  browLift: number;
  tag: VisemeType;
} {
  // Natural human syllable cadence (~5.2 syllables/sec)
  const syllPhase = (timeMs % 185) / 185;
  const pulse = Math.pow(Math.sin(syllPhase * Math.PI), 0.7);

  const clean = word.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!clean) {
    const fallbackCycle = Math.floor(timeMs / 185) % 6;
    const seq: { v: string; j: number; tag: VisemeType }[] = [
      { v: "viseme_aa", j: 0.52, tag: "viseme_aa" },
      { v: "viseme_E", j: 0.36, tag: "viseme_E" },
      { v: "viseme_FF", j: 0.18, tag: "viseme_FF" },
      { v: "viseme_O", j: 0.46, tag: "viseme_O" },
      { v: "viseme_PP", j: 0.04, tag: "viseme_PP" },
      { v: "viseme_I", j: 0.32, tag: "viseme_I" },
    ];
    const item = seq[fallbackCycle];
    return {
      viseme: item.v,
      weight: 0.35 + 0.65 * pulse,
      jawOpen: item.j * (0.3 + 0.7 * pulse),
      smile: 0.38,
      browLift: 0.25 + 0.25 * pulse,
      tag: item.tag,
    };
  }

  const charIdx = Math.floor(timeMs / 85) % clean.length;
  const ch = clean[charIdx];

  if ("mbp".includes(ch)) {
    return {
      viseme: "viseme_PP",
      weight: 0.9,
      jawOpen: 0.02,
      smile: 0.36,
      browLift: 0.18,
      tag: "viseme_PP",
    };
  }
  if ("fv".includes(ch)) {
    return {
      viseme: "viseme_FF",
      weight: 0.85,
      jawOpen: 0.14 * pulse,
      smile: 0.4,
      browLift: 0.22,
      tag: "viseme_FF",
    };
  }
  if ("szc".includes(ch)) {
    return {
      viseme: "viseme_SS",
      weight: 0.8,
      jawOpen: 0.18 * pulse,
      smile: 0.48,
      browLift: 0.25,
      tag: "viseme_SS",
    };
  }
  if ("tdnlr".includes(ch)) {
    return {
      viseme: "viseme_DD",
      weight: 0.78,
      jawOpen: 0.28 * (0.4 + 0.6 * pulse),
      smile: 0.42,
      browLift: 0.28,
      tag: "viseme_DD",
    };
  }
  if ("o0".includes(ch)) {
    return {
      viseme: "viseme_O",
      weight: 0.88 * (0.45 + 0.55 * pulse),
      jawOpen: 0.48 * (0.4 + 0.6 * pulse),
      smile: 0.18,
      browLift: 0.38,
      tag: "viseme_O",
    };
  }
  if ("uqw".includes(ch)) {
    return {
      viseme: "viseme_U",
      weight: 0.85 * (0.45 + 0.55 * pulse),
      jawOpen: 0.34 * (0.4 + 0.6 * pulse),
      smile: 0.16,
      browLift: 0.32,
      tag: "viseme_U",
    };
  }
  if ("a".includes(ch)) {
    return {
      viseme: "viseme_aa",
      weight: 0.92 * (0.4 + 0.6 * pulse),
      jawOpen: 0.56 * (0.35 + 0.65 * pulse),
      smile: 0.42,
      browLift: 0.45,
      tag: "viseme_aa",
    };
  }
  if ("e".includes(ch)) {
    return {
      viseme: "viseme_E",
      weight: 0.86 * (0.4 + 0.6 * pulse),
      jawOpen: 0.38 * (0.35 + 0.65 * pulse),
      smile: 0.55,
      browLift: 0.36,
      tag: "viseme_E",
    };
  }
  if ("iy".includes(ch)) {
    return {
      viseme: "viseme_I",
      weight: 0.84 * (0.4 + 0.6 * pulse),
      jawOpen: 0.3 * (0.35 + 0.65 * pulse),
      smile: 0.58,
      browLift: 0.34,
      tag: "viseme_I",
    };
  }

  return {
    viseme: "viseme_E",
    weight: 0.72 * pulse,
    jawOpen: 0.32 * pulse,
    smile: 0.46,
    browLift: 0.28,
    tag: "viseme_E",
  };
}

function dampMorphTarget(
  meshes: THREE.SkinnedMesh[],
  targetName: string,
  targetValue: number,
  lambda: number,
  dt: number
) {
  for (let i = 0; i < meshes.length; i++) {
    const mesh = meshes[i];
    const dict = mesh.morphTargetDictionary;
    const influences = mesh.morphTargetInfluences;
    if (!dict || !influences) continue;
    const idx = dict[targetName];
    if (idx !== undefined && influences[idx] !== undefined) {
      influences[idx] = THREE.MathUtils.damp(influences[idx], targetValue, lambda, dt);
    }
  }
}

/**
 * Draws dynamic live telemetry to the executive laptop screen facing the avatar.
 */
function updateLaptopCanvas(
  canvas: HTMLCanvasElement,
  t: number,
  speaking: boolean,
  word: string,
  viseme: string
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;

  // Background
  ctx.fillStyle = "#070c18";
  ctx.fillRect(0, 0, w, h);

  // Top Title Bar
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, w, 32);
  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 14px monospace";
  ctx.fillText("OSIVAULT ZERO-TRUST CORE • LIVE TELEMETRY", 14, 21);

  // Status Chip
  ctx.fillStyle = speaking ? "#10b981" : "#6366f1";
  ctx.beginPath();
  ctx.arc(w - 22, 16, 6, 0, Math.PI * 2);
  ctx.fill();

  // Waveform / Audio Bars
  const barCount = 30;
  const barWidth = 7;
  const startX = 22;
  const baseY = 115;

  for (let i = 0; i < barCount; i++) {
    const wave = speaking
      ? Math.abs(Math.sin(t * 14 + i * 0.45)) * 52 + 10
      : Math.abs(Math.sin(t * 2.2 + i * 0.2)) * 12 + 4;
    const grad = ctx.createLinearGradient(0, baseY - wave, 0, baseY);
    grad.addColorStop(0, "#38bdf8");
    grad.addColorStop(1, "#818cf8");
    ctx.fillStyle = grad;
    ctx.fillRect(startX + i * 13, baseY - wave, barWidth, wave);
  }

  // Divider
  ctx.strokeStyle = "#334155";
  ctx.beginPath();
  ctx.moveTo(14, 135);
  ctx.lineTo(w - 14, 135);
  ctx.stroke();

  // Live Metrics Grid
  ctx.fillStyle = "#94a3b8";
  ctx.font = "12px monospace";
  ctx.fillText("AES-256-GCM : FAIL-CLOSED", 16, 160);
  ctx.fillText("MERKLE CHAIN : IMMUTABLE", 16, 182);
  ctx.fillText("RAM 0x00 WIPE: ACTIVE", 16, 204);

  ctx.fillStyle = "#38bdf8";
  ctx.fillText("FIDO2 YUBIKEY : AAL3 MONOTONIC", 260, 160);
  ctx.fillText("LATENCY : 0.4ms (7 ENGINES)", 260, 182);
  ctx.fillText(`SPEECH VISEME : ${speaking ? viseme : "IDLE"}`, 260, 204);

  // Spoken Word Overlay (if speaking)
  if (speaking && word) {
    ctx.fillStyle = "rgba(56, 189, 248, 0.18)";
    ctx.fillRect(14, 218, w - 28, 32);
    ctx.strokeStyle = "#38bdf8";
    ctx.strokeRect(14, 218, w - 28, 32);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 13px monospace";
    ctx.fillText(`SPEECH BUFFER: "${word.toUpperCase()}"`, 26, 239);
  } else {
    ctx.fillStyle = "#64748b";
    ctx.font = "11px monospace";
    ctx.fillText("READY • STANDING BY FOR ARCHITECTURAL INSTRUCTION", 26, 238);
  }
}

/**
 * Draws the high-tech Security Operations Center (SOC) Command Wall Screen behind the avatar.
 */
function updateSocWallCanvas(canvas: HTMLCanvasElement, t: number, speaking: boolean) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;

  // Dark Canvas
  ctx.fillStyle = "#030712";
  ctx.fillRect(0, 0, w, h);

  // Grid
  ctx.strokeStyle = "rgba(30, 41, 59, 0.4)";
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Header Banner
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, w, 44);
  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 16px monospace";
  ctx.fillText("ONE SMARTER INC. • OSIVAULT GLOBAL ZERO-TRUST COMMAND", 24, 28);

  ctx.fillStyle = "#10b981";
  ctx.font = "bold 13px monospace";
  ctx.fillText("● ALL 8 ENGINES OPERATIONAL (472/473 TESTS PASS)", w - 430, 28);

  // 8 Modules Status Cards
  const mods = [
    { name: "01. FIELDS", status: "AES-256-GCM BLIND INDEX", color: "#38bdf8" },
    { name: "02. AUDIT", status: "MERKLE CHAIN IMMUTABLE", color: "#10b981" },
    { name: "03. AUTH", status: "FIDO2 AAL3 HARDWARE GATED", color: "#818cf8" },
    { name: "04. SFTP", status: "0x00 RAM NULL-WIPED", color: "#f59e0b" },
    { name: "05. TOKENS", status: "ED25519 ASYMMETRIC JWKS", color: "#ec4899" },
    { name: "06. SIGN", status: "OSV1-SIG NON-REPUDIATION", color: "#a855f7" },
    { name: "07. WATCH", status: "REAL-TIME POSTURE AUDIT", color: "#06b6d4" },
    { name: "08. PQC", status: "HYBRID SLH-DSA + KEM", color: "#c084fc" },
  ];

  const cardW = 112;
  const cardH = 70;
  const gap = 10;
  const topY = 58;

  mods.forEach((m, idx) => {
    const cx = 18 + idx * (cardW + gap);
    if (cx + cardW <= w) {
      ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
      ctx.fillRect(cx, topY, cardW, cardH);
      ctx.strokeStyle = m.color;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(cx, topY, cardW, cardH);

      ctx.fillStyle = m.color;
      ctx.font = "bold 11px monospace";
      ctx.fillText(m.name, cx + 8, topY + 22);

      ctx.fillStyle = "#e2e8f0";
      ctx.font = "9px monospace";
      ctx.fillText(m.status.split(" ")[0], cx + 8, topY + 40);
      ctx.fillStyle = "#94a3b8";
      ctx.fillText(m.status.split(" ").slice(1).join(" "), cx + 8, topY + 54);
    }
  });

  // Oscilloscope waveform line
  ctx.strokeStyle = speaking ? "#ec4899" : "#38bdf8";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let x = 20; x < w - 20; x += 4) {
    const y = 175 + Math.sin(t * 3.5 + x * 0.02) * (speaking ? 24 : 9);
    if (x === 20) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Bottom Ticker
  ctx.fillStyle = "#64748b";
  ctx.font = "12px monospace";
  const hashIdx = (Math.floor(t * 2.5) % 900) + 100;
  ctx.fillText(
    `IMMUTABLE SHA-256 LEDGER: BLOCK #009${hashIdx} [MERKLE_ROOT: 4f8a...9c2b] &bull; LATENCY: 0.4ms`,
    24,
    230
  );
}

export default function Avatar3DCanvas({
  isSpeaking,
  mood = "idle",
  currentWord = "",
  defaultFraming = "room",
}: Avatar3DCanvasProps) {
  const [modelId, setModelId] = useState<AvatarModelId>("aria-3d");
  const [showGlasses, setShowGlasses] = useState<boolean>(false);
  const [framing, setFraming] = useState<CameraFraming>(defaultFraming);
  const [isLoadingModel, setIsLoadingModel] = useState<boolean>(true);

  const mountRef = useRef<HTMLDivElement>(null);
  const visemeBadgeRef = useRef<HTMLSpanElement>(null);
  const speakingRef = useRef(isSpeaking);
  const wordRef = useRef(currentWord);
  const showGlassesRef = useRef(showGlasses);
  const framingRef = useRef(framing);

  useEffect(() => {
    speakingRef.current = isSpeaking;
  }, [isSpeaking]);

  useEffect(() => {
    wordRef.current = currentWord;
  }, [currentWord]);

  useEffect(() => {
    showGlassesRef.current = showGlasses;
  }, [showGlasses]);

  useEffect(() => {
    framingRef.current = framing;
  }, [framing]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    setIsLoadingModel(true);

    // =========================================================================
    // 1. INITIALIZE THREE.JS WEBGL SCENE & STUDIO ENVIRONMENT
    // =========================================================================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070b16);
    scene.fog = new THREE.FogExp2(0x0a1020, 0.22);

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 320;

    const camera = new THREE.PerspectiveCamera(28, width / height, 0.05, 30);
    // Initial camera position for Executive Room View
    camera.position.set(0, 0.06, 0.85);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Interactive 3D Orbit Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = true;
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 0.42;
    controls.maxDistance = 1.35;
    controls.minPolarAngle = Math.PI / 2 - 0.28;
    controls.maxPolarAngle = Math.PI / 2 + 0.18;
    controls.minAzimuthAngle = -0.55;
    controls.maxAzimuthAngle = 0.55;
    controls.target.set(0, 0.0, 0);
    controls.update();

    // =========================================================================
    // 2. HIGH-END CINEMATIC STUDIO & EXECUTIVE LIGHTING
    // =========================================================================
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    // Executive Key Light (Warm, flattering 45-degree angle portrait light)
    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.4);
    keyLight.position.set(1.1, 1.5, 1.8);
    keyLight.castShadow = true;
    scene.add(keyLight);

    // Cyan Fill & Rim Light
    const cyanRimLight = new THREE.DirectionalLight(0x38bdf8, 1.4);
    cyanRimLight.position.set(-1.4, 1.1, 0.9);
    scene.add(cyanRimLight);

    // Magenta Hair / Silhouette Light from behind
    const magentaBackLight = new THREE.PointLight(0xec4899, 1.8, 5);
    magentaBackLight.position.set(0.5, 0.8, -0.9);
    scene.add(magentaBackLight);

    // Laptop Screen Light (Upward fill light from desk terminal)
    const laptopGlowLight = new THREE.PointLight(0x38bdf8, 1.5, 1.2);
    laptopGlowLight.position.set(0, -0.12, 0.22);
    scene.add(laptopGlowLight);

    // =========================================================================
    // 3. EXECUTIVE ROOM & ARCHITECTURE (Acoustic Wall, SOC Screen, Floor, Desk)
    // =========================================================================
    const roomGroup = new THREE.Group();
    scene.add(roomGroup);

    // A. Back Wall (Dark charcoal acoustic architecture)
    const backWallGeo = new THREE.BoxGeometry(4.4, 3.0, 0.05);
    const backWallMat = new THREE.MeshStandardMaterial({
      color: 0x0c1322,
      roughness: 0.85,
    });
    const backWall = new THREE.Mesh(backWallGeo, backWallMat);
    backWall.position.set(0, 0.2, -1.18);
    roomGroup.add(backWall);

    // Vertical Acoustic Wood Slats
    const slatMat = new THREE.MeshStandardMaterial({
      color: 0x181e2b,
      roughness: 0.65,
    });
    for (let x = -1.9; x <= 1.9; x += 0.09) {
      if (Math.abs(x) > 0.15 && (x < -1.25 || x > 1.25 || x < -0.6 || x > 0.6)) {
        const slatGeo = new THREE.BoxGeometry(0.035, 2.8, 0.02);
        const slat = new THREE.Mesh(slatGeo, slatMat);
        slat.position.set(x, 0.2, -1.15);
        roomGroup.add(slat);
      }
    }

    // B. SOC Command Monitor on Back Wall
    const socCanvas = document.createElement("canvas");
    socCanvas.width = 1024;
    socCanvas.height = 256;
    const socTexture = new THREE.CanvasTexture(socCanvas);

    const socScreenGeo = new THREE.BoxGeometry(2.35, 0.68, 0.03);
    const socScreenMat = new THREE.MeshStandardMaterial({
      map: socTexture,
      roughness: 0.2,
      metalness: 0.3,
      emissive: new THREE.Color(0x38bdf8),
      emissiveIntensity: 0.15,
      emissiveMap: socTexture,
    });
    const socScreen = new THREE.Mesh(socScreenGeo, socScreenMat);
    socScreen.position.set(0, 0.45, -1.14);
    roomGroup.add(socScreen);

    // SOC Screen Frame
    const socFrameGeo = new THREE.BoxGeometry(2.4, 0.72, 0.02);
    const socFrameMat = new THREE.MeshStandardMaterial({
      color: 0x020617,
      roughness: 0.3,
      metalness: 0.8,
    });
    const socFrame = new THREE.Mesh(socFrameGeo, socFrameMat);
    socFrame.position.set(0, 0.45, -1.16);
    roomGroup.add(socFrame);

    // C. Reflective Floor Plane
    const floorGeo = new THREE.PlaneGeometry(5.0, 4.0);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x070b16,
      roughness: 0.2,
      metalness: 0.65,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -0.92, 0);
    floor.receiveShadow = true;
    roomGroup.add(floor);

    // D. Executive Ergonomic Mesh Chair behind the Avatar
    const chairGroup = new THREE.Group();
    chairGroup.position.set(0, -0.28, -0.16);

    const chairBackGeo = new THREE.BoxGeometry(0.54, 0.68, 0.04);
    const chairBackMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      roughness: 0.8,
      metalness: 0.2,
    });
    const chairBack = new THREE.Mesh(chairBackGeo, chairBackMat);
    chairGroup.add(chairBack);

    // Ergonomic Headrest
    const headrestGeo = new THREE.BoxGeometry(0.32, 0.13, 0.05);
    const headrestMat = new THREE.MeshStandardMaterial({
      color: 0x1f2937,
      roughness: 0.7,
    });
    const headrest = new THREE.Mesh(headrestGeo, headrestMat);
    headrest.position.set(0, 0.42, 0.02);
    chairGroup.add(headrest);

    // Aluminum spine bar
    const spineGeo = new THREE.BoxGeometry(0.04, 0.75, 0.03);
    const spineMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      metalness: 0.9,
      roughness: 0.2,
    });
    const spine = new THREE.Mesh(spineGeo, spineMat);
    spine.position.set(0, 0.15, -0.03);
    chairGroup.add(spine);

    roomGroup.add(chairGroup);

    // =========================================================================
    // 4. THE EXECUTIVE OBSIDIAN & GLASS DESK IN FRONT OF THE AVATAR
    // =========================================================================
    const deskGroup = new THREE.Group();
    deskGroup.position.set(0, -0.23, 0.24);

    // Glass / Obsidian Desk Top Surface
    const deskTopGeo = new THREE.BoxGeometry(1.5, 0.035, 0.62);
    const deskTopMat = new THREE.MeshPhysicalMaterial({
      color: 0x090e1a,
      roughness: 0.12,
      metalness: 0.82,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 0.85,
    });
    const deskTop = new THREE.Mesh(deskTopGeo, deskTopMat);
    deskTop.receiveShadow = true;
    deskTop.castShadow = true;
    deskGroup.add(deskTop);

    // Glowing LED Edge Strip across the front of the desk
    const edgeStripGeo = new THREE.BoxGeometry(1.51, 0.008, 0.008);
    const edgeStripMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
    });
    const edgeStrip = new THREE.Mesh(edgeStripGeo, edgeStripMat);
    edgeStrip.position.set(0, 0.015, 0.31);
    deskGroup.add(edgeStrip);

    // Leather Desk Blotter / Pad
    const blotterGeo = new THREE.BoxGeometry(0.78, 0.004, 0.42);
    const blotterMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.7,
      metalness: 0.1,
    });
    const blotter = new THREE.Mesh(blotterGeo, blotterMat);
    blotter.position.set(0, 0.02, 0.02);
    deskGroup.add(blotter);

    // Titanium Desk Bevel Legs
    const legMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.85,
      roughness: 0.25,
    });
    const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.68, 0.54), legMat);
    leftLeg.position.set(-0.7, -0.35, 0);
    deskGroup.add(leftLeg);

    const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.68, 0.54), legMat);
    rightLeg.position.set(0.7, -0.35, 0);
    deskGroup.add(rightLeg);

    // Sleek Titanium Laptop on Desk
    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(0, 0.024, 0.04);

    // Laptop Base Chassis
    const laptopBaseGeo = new THREE.BoxGeometry(0.32, 0.012, 0.22);
    const laptopChassisMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.88,
      roughness: 0.22,
    });
    const laptopBase = new THREE.Mesh(laptopBaseGeo, laptopChassisMat);
    laptopGroup.add(laptopBase);

    // Laptop Screen Display (Canvas Texture)
    const laptopCanvas = document.createElement("canvas");
    laptopCanvas.width = 512;
    laptopCanvas.height = 256;
    const laptopTexture = new THREE.CanvasTexture(laptopCanvas);

    const screenChassisGeo = new THREE.BoxGeometry(0.32, 0.21, 0.008);
    const screenChassis = new THREE.Mesh(screenChassisGeo, laptopChassisMat);

    const screenDisplayGeo = new THREE.PlaneGeometry(0.305, 0.195);
    const screenDisplayMat = new THREE.MeshBasicMaterial({
      map: laptopTexture,
    });
    const screenDisplay = new THREE.Mesh(screenDisplayGeo, screenDisplayMat);
    screenDisplay.position.set(0, 0, 0.005);
    screenChassis.add(screenDisplay);

    // Tilt screen back toward the avatar at an authentic laptop angle
    screenChassis.position.set(0, 0.098, -0.095);
    screenChassis.rotation.x = -0.32;
    laptopGroup.add(screenChassis);

    deskGroup.add(laptopGroup);

    // Executive Desk Microphone Puck
    const micGroup = new THREE.Group();
    micGroup.position.set(0.26, 0.025, 0.08);

    const micBaseGeo = new THREE.CylinderGeometry(0.024, 0.028, 0.02, 24);
    const micBaseMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.9,
      roughness: 0.2,
    });
    const micBase = new THREE.Mesh(micBaseGeo, micBaseMat);
    micGroup.add(micBase);

    const micRingGeo = new THREE.TorusGeometry(0.025, 0.002, 16, 32);
    const micRingMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const micRing = new THREE.Mesh(micRingGeo, micRingMat);
    micRing.rotation.x = Math.PI / 2;
    micRing.position.set(0, 0.012, 0);
    micGroup.add(micRing);

    deskGroup.add(micGroup);

    // Holographic Acrylic Nameplate
    const nameplateGeo = new THREE.BoxGeometry(0.24, 0.045, 0.018);
    const nameplateMat = new THREE.MeshPhysicalMaterial({
      color: 0x0284c7,
      transmission: 0.7,
      opacity: 0.85,
      transparent: true,
      roughness: 0.1,
    });
    const nameplate = new THREE.Mesh(nameplateGeo, nameplateMat);
    nameplate.position.set(-0.28, 0.038, 0.12);
    nameplate.rotation.y = 0.15;
    deskGroup.add(nameplate);

    roomGroup.add(deskGroup);

    // =========================================================================
    // 5. LOAD 3D RIGGED GLB CHARACTER (Placed into the chair behind the desk)
    // =========================================================================
    const loader = new GLTFLoader();
    const modelUrl = modelId === "aria-3d" ? "/models/brunette.glb" : "/models/avaturn.glb";

    const characterRoot = new THREE.Group();
    scene.add(characterRoot);

    const morphMeshes: THREE.SkinnedMesh[] = [];
    const glassesMeshes: THREE.Mesh[] = [];
    const bones: {
      head?: THREE.Object3D;
      neck?: THREE.Object3D;
      spine2?: THREE.Object3D;
      leftEye?: THREE.Object3D;
      rightEye?: THREE.Object3D;
      leftArm?: THREE.Object3D;
      rightArm?: THREE.Object3D;
    } = {};

    let isDisposed = false;

    loader.load(
      modelUrl,
      (gltf) => {
        if (isDisposed) return;
        const avatarScene = gltf.scene;

        avatarScene.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh) {
            const mesh = obj as THREE.SkinnedMesh;
            mesh.frustumCulled = false;
            mesh.castShadow = true;
            mesh.receiveShadow = true;

            if (mesh.name.toLowerCase().includes("glasses")) {
              mesh.visible = showGlassesRef.current;
              glassesMeshes.push(mesh);
            }

            if (mesh.morphTargetDictionary && mesh.morphTargetInfluences) {
              morphMeshes.push(mesh);
            }
          }

          if (obj.name === "Head") bones.head = obj;
          if (obj.name === "Neck") bones.neck = obj;
          if (obj.name === "Spine2") bones.spine2 = obj;
          if (obj.name === "LeftEye") bones.leftEye = obj;
          if (obj.name === "RightEye") bones.rightEye = obj;
          if (obj.name === "LeftArm") bones.leftArm = obj;
          if (obj.name === "RightArm") bones.rightArm = obj;
        });

        characterRoot.add(avatarScene);
        setIsLoadingModel(false);
      },
      undefined,
      () => {
        if (!isDisposed) setIsLoadingModel(false);
      }
    );

    // =========================================================================
    // 6. 60 FPS REAL-TIME 3D ANIMATION LOOP & TEXTURE ENGINE
    // =========================================================================
    let animId = 0;
    const clock = new THREE.Clock();
    let nextBlinkTime = performance.now() + 1100;
    let blinkDur = 160;
    let isDoubleBlink = false;
    let lastCanvasUpdate = 0;
    let currentVisemeTag: VisemeType = "REST";

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const now = performance.now();
      const dt = Math.min(clock.getDelta(), 0.08);
      const t = clock.getElapsedTime();
      const speaking = speakingRef.current;
      const word = wordRef.current;

      // Update glasses visibility
      for (let i = 0; i < glassesMeshes.length; i++) {
        glassesMeshes[i].visible = showGlassesRef.current;
      }

      // Smooth Camera Framing Interpolation
      const isRoomMode = framingRef.current === "room";
      const targetCamY = isRoomMode ? 0.05 : 0.01;
      const targetCamZ = isRoomMode ? 0.88 : 0.58;
      const targetFov = isRoomMode ? 30 : 23;

      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 6, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamZ, 6, dt);
      camera.fov = THREE.MathUtils.damp(camera.fov, targetFov, 6, dt);
      camera.updateProjectionMatrix();

      // Avatar Sitting Position (Perfect alignment with desk height & chair)
      const targetYOffset = modelId === "aria-3d" ? -1.58 : -1.69;
      const targetZOffset = modelId === "aria-3d" ? -0.01 : 0.03;

      characterRoot.position.y = THREE.MathUtils.damp(
        characterRoot.position.y,
        targetYOffset,
        10,
        dt
      );
      characterRoot.position.z = targetZOffset;

      // Dynamic Canvas Textures Update (~12 FPS update rate preserves GPU memory bandwidth for 60 FPS face rendering)
      if (now - lastCanvasUpdate > 85) {
        lastCanvasUpdate = now;
        updateLaptopCanvas(laptopCanvas, t, speaking, word, currentVisemeTag);
        laptopTexture.needsUpdate = true;

        updateSocWallCanvas(socCanvas, t, speaking);
        socTexture.needsUpdate = true;
      }

      // Laptop Glow Pulse
      laptopGlowLight.intensity = speaking ? 1.8 + Math.sin(t * 14) * 0.4 : 1.3;

      // A. Eyelid Blink Calculation (Natural 145ms half-sine blink curve)
      let targetBlink = 0;
      if (now >= nextBlinkTime) {
        const elapsed = now - nextBlinkTime;
        if (elapsed <= blinkDur) {
          targetBlink = Math.sin((elapsed / blinkDur) * Math.PI);
        } else if (isDoubleBlink && elapsed <= blinkDur * 2.2) {
          const el2 = elapsed - blinkDur * 1.2;
          if (el2 > 0) targetBlink = Math.sin((el2 / blinkDur) * Math.PI);
        } else {
          nextBlinkTime =
            now + (speaking ? 1500 + Math.random() * 1500 : 2500 + Math.random() * 2000);
          blinkDur = 145;
          isDoubleBlink = Math.random() < (speaking ? 0.28 : 0.16);
        }
      }

      dampMorphTarget(morphMeshes, "eyeBlinkLeft", targetBlink, 24, dt);
      dampMorphTarget(morphMeshes, "eyeBlinkRight", targetBlink, 24, dt);
      dampMorphTarget(morphMeshes, "eyesClosed", targetBlink * 0.95, 24, dt);

      // B. 3D Lip-Sync Viseme MorphTargets + Jaw + Smile
      if (speaking) {
        const target = compute3DVisemeTargets(word, now);

        ALL_OCULUS_VISEMES.forEach((vName) => {
          const val = vName === target.viseme ? target.weight : 0;
          dampMorphTarget(morphMeshes, vName, val, 18, dt);
        });

        dampMorphTarget(morphMeshes, "jawOpen", target.jawOpen, 18, dt);
        dampMorphTarget(morphMeshes, "mouthOpen", target.jawOpen * 0.85, 18, dt);

        dampMorphTarget(morphMeshes, "mouthSmile", target.smile, 8, dt);
        dampMorphTarget(morphMeshes, "mouthSmileLeft", target.smile, 8, dt);
        dampMorphTarget(morphMeshes, "mouthSmileRight", target.smile, 8, dt);
        dampMorphTarget(morphMeshes, "cheekSquintLeft", target.smile * 0.45, 8, dt);
        dampMorphTarget(morphMeshes, "cheekSquintRight", target.smile * 0.45, 8, dt);
        dampMorphTarget(morphMeshes, "browInnerUp", target.browLift, 10, dt);
        dampMorphTarget(morphMeshes, "browOuterUpLeft", target.browLift * 0.6, 10, dt);
        dampMorphTarget(morphMeshes, "browOuterUpRight", target.browLift * 0.6, 10, dt);

        currentVisemeTag = target.tag;
        if (visemeBadgeRef.current) {
          visemeBadgeRef.current.textContent = `EXECUTIVE RIG • ${target.tag}`;
        }
      } else {
        ALL_OCULUS_VISEMES.forEach((vName) => {
          dampMorphTarget(morphMeshes, vName, 0, 14, dt);
        });
        dampMorphTarget(morphMeshes, "jawOpen", 0, 14, dt);
        dampMorphTarget(morphMeshes, "mouthOpen", 0, 14, dt);

        const idleSmile = 0.42 + 0.14 * Math.sin(t * 1.4);
        dampMorphTarget(morphMeshes, "mouthSmile", idleSmile, 6, dt);
        dampMorphTarget(morphMeshes, "mouthSmileLeft", idleSmile, 6, dt);
        dampMorphTarget(morphMeshes, "mouthSmileRight", idleSmile, 6, dt);
        dampMorphTarget(morphMeshes, "cheekSquintLeft", idleSmile * 0.35, 6, dt);
        dampMorphTarget(morphMeshes, "cheekSquintRight", idleSmile * 0.35, 6, dt);
        dampMorphTarget(morphMeshes, "browInnerUp", 0.12 + 0.08 * Math.sin(t * 1.1), 6, dt);

        currentVisemeTag = "REST";
        if (visemeBadgeRef.current) {
          visemeBadgeRef.current.textContent = "3D EXECUTIVE DESK STUDIO";
        }
      }

      // C. 3D Skeleton Bone Animation (Executive Seated Posture, Nodding & Natural Breathing)
      if (bones.head) {
        const targetHeadX = speaking
          ? Math.sin(t * 4.6) * 0.04 - 0.02
          : Math.sin(t * 1.4) * 0.015 - 0.02;
        const targetHeadY = speaking
          ? Math.sin(t * 2.1) * 0.065 + Math.cos(t * 1.2) * 0.028
          : Math.sin(t * 0.8) * 0.028;
        const targetHeadZ = speaking
          ? Math.sin(t * 1.6) * 0.028
          : Math.sin(t * 0.9) * 0.01;

        bones.head.rotation.x = THREE.MathUtils.damp(bones.head.rotation.x, targetHeadX, 8, dt);
        bones.head.rotation.y = THREE.MathUtils.damp(bones.head.rotation.y, targetHeadY, 8, dt);
        bones.head.rotation.z = THREE.MathUtils.damp(bones.head.rotation.z, targetHeadZ, 8, dt);
      }

      if (bones.neck) {
        const targetNeckX = speaking ? 0.07 + Math.sin(t * 3.2) * 0.02 : 0.07;
        const targetNeckY = speaking ? Math.sin(t * 1.6) * 0.028 : Math.sin(t * 0.7) * 0.01;
        bones.neck.rotation.x = THREE.MathUtils.damp(bones.neck.rotation.x, targetNeckX, 8, dt);
        bones.neck.rotation.y = THREE.MathUtils.damp(bones.neck.rotation.y, targetNeckY, 8, dt);
      }

      if (bones.spine2) {
        const breatheX = Math.sin(t * 1.8) * 0.014;
        const talkSwayY = speaking ? Math.sin(t * 1.3) * 0.022 : 0;
        bones.spine2.rotation.x = THREE.MathUtils.damp(bones.spine2.rotation.x, breatheX, 6, dt);
        bones.spine2.rotation.y = THREE.MathUtils.damp(bones.spine2.rotation.y, talkSwayY, 6, dt);
      }

      if (bones.leftArm && bones.rightArm) {
        const armRestX = modelId === "aria-3d" ? 0.72 : 1.05;
        const gesture = speaking ? Math.sin(t * 3.2) * 0.028 : 0;
        bones.leftArm.rotation.x = THREE.MathUtils.damp(
          bones.leftArm.rotation.x,
          armRestX + gesture,
          8,
          dt
        );
        bones.rightArm.rotation.x = THREE.MathUtils.damp(
          bones.rightArm.rotation.x,
          armRestX - gesture,
          8,
          dt
        );
      }

      // Subtle 3D eye micro-saccades
      const lookX = Math.sin(t * 1.3) * 0.05;
      const lookY = Math.cos(t * 1.7) * 0.035;
      dampMorphTarget(morphMeshes, "eyeLookInLeft", Math.max(0, lookX), 14, dt);
      dampMorphTarget(morphMeshes, "eyeLookOutRight", Math.max(0, lookX), 14, dt);
      dampMorphTarget(morphMeshes, "eyeLookOutLeft", Math.max(0, -lookX), 14, dt);
      dampMorphTarget(morphMeshes, "eyeLookInRight", Math.max(0, -lookX), 14, dt);
      dampMorphTarget(morphMeshes, "eyeLookUpLeft", Math.max(0, lookY), 14, dt);
      dampMorphTarget(morphMeshes, "eyeLookUpRight", Math.max(0, lookY), 14, dt);

      controls.update();
      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 440;
      const h = container.clientHeight || 320;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      controls.dispose();
      renderer.dispose();
    };
  }, [modelId]);

  return (
    <div className="relative h-80 sm:h-96 w-full rounded-3xl p-[2px] bg-gradient-to-r from-indigo-500 via-cyan-400 via-pink-500 to-amber-400 shadow-2xl select-none">
      <div className="relative h-full w-full rounded-[22px] overflow-hidden bg-slate-950">
        {/* Top-Left Studio Camera & Character Controls */}
        <div className="absolute top-3 left-3 z-30 flex flex-wrap items-center gap-1.5 bg-slate-950/85 backdrop-blur-md border border-white/20 rounded-2xl p-1.5 shadow-lg">
          <button
            onClick={() => setModelId("aria-3d")}
            className={`px-2.5 py-1 rounded-xl text-xs font-mono font-bold transition flex items-center gap-1 ${
              modelId === "aria-3d"
                ? "bg-gradient-to-r from-indigo-500 via-cyan-500 to-pink-500 text-white shadow"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <Sparkles className="w-3 h-3 text-cyan-300" />
            <span>Aria (Executive Architect)</span>
          </button>
          <button
            onClick={() => setModelId("kiara-3d")}
            className={`px-2.5 py-1 rounded-xl text-xs font-mono font-bold transition flex items-center gap-1 ${
              modelId === "kiara-3d"
                ? "bg-gradient-to-r from-indigo-500 to-pink-500 text-white shadow"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <span>Kiara 3D</span>
          </button>

          {modelId === "aria-3d" && (
            <button
              onClick={() => setShowGlasses(!showGlasses)}
              className={`px-2 py-1 rounded-xl text-xs font-mono font-semibold flex items-center gap-1 transition ${
                showGlasses
                  ? "bg-cyan-500/30 text-cyan-200 border border-cyan-400/50"
                  : "text-slate-400 hover:text-white"
              }`}
              title="Toggle Executive Glasses"
            >
              <Eye className="w-3 h-3" />
              <span>{showGlasses ? "Glasses" : "No Glasses"}</span>
            </button>
          )}

          <button
            onClick={() => setFraming(framing === "room" ? "portrait" : "room")}
            className="px-2.5 py-1 rounded-xl text-xs font-mono font-bold text-slate-200 hover:text-white bg-slate-900 border border-slate-700 hover:border-cyan-400 flex items-center gap-1.5 transition"
            title="Toggle Executive Room View vs Close-Up View"
          >
            <Monitor className="w-3 h-3 text-cyan-400" />
            <span>{framing === "room" ? "Executive Room View" : "Close-Up View"}</span>
          </button>
        </div>

        {/* Top-Right Live Status Badge */}
        <div className="pointer-events-none absolute top-3 right-3 z-30 flex items-center gap-2 rounded-full border border-emerald-400/40 bg-slate-950/85 px-3 py-1 font-mono text-xs text-emerald-300 backdrop-blur-md shadow-md">
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              isSpeaking ? "bg-emerald-400 animate-ping" : "bg-cyan-400"
            }`}
          />
          <span ref={visemeBadgeRef} className="font-bold">
            {isSpeaking ? "EXECUTIVE RIG • LIVE" : "3D EXECUTIVE DESK STUDIO"}
          </span>
        </div>

        {/* Loading Spinner */}
        {isLoadingModel && (
          <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-2.5 bg-slate-950/80 backdrop-blur-sm">
            <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
            <span className="text-xs font-mono font-bold text-cyan-200">
              Loading 3D Executive Room &amp; Architect Character...
            </span>
          </div>
        )}

        {/* ===================================================================
            REAL-TIME 3D WEBGL EXECUTIVE ARCHITECT ROOM MOUNT
        =================================================================== */}
        <div
          ref={mountRef}
          className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing"
        />

        {/* Bottom Live Speech Status & Word Subtitle HUD */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 px-4 py-3 flex items-center justify-between"
          style={{
            background:
              "linear-gradient(to top, rgba(7, 11, 22, 0.96) 0%, rgba(7, 11, 22, 0.75) 65%, transparent 100%)",
          }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
            <span className="text-xs font-bold text-white drop-shadow truncate">
              {isSpeaking
                ? "Aria is explaining OSIVault architecture from the executive desk..."
                : mood === "listening"
                ? "Listening to your voice..."
                : "Drag to Rotate 3D Executive Studio • Sitting at Desk Ready to Explain"}
            </span>
            {isSpeaking && currentWord && (
              <span className="shrink-0 rounded-lg bg-gradient-to-r from-indigo-500/40 via-cyan-500/40 to-pink-500/40 border border-cyan-300/50 px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                &ldquo;{currentWord}&rdquo;
              </span>
            )}
          </div>

          {/* Voice Equalizer Bars */}
          <div className="flex items-end gap-1 h-4 shrink-0">
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className={`w-1.5 rounded-full transition-all duration-150 ${
                  isSpeaking ? "bg-emerald-400 animate-pulse" : "bg-cyan-400/40 h-1.5"
                }`}
                style={{
                  height: isSpeaking ? `${8 + ((i * 5) % 12)}px` : "5px",
                  animationDelay: `${i * 90}ms`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
