"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { OSIVAULT_MODULES } from "@/data/osivault-data";

export default function HeroVaultCore3D({
  onSelectModule,
}: {
  onSelectModule?: (slug: string) => void;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIdxRef = useRef(0);

  useEffect(() => {
    activeIdxRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(0, 0.75, 9.1);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Rich Colorful Studio Lights
    scene.add(new THREE.AmbientLight(0xffffff, 1.15));

    const cyanLight = new THREE.PointLight(0x06b6d4, 6, 25);
    cyanLight.position.set(5, 5, 5);
    scene.add(cyanLight);

    const magentaLight = new THREE.PointLight(0xec4899, 5.5, 25);
    magentaLight.position.set(-5, 3, 4);
    scene.add(magentaLight);

    const amberLight = new THREE.PointLight(0xf59e0b, 4.5, 25);
    amberLight.position.set(0, -5, 5);
    scene.add(amberLight);

    const emeraldLight = new THREE.PointLight(0x10b981, 4.5, 25);
    emeraldLight.position.set(3, -3, -4);
    scene.add(emeraldLight);

    // Main Root Group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Central Prismatic Multi-Layered Vault Core
    const innerCoreGeo = new THREE.OctahedronGeometry(0.92, 2);
    const innerCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x4f46e5,
      emissiveIntensity: 0.75,
      metalness: 0.35,
      roughness: 0.1,
      clearcoat: 1.0,
      flatShading: true,
    });
    const innerCore = new THREE.Mesh(innerCoreGeo, innerCoreMat);
    rootGroup.add(innerCore);

    // Outer Iridescent Crystal Shell
    const crystalGeo = new THREE.IcosahedronGeometry(1.42, 1);
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xa855f7,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.35,
      wireframe: true,
      transparent: true,
      opacity: 0.75,
    });
    const crystalShell = new THREE.Mesh(crystalGeo, crystalMat);
    rootGroup.add(crystalShell);

    // 2. Three Vibrant Rainbow Gyroscope Rings
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.1, 0.032, 20, 120),
      new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.85 })
    );
    ring1.rotation.x = Math.PI / 2.4;
    rootGroup.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.65, 0.028, 20, 120),
      new THREE.MeshBasicMaterial({ color: 0xec4899, transparent: true, opacity: 0.75 })
    );
    ring2.rotation.y = Math.PI / 3;
    ring2.rotation.x = Math.PI / 5;
    rootGroup.add(ring2);

    const ring3 = new THREE.Mesh(
      new THREE.TorusGeometry(3.25, 0.025, 20, 140),
      new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.65 })
    );
    ring3.rotation.x = -Math.PI / 3.1;
    rootGroup.add(ring3);

    // 3. Eight Distinct 3D Orbital Module Satellites + Live Data Packets
    const orbitGroup = new THREE.Group();
    rootGroup.add(orbitGroup);

    const moduleColors = [
      0x06b6d4, // fields - Cyan
      0x10b981, // audit - Emerald
      0x8b5cf6, // auth - Violet
      0xf59e0b, // sftp - Amber
      0x3b82f6, // tokens - Electric Blue
      0xec4899, // sign - Hot Pink
      0x14b8a6, // watch - Teal
      0x9333ea, // pqc - Purple
    ];

    const satellites: {
      group: THREE.Group;
      mesh: THREE.Mesh;
      halo: THREE.Mesh;
      packet: THREE.Mesh;
      pos: THREE.Vector3;
      color: number;
    }[] = [];

    OSIVAULT_MODULES.forEach((_, idx) => {
      const angle = (idx / OSIVAULT_MODULES.length) * Math.PI * 2;
      const radius = 3.15;
      const yOffset = Math.sin(angle * 2) * 0.85;
      const nodePos = new THREE.Vector3(
        Math.cos(angle) * radius,
        yOffset,
        Math.sin(angle) * radius
      );

      const satGroup = new THREE.Group();
      satGroup.position.copy(nodePos);
      orbitGroup.add(satGroup);

      // Module-specific 3D miniature shape
      let geo: THREE.BufferGeometry;
      if (idx === 0) geo = new THREE.BoxGeometry(0.46, 0.46, 0.46); // fields cube
      else if (idx === 1) geo = new THREE.OctahedronGeometry(0.34, 0); // audit diamond
      else if (idx === 2) geo = new THREE.CylinderGeometry(0.28, 0.28, 0.48, 6); // auth hex
      else if (idx === 3) geo = new THREE.TorusGeometry(0.24, 0.09, 12, 24); // sftp tunnel ring
      else if (idx === 4) geo = new THREE.DodecahedronGeometry(0.32, 0); // tokens crystal
      else if (idx === 5) geo = new THREE.ConeGeometry(0.32, 0.52, 4); // sign pyramid seal
      else if (idx === 6) geo = new THREE.SphereGeometry(0.3, 18, 18); // watch radar sphere
      else geo = new THREE.IcosahedronGeometry(0.34, 0); // pqc quantum shield

      const mat = new THREE.MeshPhysicalMaterial({
        color: moduleColors[idx],
        emissive: moduleColors[idx],
        emissiveIntensity: 0.65,
        metalness: 0.4,
        roughness: 0.15,
      });
      const mesh = new THREE.Mesh(geo, mat);
      satGroup.add(mesh);

      // Glowing Halo Ring around each satellite
      const halo = new THREE.Mesh(
        new THREE.RingGeometry(0.42, 0.5, 32),
        new THREE.MeshBasicMaterial({
          color: moduleColors[idx],
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.75,
        })
      );
      satGroup.add(halo);

      // Energy Beam connecting Core (0,0,0) to Satellite
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        nodePos.clone(),
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: moduleColors[idx],
        transparent: true,
        opacity: 0.55,
      });
      orbitGroup.add(new THREE.Line(lineGeo, lineMat));

      // Animated Data Packet sphere traveling along the beam
      const packet = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      orbitGroup.add(packet);

      satellites.push({
        group: satGroup,
        mesh,
        halo,
        packet,
        pos: nodePos,
        color: moduleColors[idx],
      });
    });

    // 4. Multi-Color Prismatic Starfield Particles
    const particleCount = 240;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0x06b6d4),
      new THREE.Color(0xec4899),
      new THREE.Color(0xf59e0b),
      new THREE.Color(0x10b981),
      new THREE.Color(0x8b5cf6),
    ];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 13;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse Parallax Interaction
    let targetX = 0;
    let targetY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      targetX = x * 0.5;
      targetY = y * 0.38;
    };
    container.addEventListener("mousemove", handleMouseMove);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let frameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      innerCore.rotation.y = t * 0.55;
      innerCore.rotation.x = t * 0.35;
      const pulse = 1 + Math.sin(t * 2.8) * 0.06;
      innerCore.scale.set(pulse, pulse, pulse);

      crystalShell.rotation.y = -t * 0.35;
      crystalShell.rotation.z = t * 0.25;

      ring1.rotation.z = t * 0.55;
      ring2.rotation.x = Math.PI / 5 + t * 0.4;
      ring3.rotation.y = -t * 0.45;

      orbitGroup.rotation.y = t * 0.28;

      satellites.forEach((sat, idx) => {
        sat.mesh.rotation.x = t * 1.4 + idx;
        sat.mesh.rotation.y = t * 1.1 + idx;
        sat.halo.lookAt(camera.position);

        // Scale up currently highlighted module satellite
        const isCurrent = idx === activeIdxRef.current;
        const targetScale = isCurrent ? 1.45 : 1.0;
        sat.group.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);

        // Move data packet along the beam between core and satellite
        const prog = (t * 0.75 + idx * 0.14) % 1;
        sat.packet.position.copy(sat.pos).multiplyScalar(prog);
      });

      rootGroup.rotation.y += (targetX - rootGroup.rotation.y) * 0.06;
      rootGroup.rotation.x += (-targetY - rootGroup.rotation.x) * 0.06;

      particles.rotation.y = t * 0.05;

      renderer.render(scene, camera);
    };
    animate();

    const pulseInterval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % OSIVAULT_MODULES.length);
    }, 3200);

    return () => {
      clearInterval(pulseInterval);
      cancelAnimationFrame(frameId);
      container.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, []);

  const currentMod = OSIVAULT_MODULES[activeIndex];

  return (
    <div className="relative w-full h-[500px] sm:h-[560px] rounded-[28px] p-[2px] bg-gradient-to-br from-indigo-500 via-cyan-400 via-pink-500 to-amber-400 shadow-2xl shadow-indigo-500/20 select-none">
      <div className="relative w-full h-full rounded-[26px] bg-gradient-to-br from-[#0c122e] via-[#151944] to-[#1e113a] overflow-hidden flex items-center justify-center">
        {/* Vibrant Multi-Color Aurora Glows inside 3D Stage */}
        <div className="pointer-events-none absolute -top-16 -left-16 w-72 h-72 rounded-full bg-cyan-500/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -right-16 w-72 h-72 rounded-full bg-pink-500/30 blur-3xl" />
        <div className="pointer-events-none absolute top-1/3 right-1/4 w-56 h-56 rounded-full bg-amber-400/20 blur-3xl" />

        {/* 3D WebGL Mount */}
        <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing z-10" />

        {/* Top-Left Live 3D Constellation Badge */}
        <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-4 py-2.5 shadow-lg">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" />
              <span>INTERACTIVE 3D CRYPTO CONSTELLATION</span>
            </div>
            <div className="text-xs text-white/90 mt-0.5 font-mono">
              Orbiting: <strong className="text-amber-300">{currentMod.namespace}</strong> &mdash;{" "}
              <span className="text-cyan-200">{currentMod.shortTitle}</span>
            </div>
          </div>

          <Link
            href={`/modules/${currentMod.slug}`}
            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-mono font-black text-[11px] flex items-center gap-1 shadow-md hover:scale-105 transition"
          >
            <span>Open {currentMod.namespace} 3D Page</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Bottom Interactive 7-Module Orbital Selector Pills */}
        <div className="absolute bottom-3.5 inset-x-3.5 z-20 flex flex-wrap items-center justify-center gap-1.5 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-2.5 shadow-2xl">
          {OSIVAULT_MODULES.map((mod, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={mod.slug}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  setActiveIndex(idx);
                  onSelectModule?.(mod.slug);
                }}
                className={`px-2.5 py-1.5 rounded-xl text-[11px] font-mono font-bold transition-all duration-200 flex items-center gap-1.5 ${
                  isCurrent
                    ? "bg-white text-slate-950 shadow-lg scale-105"
                    : "bg-slate-900/60 text-white/80 border border-white/15 hover:bg-white/20 hover:text-white"
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: mod.accentColor }}
                />
                <span>.{mod.slug}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
