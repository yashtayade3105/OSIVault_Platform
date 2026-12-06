"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  Fingerprint,
  ShieldAlert,
  Cpu,
  KeyRound,
  Sparkles,
  CheckCircle2,
  RotateCcw,
  Zap,
} from "lucide-react";

type YubiKeyMode = "touch-fido2" | "dock-vault" | "cyber-defense" | "xray-chip";

export default function YubiKeyCyber3DShowcase() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<YubiKeyMode>("touch-fido2");
  const [touchPulseCount, setTouchPulseCount] = useState<number>(1048);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);

  const modeRef = useRef<YubiKeyMode>(mode);
  const autoRotateRef = useRef<boolean>(autoRotate);
  const pulseTriggerRef = useRef<number>(0);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  const handleTouchSensor = () => {
    pulseTriggerRef.current = performance.now();
    setTouchPulseCount((c) => c + 1);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 1100;
    const height = container.clientHeight || 540;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0.4, 2.5, 6.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.6;
    controls.maxDistance = 11.0;
    controls.target.set(0, 0.1, 0);

    // =========================================================================
    // 1. MULTI-POINT CYBERSECURITY STUDIO LIGHTING
    // =========================================================================
    scene.add(new THREE.AmbientLight(0xffffff, 1.3));

    const mainKeyLight = new THREE.DirectionalLight(0xfffbeb, 2.6);
    mainKeyLight.position.set(5, 8, 6);
    mainKeyLight.castShadow = true;
    scene.add(mainKeyLight);

    const cyanRim = new THREE.PointLight(0x06b6d4, 4.5, 18);
    cyanRim.position.set(-5, 3, 4);
    scene.add(cyanRim);

    const goldAccentLight = new THREE.PointLight(0xf59e0b, 3.8, 14);
    goldAccentLight.position.set(0, 4, 3);
    scene.add(goldAccentLight);

    const magentaBackLight = new THREE.PointLight(0xec4899, 3.5, 16);
    magentaBackLight.position.set(4, -2, -5);
    scene.add(magentaBackLight);

    // Cybernetic Hex-Grid Floor Reference
    const gridHelper = new THREE.GridHelper(22, 44, 0x38bdf8, 0x1e293b);
    gridHelper.position.y = -2.1;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.32;
    scene.add(gridHelper);

    // =========================================================================
    // 2. ULTRA-DETAILED 3D YUBIKEY 5C NFC HARDWARE ASSEMBLY
    // =========================================================================
    const yubiKeyGroup = new THREE.Group();
    scene.add(yubiKeyGroup);

    // A. Outer Matte Obsidian-Indigo Unibody Casing (splits open in X-Ray mode!)
    const topCasingMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      metalness: 0.45,
      roughness: 0.28,
      clearcoat: 0.6,
      clearcoatRoughness: 0.2,
      transparent: true,
      opacity: 1.0,
    });
    const bottomCasingMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e1b4b,
      metalness: 0.5,
      roughness: 0.32,
      clearcoat: 0.5,
      transparent: true,
      opacity: 1.0,
    });

    const topShell = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.13, 1.48), topCasingMat);
    topShell.position.set(-0.3, 0.07, 0);
    topShell.castShadow = true;
    yubiKeyGroup.add(topShell);

    const bottomShell = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.13, 1.48), bottomCasingMat);
    bottomShell.position.set(-0.3, -0.07, 0);
    bottomShell.castShadow = true;
    yubiKeyGroup.add(bottomShell);

    // Chamfered Anodized Cyan-Indigo Side Rails
    const railMat = new THREE.MeshStandardMaterial({
      color: 0x4f46e5,
      metalness: 0.85,
      roughness: 0.2,
      emissive: 0x312e81,
      emissiveIntensity: 0.4,
    });
    [-0.75, 0.75].forEach((zPos) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(3.22, 0.22, 0.06), railMat);
      rail.position.set(-0.3, 0, zPos);
      yubiKeyGroup.add(rail);
    });

    // B. Brushed 24K Gold Capacitive Touch Sensor Disc & Concentric Biometric Rings
    const sensorGroup = new THREE.Group();
    sensorGroup.position.set(-0.25, 0.15, 0);
    yubiKeyGroup.add(sensorGroup);

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      metalness: 0.95,
      roughness: 0.14,
      emissive: 0xb45309,
      emissiveIntensity: 0.25,
    });
    const goldDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.04, 48), goldMat);
    sensorGroup.add(goldDisc);

    // Concentric Biometric Fingerprint Ridges on Gold Sensor
    [0.16, 0.26, 0.36].forEach((rad) => {
      const ridge = new THREE.Mesh(
        new THREE.TorusGeometry(rad, 0.012, 12, 48),
        new THREE.MeshBasicMaterial({ color: 0xfffbeb })
      );
      ridge.rotation.x = Math.PI / 2;
      ridge.position.y = 0.025;
      sensorGroup.add(ridge);
    });

    // Glowing Emerald/Cyan Status LED Halo around Gold Touch Disc
    const ledHaloMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.9,
    });
    const ledHalo = new THREE.Mesh(new THREE.TorusGeometry(0.51, 0.024, 16, 64), ledHaloMat);
    ledHalo.rotation.x = Math.PI / 2;
    ledHalo.position.y = 0.01;
    sensorGroup.add(ledHalo);

    // Expanding Capacitive Touch Shockwave Rings
    const touchWaves: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const waveMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x38bdf8 : 0xfbbf24,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
      });
      const wave = new THREE.Mesh(new THREE.RingGeometry(0.48, 0.56, 48), waveMat);
      wave.rotation.x = -Math.PI / 2;
      wave.position.y = 0.04;
      sensorGroup.add(wave);
      touchWaves.push(wave);
    }

    // C. Keychain Eyelet Ring at Left Tail End
    const tailEyelet = new THREE.Mesh(
      new THREE.TorusGeometry(0.26, 0.055, 16, 40),
      goldMat
    );
    tailEyelet.rotation.x = Math.PI / 2;
    tailEyelet.position.set(-1.65, 0, 0);
    yubiKeyGroup.add(tailEyelet);

    // D. Reversible Titanium USB-C Connector Tip + 12 Gold Contact Pins (Right End)
    const usbGroup = new THREE.Group();
    usbGroup.position.set(1.65, 0, 0);
    yubiKeyGroup.add(usbGroup);

    const titaniumMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.92,
      roughness: 0.18,
    });
    const usbSleeve = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.16, 0.82), titaniumMat);
    usbGroup.add(usbSleeve);

    // 12 Individual 24K Gold-Plated USB-C Contact Pins
    for (let i = -5; i <= 5; i++) {
      const pin = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.175, 0.035), goldMat);
      pin.position.set(0.04, 0, i * 0.062);
      usbGroup.add(pin);
    }

    // E. Internal PCB, EAL6+ Secure Element Silicon Die & Copper NFC Antenna Coil (Visible in X-Ray!)
    const internalPcbGroup = new THREE.Group();
    internalPcbGroup.position.set(-0.3, 0, 0);
    yubiKeyGroup.add(internalPcbGroup);

    const pcbBoard = new THREE.Mesh(
      new THREE.BoxGeometry(2.9, 0.03, 1.32),
      new THREE.MeshStandardMaterial({
        color: 0x064e3b,
        metalness: 0.4,
        roughness: 0.4,
      })
    );
    internalPcbGroup.add(pcbBoard);

    // EAL6+ Cryptographic Co-Processor Silicon Die
    const secureElementChip = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.08, 0.68),
      new THREE.MeshStandardMaterial({
        color: 0x090d16,
        metalness: 0.8,
        roughness: 0.15,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.7,
      })
    );
    secureElementChip.position.set(0.55, 0.03, 0);
    internalPcbGroup.add(secureElementChip);

    // Gold Wire-Bond Traces on PCB
    for (let i = -3; i <= 3; i++) {
      const trace = new THREE.Mesh(
        new THREE.BoxGeometry(2.2, 0.04, 0.025),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
      );
      trace.position.set(0, 0.02, i * 0.16);
      internalPcbGroup.add(trace);
    }

    // Copper NFC Induction Coil Loops
    const nfcCoil = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.018, 12, 48),
      new THREE.MeshStandardMaterial({
        color: 0xf97316,
        metalness: 0.9,
        roughness: 0.2,
        emissive: 0xea580c,
        emissiveIntensity: 0.4,
      })
    );
    nfcCoil.rotation.x = Math.PI / 2;
    nfcCoil.position.set(-0.45, 0.025, 0);
    internalPcbGroup.add(nfcCoil);

    // =========================================================================
    // 3. RIGHT-SIDE 3D OSIVAULT ZERO-TRUST CRYPTOGRAPHIC SERVER CORE & SHIELD
    // =========================================================================
    const vaultCoreGroup = new THREE.Group();
    vaultCoreGroup.position.set(2.9, 0, 0);
    scene.add(vaultCoreGroup);

    const coreIcosahedron = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.95, 1),
      new THREE.MeshPhysicalMaterial({
        color: 0x4f46e5,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.45,
        metalness: 0.7,
        roughness: 0.15,
        wireframe: false,
        flatShading: true,
      })
    );
    vaultCoreGroup.add(coreIcosahedron);

    const coreWireframe = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.18, 1),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        wireframe: true,
        transparent: true,
        opacity: 0.45,
      })
    );
    vaultCoreGroup.add(coreWireframe);

    // 3 Orbiting Merkle & Compliance Rings around Server Core
    const orbitRings: THREE.Mesh[] = [];
    [
      { r: 1.45, color: 0x06b6d4 },
      { r: 1.72, color: 0xec4899 },
      { r: 1.98, color: 0x10b981 },
    ].forEach((cfg, idx) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(cfg.r, 0.022, 16, 80),
        new THREE.MeshBasicMaterial({
          color: cfg.color,
          transparent: true,
          opacity: 0.7,
        })
      );
      ring.rotation.x = idx * 0.8;
      ring.rotation.y = idx * 0.6;
      vaultCoreGroup.add(ring);
      orbitRings.push(ring);
    });

    // Hexagonal Force-Field Shield Dome (Active in Cyber-Defense Mode)
    const shieldDomeMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.0,
    });
    const shieldDome = new THREE.Mesh(new THREE.SphereGeometry(2.35, 24, 24), shieldDomeMat);
    vaultCoreGroup.add(shieldDome);

    // =========================================================================
    // 4. CRYPTOGRAPHIC DATA PACKETS & RED CYBER-ATTACK MISSILES
    // =========================================================================
    const cryptoPackets: { mesh: THREE.Mesh; progress: number; speed: number; offset: number }[] =
      [];
    for (let i = 0; i < 18; i++) {
      const pkt = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.08, 0),
        new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? 0x38bdf8 : 0xfbbf24,
        })
      );
      scene.add(pkt);
      cryptoPackets.push({
        mesh: pkt,
        progress: i / 18,
        speed: 0.008 + (i % 4) * 0.002,
        offset: (i - 9) * 0.12,
      });
    }

    // Red Cyber-Attack Projectiles (Intercepted by YubiKey Hardware Shield!)
    const attackMissiles: { mesh: THREE.Mesh; angle: number; dist: number; speed: number }[] = [];
    for (let i = 0; i < 10; i++) {
      const missile = new THREE.Mesh(
        new THREE.ConeGeometry(0.09, 0.32, 8),
        new THREE.MeshBasicMaterial({ color: 0xf43f5e })
      );
      scene.add(missile);
      attackMissiles.push({
        mesh: missile,
        angle: (i / 10) * Math.PI * 2,
        dist: 4.5 + (i % 3) * 0.8,
        speed: 0.045 + (i % 3) * 0.01,
      });
    }

    // =========================================================================
    // 5. 60 FPS REAL-TIME 3D ANIMATION LOOP
    // =========================================================================
    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const now = performance.now();
      const currentMode = modeRef.current;

      controls.autoRotate = autoRotateRef.current;
      controls.autoRotateSpeed = 0.85;

      // A. YubiKey Position, Rotation & X-Ray Shell Separation
      const targetKeyX = currentMode === "dock-vault" ? 0.15 : -1.25;
      yubiKeyGroup.position.x = THREE.MathUtils.lerp(yubiKeyGroup.position.x, targetKeyX, 0.08);
      yubiKeyGroup.position.y = Math.sin(t * 2.2) * 0.08;
      yubiKeyGroup.rotation.x =
        currentMode === "xray-chip" ? 0.45 + Math.sin(t * 1.2) * 0.1 : 0.25 + Math.sin(t * 1.5) * 0.06;
      yubiKeyGroup.rotation.z = Math.sin(t * 1.1) * 0.04;

      // Exploded X-Ray Mode: separate top & bottom casing and make them translucent glass!
      const isXray = currentMode === "xray-chip";
      const targetTopY = isXray ? 0.62 : 0.07;
      const targetBotY = isXray ? -0.62 : -0.07;
      const targetShellOpacity = isXray ? 0.24 : 1.0;

      topShell.position.y = THREE.MathUtils.lerp(topShell.position.y, targetTopY, 0.08);
      bottomShell.position.y = THREE.MathUtils.lerp(bottomShell.position.y, targetBotY, 0.08);
      topCasingMat.opacity = THREE.MathUtils.lerp(topCasingMat.opacity, targetShellOpacity, 0.1);
      bottomCasingMat.opacity = THREE.MathUtils.lerp(
        bottomCasingMat.opacity,
        targetShellOpacity,
        0.1
      );

      // B. Capacitive Touch Sensor Shockwaves (Continuous in touch-fido2 mode + manual pulse)
      const manualElapsed = now - pulseTriggerRef.current;
      const isPulsing = currentMode === "touch-fido2" || manualElapsed < 1800;

      touchWaves.forEach((wave, idx) => {
        const mat = wave.material as THREE.MeshBasicMaterial;
        if (isPulsing) {
          const phase = ((t * 1.4 + idx * 0.33) % 1.0);
          const scale = 1.0 + phase * 3.2;
          wave.scale.set(scale, scale, 1);
          mat.opacity = (1.0 - phase) * 0.85;
        } else {
          mat.opacity = THREE.MathUtils.lerp(mat.opacity, 0, 0.1);
        }
      });

      ledHaloMat.color.setHex(
        currentMode === "cyber-defense" ? 0x10b981 : isPulsing ? 0x38bdf8 : 0x10b981
      );

      // C. Vault Core & Orbiting Merkle Rings
      coreIcosahedron.rotation.y = t * 0.7;
      coreIcosahedron.rotation.x = t * 0.4;
      coreWireframe.rotation.y = -t * 0.5;
      orbitRings.forEach((ring, i) => {
        ring.rotation.x += 0.01 * (i + 1);
        ring.rotation.y += 0.014 * (i % 2 === 0 ? 1 : -1);
      });

      // D. Stream Cryptographic Packets from YubiKey USB-C Tip to Server Vault Core
      const startX = yubiKeyGroup.position.x + 2.0;
      const endX = vaultCoreGroup.position.x;

      cryptoPackets.forEach((pkt) => {
        pkt.progress = (pkt.progress + pkt.speed) % 1.0;
        const p = pkt.progress;
        pkt.mesh.position.x = THREE.MathUtils.lerp(startX, endX, p);
        pkt.mesh.position.y =
          Math.sin(p * Math.PI * 2 + t * 4) * 0.35 + pkt.offset * (1 - Math.abs(p - 0.5));
        pkt.mesh.position.z = Math.cos(p * Math.PI * 2 + t * 4) * 0.35;
        pkt.mesh.rotation.x += 0.08;
        pkt.mesh.rotation.y += 0.08;
      });

      // E. Cyber-Attack Missiles & Hexagonal Force-Field Shield Deflection
      const isDefense = currentMode === "cyber-defense";
      shieldDomeMat.opacity = THREE.MathUtils.lerp(
        shieldDomeMat.opacity,
        isDefense ? 0.32 + Math.sin(t * 8) * 0.1 : 0.0,
        0.1
      );
      shieldDome.rotation.y = t * 0.6;

      attackMissiles.forEach((m, idx) => {
        m.mesh.visible = isDefense;
        if (isDefense) {
          m.dist -= m.speed;
          if (m.dist < 2.38) {
            // Deflected at the shield dome boundary (r = 2.35)!
            m.dist = 5.4;
            m.angle += 0.7;
          }
          const mx = vaultCoreGroup.position.x + Math.cos(m.angle + t * 0.2) * m.dist;
          const my = Math.sin(idx * 1.5 + t) * 1.1;
          const mz = Math.sin(m.angle + t * 0.2) * m.dist;
          m.mesh.position.set(mx, my, mz);
          m.mesh.lookAt(vaultCoreGroup.position);
        }
      });

      controls.update();
      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1100;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      controls.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="rounded-[32px] p-[2px] bg-gradient-to-r from-indigo-500 via-cyan-400 via-pink-500 to-amber-400 shadow-2xl shadow-indigo-500/15">
        <div className="rounded-[30px] bg-slate-950 text-white overflow-hidden">
          {/* Top Bar: Title, Live Hardware Telemetry & Interactive 3D Mode Switcher */}
          <div className="p-6 sm:p-8 border-b border-slate-800/90 bg-gradient-to-r from-slate-950 via-indigo-950/70 to-slate-950 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-xs font-mono font-bold text-amber-300">
                <KeyRound className="w-3.5 h-3.5 text-amber-400" />
                INTERACTIVE 3D HARDWARE SECURITY KEY &amp; ZERO-TRUST VAULT ENGINE
              </div>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
                YubiKey 5C NFC{" "}
                <span className="bg-gradient-to-r from-amber-300 via-cyan-300 to-pink-400 bg-clip-text text-transparent">
                  3D FIDO2 Hardware Architecture
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Inspect our full-scale 3D hardware key powering{" "}
                <code className="text-cyan-300 font-mono">osivault.auth</code> (NIST SP 800-63B
                AAL3 WebAuthn Level 3) and{" "}
                <code className="text-pink-300 font-mono">osivault.sftp</code> (Dual-YubiKey
                Superuser Gate &amp; <code className="text-emerald-300 font-mono">0x00</code> RAM
                Zero-Wipe). Drag to rotate 360&deg; or switch simulation modes below.
              </p>
            </div>

            {/* 4 Interactive 3D Hardware Modes */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                {
                  id: "touch-fido2" as const,
                  label: "FIDO2 Capacitive Touch",
                  icon: Fingerprint,
                },
                {
                  id: "dock-vault" as const,
                  label: "Dock USB-C Vault Key",
                  icon: Zap,
                },
                {
                  id: "cyber-defense" as const,
                  label: "Deflect Cyber Attack",
                  icon: ShieldAlert,
                },
                {
                  id: "xray-chip" as const,
                  label: "3D X-Ray Secure Element",
                  icon: Cpu,
                },
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => setMode(btn.id)}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-mono font-bold transition flex items-center gap-1.5 border ${
                    mode === btn.id
                      ? "bg-gradient-to-r from-indigo-600 via-cyan-500 to-emerald-500 text-white border-white/40 shadow-lg shadow-cyan-500/20 scale-[1.02]"
                      : "bg-slate-900/90 hover:bg-slate-800 text-slate-300 border-slate-700"
                  }`}
                >
                  <span>{btn.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Main Full-Width 3D WebGL Viewport */}
          <div className="relative h-[440px] sm:h-[520px] w-full bg-[radial-gradient(ellipse_at_center,_#172042_0%,_#090d1a_75%)]">
            {/* Top-Left Live Hardware Telemetry Overlay */}
            <div className="pointer-events-none absolute top-4 left-4 z-20 flex flex-wrap items-center gap-2">
              <div className="px-3 py-1.5 rounded-xl bg-slate-950/80 border border-amber-400/40 backdrop-blur-md text-[11px] font-mono text-amber-300 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                <span>YubiKey 5C NFC &bull; EAL6+ Secure Element</span>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-slate-950/80 border border-emerald-400/40 backdrop-blur-md text-[11px] font-mono text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Monotonic Sign Count: #{touchPulseCount} (Clone-Safe)</span>
              </div>
            </div>

            {/* Top-Right Interactive Controls */}
            <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
              <button
                onClick={handleTouchSensor}
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-mono text-xs font-black flex items-center gap-1.5 shadow-lg shadow-amber-500/25 transition hover:scale-105"
              >
                <Fingerprint className="w-4 h-4" />
                <span>Touch 24K Gold Sensor</span>
              </button>
              <button
                onClick={() => setAutoRotate(!autoRotate)}
                className="px-3 py-2 rounded-xl bg-slate-900/85 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-cyan-300 flex items-center gap-1.5 backdrop-blur-md transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{autoRotate ? "Orbit: Auto" : "Orbit: Manual"}</span>
              </button>
            </div>

            {/* 3D Canvas Container */}
            <div
              ref={mountRef}
              className="w-full h-full cursor-grab active:cursor-grabbing"
            />

            {/* Bottom 4-Stage Hardware Cryptography Callout Bar */}
            <div className="pointer-events-none absolute inset-x-4 bottom-4 z-20 grid grid-cols-1 sm:grid-cols-4 gap-2.5">
              {[
                {
                  step: "STAGE 01",
                  title: "24K Gold Capacitive Touch",
                  spec: "Physical human presence check blocks remote malware & phishing",
                  color: "border-amber-400/40 text-amber-300",
                },
                {
                  step: "STAGE 02",
                  title: "EAL6+ FIDO2 Signature",
                  spec: "Private key never leaves silicon die; increments sign_count",
                  color: "border-cyan-400/40 text-cyan-300",
                },
                {
                  step: "STAGE 03",
                  title: "Dual-Slot Primary & Backup",
                  spec: "2 hardware YubiKeys enforced per SFTP Superuser (Max 3 users)",
                  color: "border-pink-400/40 text-pink-300",
                },
                {
                  step: "STAGE 04",
                  title: "0x00 RAM Zero-Wipe Gate",
                  spec: "Unlocks OSIV AES-256-GCM streams into RAM & wipes on exit",
                  color: "border-emerald-400/40 text-emerald-300",
                },
              ].map((card) => (
                <div
                  key={card.step}
                  className={`p-3 rounded-2xl bg-slate-950/85 backdrop-blur-md border ${card.color}`}
                >
                  <div className="text-[10px] font-mono font-black flex items-center justify-between">
                    <span>{card.step}</span>
                    <Sparkles className="w-3 h-3 opacity-80" />
                  </div>
                  <div className="text-xs font-black text-white mt-0.5">{card.title}</div>
                  <div className="text-[11px] text-slate-300 mt-0.5 leading-snug">{card.spec}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
