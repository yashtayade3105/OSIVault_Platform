"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { ShieldAlert, Zap, Eye, Camera } from "lucide-react";

interface ModuleScene3DProps {
  slug: string;
  accentColor: string;
  namespace: string;
  complianceCode: string;
}

type SimMode = "normal" | "attack" | "xray";
type CamPreset = "orbit" | "top" | "zoom";

const MODULE_3D_BLUEPRINTS: Record<
  string,
  {
    title: string;
    stages: { step: string; label: string; color: string }[];
    normalStatus: string;
    attackStatus: string;
  }
> = {
  fields: {
    title: "3D Dual-Stream HKDF + AES-256-GCM + Blind Index Pipeline",
    stages: [
      { step: "01", label: "Plaintext ePHI Input", color: "#38bdf8" },
      { step: "02", label: "HKDF-SHA256 Key Splitter", color: "#a855f7" },
      { step: "03", label: "AES-256-GCM Cipher + 16B Tag", color: "#06b6d4" },
      { step: "04", label: "HMAC Blind Index O(1) B-Tree", color: "#10b981" },
    ],
    normalStatus: "ACTIVE: 12B Nonce + AES-256-GCM Ciphertext + O(1) SearchHash Streaming",
    attackStatus: "TAMPER BLOCKED: 1-Bit Ciphertext Flip Detected by 16-Byte GCM Auth Tag!",
  },
  audit: {
    title: "3D 5-Block SHA-256 Merkle Hash-Chain & Immutability Shield",
    stages: [
      { step: "01", label: "Genesis 0x000..000 Anchor", color: "#34d399" },
      { step: "02", label: "5 Linked SHA-256 Blocks", color: "#10b981" },
      { step: "03", label: "prev_hash == entry_hash Beam", color: "#06b6d4" },
      { step: "04", label: "PostgreSQL Append-Only Shield", color: "#f59e0b" },
    ],
    normalStatus: "VERIFIED: All 5 Ledger Blocks Cryptographically Linked (0 Breaks)",
    attackStatus: "ALERT: SQL UPDATE on Block #3 Fractured Chain -> AuditChainBrokenError!",
  },
  auth: {
    title: "3D Sliding-Window Firewall + 64MB Argon2id Cube + YubiKey TOTP",
    stages: [
      { step: "01", label: "Sliding-Window Rate Shield", color: "#f43f5e" },
      { step: "02", label: "3x3x3 Argon2id 64MB RAM Cube", color: "#8b5cf6" },
      { step: "03", label: "Hardware YubiKey / TOTP Ring", color: "#f59e0b" },
      { step: "04", label: "Zero-Trust Verified Session", color: "#10b981" },
    ],
    normalStatus: "ACTIVE: Argon2id (64MB, 3-Iter) + RFC 6238 TOTP Window Verified",
    attackStatus: "DEFLECTED: Brute-Force Credential Flood Blocked at Sliding-Window Shield!",
  },
  sftp: {
    title: "3D Host-Key Pinned SSH Helix Tunnel & Atomic .tmp Rename",
    stages: [
      { step: "01", label: "Django Vault + 0x00 RAM Wipe", color: "#10b981" },
      { step: "02", label: "Armored SSH Helix Tunnel", color: "#f59e0b" },
      { step: "03", label: "Ed25519 Host-Key Scanner Gate", color: "#06b6d4" },
      { step: "04", label: "Atomic .tmp -> Final Vault Lock", color: "#ec4899" },
    ],
    normalStatus: "STREAMING: Ed25519 Fingerprint Pinned + Atomic .tmp Upload Verified",
    attackStatus: "MITM ABORTED: Unpinned Rogue SSH Host Key Blocked at Scanner Gate!",
  },
  tokens: {
    title: "3D CSPRNG Token Mint & One-Way SHA-256 Database Split Barrier",
    stages: [
      { step: "01", label: "CSPRNG Entropy Core (256-bit)", color: "#3b82f6" },
      { step: "02", label: "Raw osiv_ Token to User", color: "#06b6d4" },
      { step: "03", label: "One-Way SHA-256 Split Barrier", color: "#ec4899" },
      { step: "04", label: "DB Hash Matrix + TTL Ring", color: "#10b981" },
    ],
    normalStatus: "SECURE SPLIT: Raw Token Sent to Client | Only SHA-256 Hash Stored in DB",
    attackStatus: "DB DUMP SAFE: Attacker Only Sees Irreversible SHA-256 Hashes (0 Raw Tokens)!",
  },
  sign: {
    title: "3D Canonical JSON Sorter + HMAC-SHA256 Stamp + 300s Replay Gate",
    stages: [
      { step: "01", label: "Canonical JSON Key Sorter", color: "#a855f7" },
      { step: "02", label: "HMAC-SHA256 Seal Press", color: "#ec4899" },
      { step: "03", label: "300s Timestamp Window Gate", color: "#06b6d4" },
      { step: "04", label: "Constant-Time Verify Output", color: "#10b981" },
    ],
    normalStatus: "VERIFIED: Canonical Payload Stamped & Within 300s Freshness Window",
    attackStatus: "REPLAY DROPPED: Stale Webhook (t - 450s) Vaporized at Timestamp Gate!",
  },
  watch: {
    title: "3D Multi-Ring Cyber Threat Radar Dome & Anomaly Quarantine",
    stages: [
      { step: "01", label: "8 Live Actor/IP Telemetry Nodes", color: "#38bdf8" },
      { step: "02", label: "360° Volumetric Threat Radar", color: "#14b8a6" },
      { step: "03", label: "5-Detector Rule Engine Core", color: "#f59e0b" },
      { step: "04", label: "Auto-Quarantine Containment", color: "#f43f5e" },
    ],
    normalStatus: "MONITORING: 5 Detectors Scanning BruteForce, NewIP, OffHours, BulkExport",
    attackStatus: "CRITICAL ANOMALY LOCKED: 3 Malicious IP Nodes Contained in 3D Quarantine!",
  },
  pqc: {
    title: "3D Post-Quantum SLH-DSA Hybrid Envelope & OSV2-KEM Tunnel",
    stages: [
      { step: "01", label: "PQCPolicy Lattice-Free Gate", color: "#9333ea" },
      { step: "02", label: "Ed25519 + SLH-DSA Dual Sign", color: "#06b6d4" },
      { step: "03", label: "OSV2-PQC$ Envelope Bind", color: "#ec4899" },
      { step: "04", label: "OSV2-KEM$ HKDF Seal Core", color: "#10b981" },
    ],
    normalStatus: "QUANTUM SAFE: Dual Hybrid Signature Verified Under POLICY_POST_ANTHROPIC_STRICT",
    attackStatus: "BLOCKED: Lattice-Only Primitive Rejected by PQCPolicy Gate!",
  },
};

export default function ModuleScene3D({
  slug,
  accentColor,
  namespace,
  complianceCode,
}: ModuleScene3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [simMode, setSimMode] = useState<SimMode>("normal");
  const [camPreset, setCamPreset] = useState<CamPreset>("orbit");

  const simModeRef = useRef<SimMode>("normal");
  const camPresetRef = useRef<CamPreset>("orbit");

  useEffect(() => {
    simModeRef.current = simMode;
  }, [simMode]);

  useEffect(() => {
    camPresetRef.current = camPreset;
  }, [camPreset]);

  const blueprint = MODULE_3D_BLUEPRINTS[slug] || MODULE_3D_BLUEPRINTS.fields;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(0, 0.9, 8.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const colorHex = new THREE.Color(accentColor || "#06b6d4");

    // Vibrant Studio Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const mainLight = new THREE.PointLight(colorHex, 6, 30);
    mainLight.position.set(5, 5, 6);
    scene.add(mainLight);

    const pinkLight = new THREE.PointLight(0xec4899, 4.5, 25);
    pinkLight.position.set(-5, 3, 4);
    scene.add(pinkLight);

    const cyanLight = new THREE.PointLight(0x06b6d4, 4.5, 25);
    cyanLight.position.set(0, -5, 5);
    scene.add(cyanLight);

    const group = new THREE.Group();
    scene.add(group);

    // Subtle 3D Floor Reference Grid
    const gridHelper = new THREE.GridHelper(11, 22, colorHex, 0x334155);
    gridHelper.position.y = -2.15;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.28;
    group.add(gridHelper);

    const animatedObjects: ((t: number, mode: SimMode) => void)[] = [];

    // ========================================================================
    // 1. OSIVAULT.FIELDS: Plaintext -> HKDF Splitter -> AES-256-GCM + B-Tree
    // ========================================================================
    if (slug === "fields") {
      // Stage 1: Left Plaintext Input Cube
      const plainCube = new THREE.Mesh(
        new THREE.BoxGeometry(0.75, 0.75, 0.75),
        new THREE.MeshPhysicalMaterial({
          color: 0x38bdf8,
          emissive: 0x0284c7,
          emissiveIntensity: 0.55,
          metalness: 0.5,
          roughness: 0.2,
        })
      );
      plainCube.position.set(-2.9, 0, 0);
      group.add(plainCube);

      // Stage 2: Center-Left HKDF-SHA256 Prismatic Splitter Crystal
      const hkdfPrism = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.85, 0),
        new THREE.MeshPhysicalMaterial({
          color: 0xa855f7,
          emissive: 0x7e22ce,
          emissiveIntensity: 0.7,
          metalness: 0.3,
          roughness: 0.1,
          flatShading: true,
        })
      );
      hkdfPrism.position.set(-0.9, 0, 0);
      group.add(hkdfPrism);

      // Stage 3: Top-Right AES-256-GCM Dual Vault Core + 16B Auth Tag Ring
      const aesGroup = new THREE.Group();
      aesGroup.position.set(1.85, 0.95, 0);
      group.add(aesGroup);

      const aesCore = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.95, 0.95),
        new THREE.MeshPhysicalMaterial({
          color: 0x06b6d4,
          emissive: 0x0891b2,
          emissiveIntensity: 0.65,
          metalness: 0.7,
          roughness: 0.15,
        })
      );
      aesGroup.add(aesCore);

      const tagRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.88, 0.055, 16, 64),
        new THREE.MeshBasicMaterial({ color: 0x10b981 })
      );
      aesGroup.add(tagRing);

      // Stage 4: Bottom-Right HMAC Blind Index 3x3 SQL B-Tree Grid
      const btreeGroup = new THREE.Group();
      btreeGroup.position.set(1.85, -1.05, 0);
      group.add(btreeGroup);

      const btreeNodes: THREE.Mesh[] = [];
      for (let r = -1; r <= 1; r++) {
        for (let c = -1; c <= 1; c++) {
          const cell = new THREE.Mesh(
            new THREE.BoxGeometry(0.32, 0.22, 0.32),
            new THREE.MeshStandardMaterial({
              color: 0x10b981,
              emissive: 0x059669,
              emissiveIntensity: 0.5,
            })
          );
          cell.position.set(c * 0.48, 0, r * 0.48);
          btreeGroup.add(cell);
          btreeNodes.push(cell);
        }
      }

      // Connecting Laser Beams
      const beamMatCyan = new THREE.LineBasicMaterial({ color: 0x06b6d4 });
      const beamMatPink = new THREE.LineBasicMaterial({ color: 0xec4899 });
      group.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(-2.9, 0, 0),
            new THREE.Vector3(-0.9, 0, 0),
            new THREE.Vector3(1.85, 0.95, 0),
          ]),
          beamMatCyan
        )
      );
      group.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(-0.9, 0, 0),
            new THREE.Vector3(1.85, -1.05, 0),
          ]),
          beamMatPink
        )
      );

      // Moving Packets along Upper (Encryption) & Lower (Blind Index) Streams
      const encPacket = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0x67e8f9 })
      );
      const macPacket = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xf472b6 })
      );
      group.add(encPacket, macPacket);

      animatedObjects.push((t, mode) => {
        plainCube.rotation.y = t * 0.8;
        plainCube.rotation.x = t * 0.5;
        hkdfPrism.rotation.y = -t * 1.1;
        hkdfPrism.rotation.z = t * 0.6;

        aesCore.rotation.x = t * 0.9;
        aesCore.rotation.y = t * 0.7;
        tagRing.rotation.x = t * 1.3;
        tagRing.rotation.y = -t * 0.9;

        const p = (t * 0.65) % 1;
        encPacket.position.lerpVectors(
          new THREE.Vector3(-0.9, 0, 0),
          new THREE.Vector3(1.85, 0.95, 0),
          p
        );
        macPacket.position.lerpVectors(
          new THREE.Vector3(-0.9, 0, 0),
          new THREE.Vector3(1.85, -1.05, 0),
          p
        );

        // Highlight O(1) B-tree lookup node
        const activeCell = Math.floor(t * 3) % btreeNodes.length;
        btreeNodes.forEach((node, idx) => {
          const mat = node.material as THREE.MeshStandardMaterial;
          if (idx === activeCell) {
            mat.emissive.setHex(0x34d399);
            mat.emissiveIntensity = 1.4;
            node.position.y = 0.16;
          } else {
            mat.emissive.setHex(0x059669);
            mat.emissiveIntensity = 0.4;
            node.position.y = 0;
          }
        });

        // In Attack Mode: simulate bit-flip tamper on AES-256-GCM tag ring
        if (mode === "attack") {
          (tagRing.material as THREE.MeshBasicMaterial).color.setHex(0xf43f5e);
          const s = 1.15 + Math.sin(t * 12) * 0.15;
          tagRing.scale.set(s, s, s);
          (aesCore.material as THREE.MeshPhysicalMaterial).emissive.setHex(0xe11d48);
        } else {
          (tagRing.material as THREE.MeshBasicMaterial).color.setHex(0x10b981);
          tagRing.scale.set(1, 1, 1);
          (aesCore.material as THREE.MeshPhysicalMaterial).emissive.setHex(0x0891b2);
        }
      });
    }
    // ========================================================================
    // 2. OSIVAULT.AUDIT: 5-Block SHA-256 Hash-Chain & Tamper Fracture Demo
    // ========================================================================
    else if (slug === "audit") {
      const blocks: THREE.Mesh[] = [];
      const links: THREE.Mesh[] = [];

      for (let i = 0; i < 5; i++) {
        const xPos = (i - 2) * 1.42;
        const bMat = new THREE.MeshPhysicalMaterial({
          color: 0x10b981,
          emissive: 0x059669,
          emissiveIntensity: 0.6,
          metalness: 0.65,
          roughness: 0.18,
        });
        const block = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.82, 0.82), bMat);
        block.position.set(xPos, 0, 0);
        group.add(block);
        blocks.push(block);

        // Wireframe cage around each block
        const cage = new THREE.Mesh(
          new THREE.BoxGeometry(0.98, 0.98, 0.98),
          new THREE.MeshBasicMaterial({
            color: 0x6ee7b7,
            wireframe: true,
            transparent: true,
            opacity: 0.55,
          })
        );
        block.add(cage);

        // Link cylinder to next block
        if (i < 4) {
          const linkGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.62, 16);
          linkGeo.rotateZ(Math.PI / 2);
          const linkMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });
          const link = new THREE.Mesh(linkGeo, linkMat);
          link.position.set(xPos + 0.71, 0, 0);
          group.add(link);
          links.push(link);
        }
      }

      // Outer Immutability Shield Ring
      const shieldRing = new THREE.Mesh(
        new THREE.TorusGeometry(3.4, 0.035, 16, 120),
        new THREE.MeshBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.65 })
      );
      shieldRing.rotation.x = Math.PI / 2.6;
      group.add(shieldRing);

      // Verification Pulse Sphere
      const verifyPulse = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xfef08a })
      );
      group.add(verifyPulse);

      animatedObjects.push((t, mode) => {
        shieldRing.rotation.z = t * 0.45;
        const pulseX = ((t * 0.55) % 1) * 5.68 - 2.84;
        verifyPulse.position.set(pulseX, 0.58, 0);

        blocks.forEach((b, idx) => {
          b.rotation.x = t * 0.65 + idx * 0.4;
          b.rotation.y = t * 0.5 + idx * 0.3;
          const mat = b.material as THREE.MeshPhysicalMaterial;

          if (mode === "attack" && idx >= 2) {
            // Block #3 (idx=2) tampered -> Block #3, #4, #5 turn crimson red!
            mat.color.setHex(0xf43f5e);
            mat.emissive.setHex(0xe11d48);
            b.position.y = idx === 2 ? Math.sin(t * 22) * 0.18 : -0.35;
          } else {
            mat.color.setHex(0x10b981);
            mat.emissive.setHex(0x059669);
            b.position.y = Math.sin(t * 2 + idx * 0.7) * 0.16;
          }
        });

        links.forEach((lnk, idx) => {
          const lMat = lnk.material as THREE.MeshBasicMaterial;
          if (mode === "attack" && idx >= 1) {
            lMat.color.setHex(0xf43f5e);
          } else {
            lMat.color.setHex(0x34d399);
          }
        });
      });
    }
    // ========================================================================
    // 3. OSIVAULT.AUTH: Rate-Limit Shield + 64MB Argon2id Cube + YubiKey TOTP
    // ========================================================================
    else if (slug === "auth") {
      // Stage 1: Left Sliding-Window Rate Limiter Forcefield Shield
      const shieldMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(1.45, 1.45, 0.12, 6),
        new THREE.MeshPhysicalMaterial({
          color: 0x06b6d4,
          emissive: 0x0284c7,
          emissiveIntensity: 0.55,
          transparent: true,
          opacity: 0.75,
        })
      );
      shieldMesh.rotation.z = Math.PI / 2;
      shieldMesh.position.set(-2.35, 0, 0);
      group.add(shieldMesh);

      // Stage 2: Center 3x3x3 Argon2id 64MB Memory-Hard Matrix Cube
      const matrixGroup = new THREE.Group();
      matrixGroup.position.set(0, 0, 0);
      group.add(matrixGroup);

      for (let x = -1; x <= 1; x++) {
        for (let y = -1; y <= 1; y++) {
          for (let z = -1; z <= 1; z++) {
            const subCube = new THREE.Mesh(
              new THREE.BoxGeometry(0.32, 0.32, 0.32),
              new THREE.MeshStandardMaterial({
                color: (x + y + z) % 2 === 0 ? 0x8b5cf6 : 0xec4899,
                emissive: (x + y + z) % 2 === 0 ? 0x6d28d9 : 0xbe185d,
                emissiveIntensity: 0.65,
                metalness: 0.6,
                roughness: 0.2,
              })
            );
            subCube.position.set(x * 0.44, y * 0.44, z * 0.44);
            matrixGroup.add(subCube);
          }
        }
      }

      // Stage 3: Right Golden YubiKey / RFC 6238 TOTP Chrono-Wheel
      const totpGroup = new THREE.Group();
      totpGroup.position.set(2.35, 0, 0);
      group.add(totpGroup);

      const goldCore = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.65, 0.2, 32),
        new THREE.MeshStandardMaterial({
          color: 0xfbbf24,
          emissive: 0xd97706,
          emissiveIntensity: 0.8,
          metalness: 0.9,
          roughness: 0.1,
        })
      );
      goldCore.rotation.x = Math.PI / 2;
      totpGroup.add(goldCore);

      const chronoRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.05, 0.05, 16, 64),
        new THREE.MeshBasicMaterial({ color: 0x10b981 })
      );
      totpGroup.add(chronoRing);

      // Brute-force attack spheres on the far left
      const attackBalls: THREE.Mesh[] = [];
      for (let i = 0; i < 5; i++) {
        const ball = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 12, 12),
          new THREE.MeshBasicMaterial({ color: 0xf43f5e })
        );
        group.add(ball);
        attackBalls.push(ball);
      }

      animatedObjects.push((t, mode) => {
        matrixGroup.rotation.x = t * 0.65;
        matrixGroup.rotation.y = t * 0.85;
        goldCore.rotation.z = t * 1.2;
        chronoRing.rotation.z = -t * 1.5;

        const shieldMat = shieldMesh.material as THREE.MeshPhysicalMaterial;
        if (mode === "attack") {
          shieldMat.color.setHex(0xf43f5e);
          shieldMat.emissive.setHex(0xe11d48);
          shieldMesh.scale.setScalar(1 + Math.sin(t * 16) * 0.08);
        } else {
          shieldMat.color.setHex(0x06b6d4);
          shieldMat.emissive.setHex(0x0284c7);
          shieldMesh.scale.setScalar(1);
        }

        attackBalls.forEach((b, idx) => {
          const phase = (t * (mode === "attack" ? 1.8 : 0.7) + idx * 0.2) % 1;
          // Approach shield at x = -2.35 and bounce back if attack
          const x = -4.2 + phase * 1.85;
          const y = (idx - 2) * 0.42;
          b.position.set(x, y, 0);
          (b.material as THREE.MeshBasicMaterial).color.setHex(
            mode === "attack" ? 0xf43f5e : 0x38bdf8
          );
        });
      });
    }
    // ========================================================================
    // 4. OSIVAULT.SFTP: Host-Key Pinned SSH Tunnel + Atomic .tmp -> Final Vault
    // ========================================================================
    else if (slug === "sftp") {
      // Left Node: Local Django Server + 0x00 Memory Wipe Ring
      const localNode = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 1.7, 0.95),
        new THREE.MeshPhysicalMaterial({
          color: 0x06b6d4,
          emissive: 0x0891b2,
          emissiveIntensity: 0.5,
          metalness: 0.7,
          roughness: 0.2,
        })
      );
      localNode.position.set(-2.75, 0, 0);
      group.add(localNode);

      // Center: Armored SSH Tunnel + Ed25519 Host-Key Scanner Gate
      const tunnel = new THREE.Mesh(
        new THREE.CylinderGeometry(1.05, 1.05, 3.8, 20, 8, true),
        new THREE.MeshBasicMaterial({
          color: 0xf59e0b,
          wireframe: true,
          transparent: true,
          opacity: 0.38,
        })
      );
      tunnel.rotation.z = Math.PI / 2;
      group.add(tunnel);

      const hostKeyGate = new THREE.Mesh(
        new THREE.TorusGeometry(1.32, 0.07, 16, 64),
        new THREE.MeshBasicMaterial({ color: 0x10b981 })
      );
      hostKeyGate.rotation.y = Math.PI / 2;
      group.add(hostKeyGate);

      // Right Node: Remote SFTP Vault Server
      const remoteNode = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 1.7, 0.95),
        new THREE.MeshPhysicalMaterial({
          color: 0x8b5cf6,
          emissive: 0x6d28d9,
          emissiveIntensity: 0.5,
          metalness: 0.7,
          roughness: 0.2,
        })
      );
      remoteNode.position.set(2.75, 0, 0);
      group.add(remoteNode);

      // Moving File Packets (.tmp amber -> verified emerald)
      const packets: THREE.Mesh[] = [];
      for (let i = 0; i < 3; i++) {
        const pkt = new THREE.Mesh(
          new THREE.BoxGeometry(0.48, 0.58, 0.42),
          new THREE.MeshStandardMaterial({
            color: 0xfbbf24,
            emissive: 0xd97706,
            emissiveIntensity: 0.75,
          })
        );
        group.add(pkt);
        packets.push(pkt);
      }

      animatedObjects.push((t, mode) => {
        tunnel.rotation.x = t * 0.45;
        const gateMat = hostKeyGate.material as THREE.MeshBasicMaterial;

        if (mode === "attack") {
          // MITM Host-Key Mismatch! Gate turns crimson and blocks packets at x = 0
          gateMat.color.setHex(0xf43f5e);
          hostKeyGate.scale.setScalar(1.1 + Math.sin(t * 15) * 0.1);
        } else {
          gateMat.color.setHex(0x10b981);
          hostKeyGate.scale.setScalar(1);
        }

        packets.forEach((p, idx) => {
          const rawProg = (t * 0.48 + idx * 0.33) % 1;
          const maxProg = mode === "attack" ? Math.min(rawProg, 0.46) : rawProg;
          const x = -2.2 + maxProg * 4.4;
          p.position.set(x, 0, 0);
          p.rotation.x = t * 1.1 + idx;
          p.rotation.y = t * 0.8;

          const pMat = p.material as THREE.MeshStandardMaterial;
          if (mode === "attack" && rawProg >= 0.45) {
            pMat.color.setHex(0xf43f5e);
            pMat.emissive.setHex(0xe11d48);
          } else if (x > 0.9) {
            // Atomic rename from .tmp (amber) to verified final file (emerald)
            pMat.color.setHex(0x10b981);
            pMat.emissive.setHex(0x059669);
          } else {
            pMat.color.setHex(0xfbbf24);
            pMat.emissive.setHex(0xd97706);
          }
        });
      });
    }
    // ========================================================================
    // 5. OSIVAULT.TOKENS: CSPRNG Mint + One-Way SHA-256 Split Barrier + DB Grid
    // ========================================================================
    else if (slug === "tokens") {
      // Center: One-Way SHA-256 Split Barrier Plane
      const barrier = new THREE.Mesh(
        new THREE.CylinderGeometry(1.75, 1.75, 0.08, 32),
        new THREE.MeshPhysicalMaterial({
          color: 0xec4899,
          emissive: 0xbe185d,
          emissiveIntensity: 0.5,
          transparent: true,
          opacity: 0.6,
        })
      );
      barrier.rotation.z = Math.PI / 2;
      group.add(barrier);

      // Left (Client Side): Raw osiv_ Token Crystal
      const rawToken = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.78, 0),
        new THREE.MeshPhysicalMaterial({
          color: 0x06b6d4,
          emissive: 0x0284c7,
          emissiveIntensity: 0.75,
          flatShading: true,
        })
      );
      rawToken.position.set(-2.2, 0, 0);
      group.add(rawToken);

      // Right (Database Side): SHA-256 Hash Cube + Ticking TTL Ring
      const hashCube = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.78, 0),
        new THREE.MeshPhysicalMaterial({
          color: 0x3b82f6,
          emissive: 0x1d4ed8,
          emissiveIntensity: 0.7,
          wireframe: false,
          flatShading: true,
        })
      );
      hashCube.position.set(2.2, 0, 0);
      group.add(hashCube);

      const ttlRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.25, 0.045, 16, 64),
        new THREE.MeshBasicMaterial({ color: 0x10b981 })
      );
      ttlRing.position.set(2.2, 0, 0);
      group.add(ttlRing);

      animatedObjects.push((t, mode) => {
        rawToken.rotation.y = t * 0.9;
        rawToken.rotation.x = t * 0.6;
        rawToken.position.y = Math.sin(t * 2.2) * 0.2;

        hashCube.rotation.y = -t * 0.8;
        hashCube.rotation.z = t * 0.5;
        ttlRing.rotation.z = -t * 1.4;
        ttlRing.rotation.x = Math.sin(t) * 0.4;

        const bMat = barrier.material as THREE.MeshPhysicalMaterial;
        if (mode === "attack") {
          bMat.color.setHex(0xf43f5e);
          bMat.opacity = 0.88;
        } else {
          bMat.color.setHex(0xec4899);
          bMat.opacity = 0.6;
        }
      });
    }
    // ========================================================================
    // 6. OSIVAULT.SIGN: Canonical JSON Sorter + HMAC Seal + 300s Replay Gate
    // ========================================================================
    else if (slug === "sign") {
      // Left: Canonical Key-Sorting Ring
      const sortRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.1, 0.055, 16, 6),
        new THREE.MeshBasicMaterial({ color: 0xa855f7 })
      );
      sortRing.rotation.y = Math.PI / 2;
      sortRing.position.set(-2.3, 0, 0);
      group.add(sortRing);

      // Center: HMAC-SHA256 Cryptographic Seal Prism
      const sealPrism = new THREE.Mesh(
        new THREE.OctahedronGeometry(1.05, 0),
        new THREE.MeshPhysicalMaterial({
          color: 0xec4899,
          emissive: 0xbe185d,
          emissiveIntensity: 0.7,
          metalness: 0.6,
          roughness: 0.15,
          flatShading: true,
        })
      );
      group.add(sealPrism);

      // Right: 300-Second Timestamp Replay Gate
      const replayGate = new THREE.Mesh(
        new THREE.TorusGeometry(1.25, 0.065, 16, 64),
        new THREE.MeshBasicMaterial({ color: 0x10b981 })
      );
      replayGate.rotation.y = Math.PI / 2;
      replayGate.position.set(2.3, 0, 0);
      group.add(replayGate);

      // Moving Webhook Payload
      const webhookPayload = new THREE.Mesh(
        new THREE.BoxGeometry(0.52, 0.52, 0.52),
        new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x0284c7,
          emissiveIntensity: 0.8,
        })
      );
      group.add(webhookPayload);

      animatedObjects.push((t, mode) => {
        sortRing.rotation.x = t * 1.1;
        sealPrism.rotation.y = t * 0.85;
        sealPrism.rotation.x = t * 0.45;
        replayGate.rotation.x = -t * 1.2;

        const prog = (t * 0.55) % 1;
        const maxP = mode === "attack" ? Math.min(prog, 0.78) : prog;
        webhookPayload.position.set(-3.2 + maxP * 6.4, 0, 0);
        webhookPayload.rotation.x = t * 1.5;
        webhookPayload.rotation.y = t * 1.2;

        const gMat = replayGate.material as THREE.MeshBasicMaterial;
        const pMat = webhookPayload.material as THREE.MeshStandardMaterial;
        if (mode === "attack") {
          gMat.color.setHex(0xf43f5e);
          if (prog >= 0.75) {
            pMat.color.setHex(0xf43f5e);
            pMat.emissive.setHex(0xe11d48);
          } else {
            pMat.color.setHex(0xfbbf24);
            pMat.emissive.setHex(0xd97706);
          }
        } else {
          gMat.color.setHex(0x10b981);
          pMat.color.setHex(0x38bdf8);
          pMat.emissive.setHex(0x0284c7);
        }
      });
    }
    // ========================================================================
    // 7. OSIVAULT.WATCH: 360° Cyber Threat Radar Dome & Quarantine Containment
    // ========================================================================
    else if (slug === "watch") {
      const radarDome = new THREE.Mesh(
        new THREE.SphereGeometry(1.75, 24, 18),
        new THREE.MeshBasicMaterial({
          color: 0x14b8a6,
          wireframe: true,
          transparent: true,
          opacity: 0.38,
        })
      );
      group.add(radarDome);

      const coreSphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.62, 24, 24),
        new THREE.MeshStandardMaterial({
          color: 0x10b981,
          emissive: 0x059669,
          emissiveIntensity: 0.85,
        })
      );
      group.add(coreSphere);

      const sweepBeam = new THREE.Mesh(
        new THREE.RingGeometry(0.7, 2.55, 48, 1, 0, Math.PI / 2.6),
        new THREE.MeshBasicMaterial({
          color: 0x2dd4bf,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.65,
        })
      );
      sweepBeam.rotation.x = Math.PI / 2.2;
      group.add(sweepBeam);

      // 8 Orbiting Actor / IP Satellites
      const ipNodes: THREE.Mesh[] = [];
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const node = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.24, 0),
          new THREE.MeshStandardMaterial({
            color: 0x38bdf8,
            emissive: 0x0284c7,
            emissiveIntensity: 0.8,
          })
        );
        node.position.set(Math.cos(a) * 2.55, Math.sin(a * 2) * 0.45, Math.sin(a) * 2.55);
        group.add(node);
        ipNodes.push(node);
      }

      animatedObjects.push((t, mode) => {
        radarDome.rotation.y = t * 0.3;
        sweepBeam.rotation.z = t * (mode === "attack" ? 3.2 : 1.8);

        const cMat = coreSphere.material as THREE.MeshStandardMaterial;
        const bMat = sweepBeam.material as THREE.MeshBasicMaterial;
        if (mode === "attack") {
          cMat.color.setHex(0xf43f5e);
          cMat.emissive.setHex(0xe11d48);
          bMat.color.setHex(0xf43f5e);
        } else {
          cMat.color.setHex(0x10b981);
          cMat.emissive.setHex(0x059669);
          bMat.color.setHex(0x2dd4bf);
        }

        ipNodes.forEach((n, idx) => {
          n.rotation.x = t * 1.4 + idx;
          n.rotation.y = t * 1.1;
          const nMat = n.material as THREE.MeshStandardMaterial;
          if (mode === "attack" && idx % 2 === 0) {
            nMat.color.setHex(0xf43f5e);
            nMat.emissive.setHex(0xe11d48);
            n.scale.setScalar(1.35 + Math.sin(t * 14) * 0.2);
          } else {
            nMat.color.setHex(0x38bdf8);
            nMat.emissive.setHex(0x0284c7);
            n.scale.setScalar(1);
          }
        });
      });
    } else if (slug === "pqc") {
      // ========================================================================
      // 8. OSIVAULT.PQC: Dual-Crystal Hybrid SLH-DSA + Lattice-Free Shield
      // ========================================================================
      const outerCage = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.75, 0),
        new THREE.MeshBasicMaterial({
          color: 0xa855f7,
          wireframe: true,
          transparent: true,
          opacity: 0.72,
        })
      );
      group.add(outerCage);

      const coreDual = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.95, 0),
        new THREE.MeshPhysicalMaterial({
          color: 0x06b6d4,
          emissive: 0x9333ea,
          emissiveIntensity: 0.55,
          metalness: 0.35,
          roughness: 0.15,
        })
      );
      group.add(coreDual);

      const orbitNodes: THREE.Mesh[] = [];
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const sat = new THREE.Mesh(
          new THREE.BoxGeometry(0.28, 0.28, 0.28),
          new THREE.MeshStandardMaterial({
            color: i % 2 === 0 ? 0x10b981 : 0xec4899,
            emissive: i % 2 === 0 ? 0x059669 : 0xdb2777,
            emissiveIntensity: 0.7,
          })
        );
        sat.position.set(Math.cos(angle) * 2.5, Math.sin(angle * 2) * 0.4, Math.sin(angle) * 2.5);
        group.add(sat);
        orbitNodes.push(sat);
      }

      animatedObjects.push((t, mode) => {
        outerCage.rotation.y = t * 0.55;
        outerCage.rotation.x = Math.sin(t * 0.4) * 0.25;
        coreDual.rotation.y = -t * 0.9;
        coreDual.rotation.z = t * 0.45;
        const cMat = coreDual.material as THREE.MeshPhysicalMaterial;
        if (mode === "attack") {
          cMat.color.setHex(0xf43f5e);
          cMat.emissive.setHex(0xe11d48);
        } else {
          cMat.color.setHex(0x06b6d4);
          cMat.emissive.setHex(0x9333ea);
        }
        orbitNodes.forEach((n, idx) => {
          n.rotation.x = t * 1.3 + idx;
          n.rotation.y = t * 1.1;
        });
      });
    }

    // Mouse Parallax
    let targetX = 0;
    let targetY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      targetX = (((e.clientX - rect.left) / rect.width) * 2 - 1) * 0.5;
      targetY = (-((e.clientY - rect.top) / rect.height) * 2 + 1) * 0.35;
    };
    container.addEventListener("mousemove", handleMouseMove);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let frameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const mode = simModeRef.current;
      const preset = camPresetRef.current;
      const rawTime = clock.getElapsedTime();
      const t = mode === "xray" ? rawTime * 0.38 : rawTime;

      // Smooth Camera Preset Transitions
      const desiredCamPos =
        preset === "top"
          ? new THREE.Vector3(0, 5.2, 4.8)
          : preset === "zoom"
          ? new THREE.Vector3(0, 0.5, 5.6)
          : new THREE.Vector3(0, 0.9, 8.2);
      camera.position.lerp(desiredCamPos, 0.08);
      camera.lookAt(0, 0, 0);

      animatedObjects.forEach((fn) => fn(t, mode));
      group.rotation.y += (targetX - group.rotation.y) * 0.06;
      group.rotation.x += (-targetY - group.rotation.x) * 0.06;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      container.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, [slug, accentColor]);

  return (
    <div className="relative w-full rounded-[28px] p-[2px] bg-gradient-to-br from-indigo-500 via-cyan-400 via-pink-500 to-amber-400 shadow-2xl shadow-indigo-500/15 select-none">
      <div className="relative w-full h-[430px] sm:h-[460px] rounded-[26px] bg-gradient-to-br from-[#0b102b] via-[#131842] to-[#1d1038] overflow-hidden flex flex-col justify-between">
        {/* Vibrant Multi-Color Stage Spotlights */}
        <div
          className="absolute inset-0 opacity-35 blur-3xl pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 45%, ${accentColor}, rgba(236, 72, 153, 0.25) 55%, transparent 78%)`,
          }}
        />

        {/* Top Interactive 3D Controls & Mode Bar */}
        <div className="relative z-20 p-3.5 flex flex-wrap items-center justify-between gap-2 bg-white/10 backdrop-blur-xl border-b border-white/15">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full animate-ping"
              style={{ backgroundColor: simMode === "attack" ? "#f43f5e" : accentColor }}
            />
            <span className="text-xs font-mono font-black text-white">{namespace}</span>
            <span className="hidden sm:inline-block text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/15 text-cyan-200">
              {complianceCode}
            </span>
          </div>

          {/* 3D Simulation Mode Buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setSimMode("normal")}
              className={`px-2.5 py-1 rounded-xl text-[10px] font-mono font-bold flex items-center gap-1 transition ${
                simMode === "normal"
                  ? "bg-emerald-400 text-slate-950 shadow-md"
                  : "bg-white/10 text-white/80 hover:bg-white/20"
              }`}
            >
              <Zap className="w-3 h-3" /> Live Crypto Flow
            </button>

            <button
              onClick={() => setSimMode("attack")}
              className={`px-2.5 py-1 rounded-xl text-[10px] font-mono font-bold flex items-center gap-1 transition ${
                simMode === "attack"
                  ? "bg-rose-500 text-white shadow-md animate-pulse"
                  : "bg-white/10 text-rose-200 hover:bg-rose-500/30"
              }`}
            >
              <ShieldAlert className="w-3 h-3" /> Simulate Attack
            </button>

            <button
              onClick={() => setSimMode("xray")}
              className={`px-2.5 py-1 rounded-xl text-[10px] font-mono font-bold flex items-center gap-1 transition ${
                simMode === "xray"
                  ? "bg-cyan-400 text-slate-950 shadow-md"
                  : "bg-white/10 text-cyan-200 hover:bg-white/20"
              }`}
            >
              <Eye className="w-3 h-3" /> Slow-Mo X-Ray
            </button>

            <button
              onClick={() =>
                setCamPreset((prev) =>
                  prev === "orbit" ? "top" : prev === "top" ? "zoom" : "orbit"
                )
              }
              className="px-2 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-[10px] font-mono text-amber-200 flex items-center gap-1 transition"
              title="Switch 3D Camera Angle"
            >
              <Camera className="w-3 h-3" />
              <span className="capitalize">{camPreset}</span>
            </button>
          </div>
        </div>

        {/* 3D WebGL Canvas */}
        <div
          ref={mountRef}
          className="w-full flex-1 cursor-grab active:cursor-grabbing relative z-10"
        />

        {/* Bottom 4-Stage Aligned Pipeline Legend & Live Status Telemetry */}
        <div className="relative z-20 p-3 bg-slate-950/80 backdrop-blur-xl border-t border-white/15 space-y-2">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {blueprint.stages.map((st) => (
              <div
                key={st.step}
                className="px-2.5 py-1.5 rounded-xl bg-white/10 border border-white/10 flex items-center gap-2"
              >
                <span
                  className="w-5 h-5 rounded-lg text-[10px] font-mono font-black text-slate-950 flex items-center justify-center shrink-0"
                  style={{ backgroundColor: st.color }}
                >
                  {st.step}
                </span>
                <span className="text-[10px] font-mono text-white/95 font-semibold truncate">
                  {st.label}
                </span>
              </div>
            ))}
          </div>

          <div
            className={`px-3 py-1 rounded-lg text-[11px] font-mono font-bold flex items-center justify-between ${
              simMode === "attack"
                ? "bg-rose-500/25 border border-rose-400/50 text-rose-200"
                : "bg-emerald-500/20 border border-emerald-400/40 text-emerald-200"
            }`}
          >
            <span className="truncate">
              {simMode === "attack" ? blueprint.attackStatus : blueprint.normalStatus}
            </span>
            <span className="text-[10px] opacity-80 shrink-0 ml-2">Drag to Rotate 3D</span>
          </div>
        </div>
      </div>
    </div>
  );
}
