import type { Metadata } from "next";
import dynamic from "next/dynamic";
import "./globals.css";
import { AvatarProvider } from "@/context/AvatarContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const AIAvatarAgent = dynamic(() => import("@/components/avatar/AIAvatarAgent"), {
  ssr: false,
});

export const metadata: Metadata = {
  title: "OSIVault v0.1.0 — Enterprise Security Architecture & Cryptographic Core Suite | One Smarter Inc.",
  description:
    "One Smarter's shared zero-trust cryptographic security core for Python & Django: AES-256-GCM field encryption, Merkle hash-chain audit logs, FIDO2 YubiKey hardware MFA, encrypted SFTP transport, asymmetric JWTs, digital signatures, and compliance posture auditing.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-[#f8faff] text-slate-900 antialiased selection:bg-indigo-500/20 selection:text-indigo-900 flex flex-col aurora-page-bg cyber-grid-bg overflow-x-clip">
        <AvatarProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <AIAvatarAgent />
        </AvatarProvider>
      </body>
    </html>
  );
}
