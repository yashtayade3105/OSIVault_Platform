"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import {
  Shield,
  Zap,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Lock,
} from "lucide-react";
import { OSIVAULT_MODULES } from "@/data/osivault-data";

interface FullPage3DSecurityExperienceProps {
  onSelectModule?: (slug: string) => void;
  className?: string;
}

export default function FullPage3DSecurityExperience({
  onSelectModule,
  className = "",
}: FullPage3DSecurityExperienceProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeModuleSlug, setActiveModuleSlug] = useState<string>("fields");
  const [isAttackSimulating, setIsAttackSimulating] = useState<boolean>(false);
  const [threatVerdict, setThreatVerdict] = useState<string | null>(null);
  const [orbitSpeed, setOrbitSpeed] = useState<number>(1);
  const [defenseLog, setDefenseLog] = useState<
    { id: string; time: string; text: string; status: "clean" | "threat" | "blocked" }[]
  >([
    {
      id: "log-1",
      time: "00:01.04",
      text: "Quantum Vault Shield Online • 8 Cryptographic Satellites Locked",
      status: "clean",
    },
    {
      id: "log-2",
      time: "00:01.18",
      text: "AES-256-GCM Hardware Acceleration Active (AES-NI / ARMv8-CE)",
      status: "clean",
    },
    {
      id: "log-3",
      time: "00:01.42",
      text: "Merkle Hash Chain Verified: 0 Broken Blocks Across 473 Tests",
      status: "clean",
    },
  ]);

  // Three.js object references for interactive control
  const threeStateRef = useRef<{
    scene: THREE.Scene | null;
    camera: THREE.PerspectiveCamera | null;
    renderer: THREE.WebGLRenderer | null;
    shieldMesh: THREE.Mesh | null;
    threatPackets: THREE.Mesh[];
    defenseLaserGroup: THREE.Group | null;
    satelliteMeshes: { mesh: THREE.Mesh; slug: string }[];
    coreMesh: THREE.Mesh | null;
    ringMeshes: THREE.Mesh[];
    isAttacking: boolean;
    mouse: { x: number; y: number; targetX: number; targetY: number };
  }>({
    scene: null,
    camera: null,
    renderer: null,
    shieldMesh: null,
    threatPackets: [],
    defenseLaserGroup: null,
    satelliteMeshes: [],
    coreMesh: null,
    ringMeshes: [],
    isAttacking: false,
    mouse: { x: 0, y: 0, targetX: 0, targetY: 0 },
  });

  // Track mouse coordinates for smooth 3D parallax
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!mountRef.current) return;
    const rect = mountRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    threeStateRef.current.mouse.targetX = x * 0.45;
    threeStateRef.current.mouse.targetY = y * 0.35;
  }, []);

  // Main Three.js Scene Setup & Animation Loop
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 1100;
    const height = container.clientHeight || 580;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 1.2, 9.8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // 2. High-Vibrancy Studio Lighting Setup
    scene.add(new THREE.AmbientLight(0xffffff, 1.4));

    const cyanLight = new THREE.PointLight(0x06b6d4, 8, 30);
    cyanLight.position.set(6, 6, 6);
    scene.add(cyanLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 7.5, 30);
    violetLight.position.set(-6, 4, 5);
    scene.add(violetLight);

    const pinkLight = new THREE.PointLight(0xec4899, 6.5, 25);
    pinkLight.position.set(0, -6, 5);
    scene.add(pinkLight);

    const emeraldLight = new THREE.PointLight(0x10b981, 5, 25);
    emeraldLight.position.set(4, -4, -4);
    scene.add(emeraldLight);

    // Root Group for 3D System
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 3. Central 3D Quantum Defense Vault (Multi-faceted Iridescent Octahedron)
    const coreGeo = new THREE.OctahedronGeometry(1.05, 2);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x4f46e5,
      emissiveIntensity: 0.85,
      metalness: 0.25,
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);
    threeStateRef.current.coreMesh = coreMesh;

    // Quantum Geometric Defense Cage (Icosahedron Wireframe)
    const cageGeo = new THREE.IcosahedronGeometry(1.55, 1);
    const cageMat = new THREE.MeshPhysicalMaterial({
      color: 0xa855f7,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.45,
      wireframe: true,
      transparent: true,
      opacity: 0.8,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    rootGroup.add(cageMesh);

    // Outer Translucent Hexagonal Shield Bubble
    const shieldGeo = new THREE.SphereGeometry(1.95, 32, 24);
    const shieldMat = new THREE.MeshPhysicalMaterial({
      color: 0x06b6d4,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.25,
      roughness: 0.15,
      metalness: 0.1,
      wireframe: false,
    });
    const shieldMesh = new THREE.Mesh(shieldGeo, shieldMat);
    rootGroup.add(shieldMesh);
    threeStateRef.current.shieldMesh = shieldMesh;

    // 4. Three Colorful Gyroscopic Concentric Cipher Rings
    const ringColors = [0x06b6d4, 0xec4899, 0x10b981];
    const ringMeshes: THREE.Mesh[] = [];

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.35, 0.038, 20, 140),
      new THREE.MeshBasicMaterial({ color: ringColors[0], transparent: true, opacity: 0.9 })
    );
    ring1.rotation.x = Math.PI / 2.3;
    rootGroup.add(ring1);
    ringMeshes.push(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.95, 0.032, 20, 140),
      new THREE.MeshBasicMaterial({ color: ringColors[1], transparent: true, opacity: 0.85 })
    );
    ring2.rotation.y = Math.PI / 3;
    ring2.rotation.x = Math.PI / 4.8;
    rootGroup.add(ring2);
    ringMeshes.push(ring2);

    const ring3 = new THREE.Mesh(
      new THREE.TorusGeometry(3.6, 0.028, 20, 160),
      new THREE.MeshBasicMaterial({ color: ringColors[2], transparent: true, opacity: 0.75 })
    );
    ring3.rotation.x = -Math.PI / 2.9;
    rootGroup.add(ring3);
    ringMeshes.push(ring3);
    threeStateRef.current.ringMeshes = ringMeshes;

    // 5. Eight Distinct Cryptographic Satellites with Light Beams
    const satGroup = new THREE.Group();
    rootGroup.add(satGroup);

    const satColors = [
      0x06b6d4, // 01 .fields - Sky Cyan
      0x10b981, // 02 .audit - Emerald Mint
      0x8b5cf6, // 03 .auth - Electric Violet
      0xf59e0b, // 04 .sftp - Sunset Amber
      0x3b82f6, // 05 .tokens - Royal Sapphire
      0xec4899, // 06 .sign - Radiant Pink
      0x14b8a6, // 07 .watch - Cyber Teal
      0x9333ea, // 08 .pqc - Quantum Purple
    ];

    const satelliteMeshes: { mesh: THREE.Mesh; slug: string }[] = [];
    const beamLines: THREE.Line[] = [];
    const dataPackets: { mesh: THREE.Mesh; progress: number; origin: THREE.Vector3 }[] = [];

    OSIVAULT_MODULES.forEach((mod, idx) => {
      const angle = (idx / OSIVAULT_MODULES.length) * Math.PI * 2;
      const radius = 4.4;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = Math.sin(idx * 1.8) * 0.9;
      const pos = new THREE.Vector3(x, y, z);

      // Satellite Mesh (Dodecahedron node)
      const satGeo = new THREE.DodecahedronGeometry(0.38, 0);
      const satMat = new THREE.MeshPhysicalMaterial({
        color: satColors[idx],
        emissive: satColors[idx],
        emissiveIntensity: 0.7,
        metalness: 0.3,
        roughness: 0.2,
      });
      const satMesh = new THREE.Mesh(satGeo, satMat);
      satMesh.position.copy(pos);
      satGroup.add(satMesh);
      satelliteMeshes.push({ mesh: satMesh, slug: mod.slug });

      // Luminous Halo around satellite
      const haloGeo = new THREE.RingGeometry(0.48, 0.54, 32);
      const haloMat = new THREE.MeshBasicMaterial({
        color: satColors[idx],
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.rotation.x = Math.PI / 2;
      satMesh.add(halo);

      // Laser Data Beam connecting to core
      const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), pos]);
      const lineMat = new THREE.LineBasicMaterial({
        color: satColors[idx],
        transparent: true,
        opacity: 0.35,
      });
      const line = new THREE.Line(lineGeo, lineMat);
      rootGroup.add(line);
      beamLines.push(line);

      // Flowing data packet on laser line
      const packetGeo = new THREE.SphereGeometry(0.08, 12, 12);
      const packetMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
      });
      const packet = new THREE.Mesh(packetGeo, packetMat);
      rootGroup.add(packet);
      dataPackets.push({ mesh: packet, progress: idx * 0.14, origin: pos });
    });

    threeStateRef.current.satelliteMeshes = satelliteMeshes;

    // 6. Interactive Threat Packet Pool for Attack Simulation
    const threatGroup = new THREE.Group();
    rootGroup.add(threatGroup);
    const threatPackets: THREE.Mesh[] = [];

    for (let i = 0; i < 12; i++) {
      const threatGeo = new THREE.TetrahedronGeometry(0.2, 0);
      const threatMat = new THREE.MeshBasicMaterial({
        color: 0xf43f5e,
        wireframe: true,
      });
      const threat = new THREE.Mesh(threatGeo, threatMat);
      threat.visible = false;
      threatGroup.add(threat);
      threatPackets.push(threat);
    }
    threeStateRef.current.threatPackets = threatPackets;

    // Defense Interceptor Lasers
    const laserGroup = new THREE.Group();
    rootGroup.add(laserGroup);
    threeStateRef.current.defenseLaserGroup = laserGroup;

    // 7. Undulating Multi-Color Cyber Particle Floor (1,200 particles)
    const particleCount = 1200;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const px = (Math.random() - 0.5) * 22;
      const pz = (Math.random() - 0.5) * 22;
      const py = -2.8 + Math.sin(px * 0.4) * 0.4;

      particlePositions[i * 3] = px;
      particlePositions[i * 3 + 1] = py;
      particlePositions[i * 3 + 2] = pz;

      // Color distribution: Cyan, Violet, Emerald, Amber, Pink
      const colorPick = satColors[i % satColors.length];
      const c = new THREE.Color(colorPick);
      particleColors[i * 3] = c.r;
      particleColors[i * 3 + 1] = c.g;
      particleColors[i * 3 + 2] = c.b;
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    threeStateRef.current.scene = scene;
    threeStateRef.current.camera = camera;
    threeStateRef.current.renderer = renderer;

    // 8. 60 FPS Render & Animation Loop
    let animId = 0;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Smooth mouse parallax interpolation
      const mouse = threeStateRef.current.mouse;
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      rootGroup.rotation.y = mouse.x * 0.75 + elapsed * 0.12 * orbitSpeed;
      rootGroup.rotation.x = mouse.y * 0.45;

      // Core rotation
      coreMesh.rotation.y += 0.015 * orbitSpeed;
      coreMesh.rotation.x += 0.01 * orbitSpeed;
      cageMesh.rotation.y -= 0.008 * orbitSpeed;
      cageMesh.rotation.z += 0.006 * orbitSpeed;

      // Concentric rings counter-rotation
      ring1.rotation.z += 0.018 * orbitSpeed;
      ring2.rotation.x += 0.014 * orbitSpeed;
      ring3.rotation.y -= 0.012 * orbitSpeed;

      // Data packet flow along laser lines
      dataPackets.forEach((dp) => {
        dp.progress = (dp.progress + delta * 0.45 * orbitSpeed) % 1.0;
        dp.mesh.position.lerpVectors(dp.origin, new THREE.Vector3(0, 0, 0), dp.progress);
      });

      // Shield Breathing & Pulsing
      const pulse = 1.0 + Math.sin(elapsed * 2.2) * 0.04;
      shieldMesh.scale.set(pulse, pulse, pulse);

      // Dynamic Particle Wave Undulation
      const positions = particleGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        const px = positions[i * 3];
        const pz = positions[i * 3 + 2];
        positions[i * 3 + 1] = -2.8 + Math.sin(elapsed * 1.5 + px * 0.5 + pz * 0.5) * 0.35;
      }
      particleGeo.attributes.position.needsUpdate = true;

      // Attack Simulation Logic
      if (threeStateRef.current.isAttacking) {
        threatPackets.forEach((tp, i) => {
          if (!tp.visible) return;
          const threatSpeed = 0.035;
          tp.position.x *= 1 - threatSpeed;
          tp.position.y *= 1 - threatSpeed;
          tp.position.z *= 1 - threatSpeed;
          tp.rotation.x += 0.05;
          tp.rotation.y += 0.08;

          // When threat hits shield radius (~2.0), trigger quantum laser blast & deflect
          if (tp.position.length() <= 2.1) {
            tp.visible = false;
            // Shield flash effect
            (shieldMat as THREE.MeshPhysicalMaterial).emissive.setHex(0xf43f5e);
            (shieldMat as THREE.MeshPhysicalMaterial).emissiveIntensity = 1.2;
            setTimeout(() => {
              (shieldMat as THREE.MeshPhysicalMaterial).emissive.setHex(0x0284c7);
              (shieldMat as THREE.MeshPhysicalMaterial).emissiveIntensity = 0.35;
            }, 120);
          }
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle Window Resize
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (container) container.innerHTML = "";
    };
  }, [orbitSpeed]);

  // Trigger Real-World Simulated Intrusion & Quantum Defense
  const handleSimulateAttack = () => {
    if (isAttackSimulating) return;
    setIsAttackSimulating(true);
    threeStateRef.current.isAttacking = true;
    setThreatVerdict("INTRUSION DETECTED: Volumetric SQL Injection & Replay Attack");

    // Spawn 10 red attack packets around perimeter
    const threats = threeStateRef.current.threatPackets;
    threats.forEach((tp, i) => {
      const angle = (i / threats.length) * Math.PI * 2;
      const dist = 7.5 + Math.random() * 2.0;
      tp.position.set(Math.cos(angle) * dist, (Math.random() - 0.5) * 4, Math.sin(angle) * dist);
      tp.visible = true;
    });

    const newThreatLog = {
      id: `threat-${Date.now()}`,
      time: "00:02.10",
      text: "CRITICAL: 12 Malicious Attack Payloads Inbound from 192.168.1.104",
      status: "threat" as const,
    };
    setDefenseLog((prev) => [newThreatLog, ...prev.slice(0, 4)]);

    setTimeout(() => {
      const blockLog = {
        id: `block-${Date.now()}`,
        time: "00:02.48",
        text: "DEFENSE SUCCESS: Quantum Shield Intercepted All Payloads • 0 Plaintext Leaked ✓",
        status: "blocked" as const,
      };
      setDefenseLog((prev) => [blockLog, ...prev.slice(0, 4)]);
      setThreatVerdict("DEFENSE ENGAGED: 100% Attack Deflected & Auto-Quarantined");
      threeStateRef.current.isAttacking = false;
      setIsAttackSimulating(false);
    }, 2800);
  };

  const handleSelectModuleClick = (slug: string) => {
    setActiveModuleSlug(slug);
    if (onSelectModule) onSelectModule(slug);
  };

  return (
    <div
      className={`relative w-full rounded-3xl overflow-hidden bg-gradient-to-b from-white via-indigo-50/40 to-cyan-50/30 border border-indigo-200/80 shadow-[0_20px_70px_-15px_rgba(79,70,229,0.12)] p-4 sm:p-7 ${className}`}
      onMouseMove={handleMouseMove}
    >
      {/* Top Colorful Command Bar */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-indigo-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 via-cyan-500 to-pink-500 p-[2px] shadow-lg shadow-indigo-500/20">
            <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
              <Shield className="w-5 h-5 text-indigo-600" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-black font-mono tracking-tight text-slate-900">
                FULL-PAGE 3D CRYPTOGRAPHIC DEFENSE MATRIX
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 border border-emerald-300 text-[10px] font-mono font-bold text-emerald-700">
                LIVE 60 FPS WEBGL
              </span>
            </div>
            <div className="text-xs text-slate-500 font-medium">
              Interactive 360° Real-World Security Simulation &bull; Drag or Move Mouse to Orbit
            </div>
          </div>
        </div>

        {/* Live Interactive Control Switches */}
        <div className="flex items-center gap-2">
          {/* Speed Switcher */}
          <button
            onClick={() => setOrbitSpeed((prev) => (prev === 1 ? 2 : 1))}
            className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-mono font-bold text-slate-700 shadow-sm transition"
          >
            ⚡ {orbitSpeed}x Orbit Speed
          </button>

          {/* Simulate Attack Trigger Button */}
          <button
            onClick={handleSimulateAttack}
            disabled={isAttackSimulating}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-black flex items-center gap-2 transition shadow-md active:scale-95 ${
              isAttackSimulating
                ? "bg-rose-500 text-white animate-pulse"
                : "bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 hover:opacity-95 text-white"
            }`}
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>{isAttackSimulating ? "DEFENDING ATTACK..." : "Simulate Real-World Attack"}</span>
          </button>
        </div>
      </div>

      {/* Main 3D Canvas Stage */}
      <div className="relative w-full h-[460px] sm:h-[540px] my-3 rounded-2xl overflow-hidden bg-gradient-to-b from-[#f8faff] via-[#edf2fe] to-[#e0f2fe] border border-indigo-100/80 shadow-inner">
        {/* Three.js Canvas Container */}
        <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

        {/* Floating Holographic Satellite Quick Selector */}
        <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-1.5 max-w-lg">
          {OSIVAULT_MODULES.map((mod) => {
            const isActive = activeModuleSlug === mod.slug;
            return (
              <button
                key={mod.slug}
                onClick={() => handleSelectModuleClick(mod.slug)}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-mono font-bold transition flex items-center gap-1.5 shadow-sm ${
                  isActive
                    ? "bg-white text-slate-900 border-2 shadow-md scale-105"
                    : "bg-white/80 hover:bg-white text-slate-600 border border-slate-200"
                }`}
                style={{
                  borderColor: isActive ? mod.accentColor : undefined,
                }}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: mod.accentColor }}
                />
                <span>.{mod.slug}</span>
              </button>
            );
          })}
        </div>

        {/* Floating Real-Time Threat Radar HUD */}
        {threatVerdict && (
          <div className="absolute top-4 right-4 z-20 max-w-sm p-3 rounded-2xl bg-white/95 backdrop-blur-md border border-rose-300 shadow-xl animate-fadeIn">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-rose-600 mb-1">
              <AlertTriangle className="w-4 h-4 animate-bounce shrink-0" />
              <span>SECURITY ATTACK TELEMETRY:</span>
            </div>
            <p className="text-[11px] font-mono text-slate-700 leading-tight">{threatVerdict}</p>
          </div>
        )}

        {/* Bottom Floating Terminal Defense Ledger */}
        <div className="absolute bottom-4 left-4 right-4 z-20 p-3 rounded-2xl bg-white/90 backdrop-blur-md border border-indigo-100 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-2 min-w-0">
            <Activity className="w-4 h-4 text-emerald-500 shrink-0 animate-pulse" />
            <div className="truncate text-slate-700">
              <span className="font-bold text-slate-900">Live Defense Log: </span>
              {defenseLog[0]?.text || "All 8 Modules Operating with Zero Plaintext Retention"}
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 text-[11px] text-slate-500 font-semibold">
            <span className="flex items-center gap-1 text-emerald-600 font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" /> 472/473 Tests Passing
            </span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1 text-cyan-600 font-bold">
              <Lock className="w-3.5 h-3.5" /> 0 Plaintext in RAM
            </span>
          </div>
        </div>
      </div>

      {/* 7 Distributed Security Domain Cards Strip */}
      <div className="relative z-20 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 pt-2">
        {OSIVAULT_MODULES.map((mod) => (
          <button
            key={mod.slug}
            onClick={() => handleSelectModuleClick(mod.slug)}
            className="p-2.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200/90 shadow-sm hover:shadow-md transition text-left group card-elevate rainbow-hover-ring"
          >
            <div className="flex items-center justify-between mb-1">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: mod.accentColor }}
              />
              <span className="text-[10px] font-mono font-bold text-slate-400 group-hover:text-slate-700">
                0{mod.id}
              </span>
            </div>
            <div className="text-xs font-bold font-mono text-slate-900 group-hover:text-indigo-600 transition truncate">
              {mod.namespace}
            </div>
            <div className="text-[10px] text-slate-500 truncate mt-0.5">
              {mod.shortTitle}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
