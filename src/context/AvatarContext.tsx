"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { AvatarLanguage } from "@/lib/avatar-brain";

interface AvatarContextType {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  language: AvatarLanguage;
  setLanguage: (lang: AvatarLanguage) => void;
  activeModuleSlug: string | undefined;
  setActiveModuleSlug: (slug: string | undefined) => void;
  triggerAvatarQuestion: (question: string, moduleSlug?: string) => void;
  triggerModuleLecture: (moduleSlug: string) => void;
  pendingQuery: { text: string; moduleSlug?: string; timestamp: number } | null;
  clearPendingQuery: () => void;
}

const AvatarContext = createContext<AvatarContextType | undefined>(undefined);

export function AvatarProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  // Default to clear, natural Indian English ("english") for crystal-clear voice pronunciation
  const [language, setLanguage] = useState<AvatarLanguage>("english");
  const [activeModuleSlug, setActiveModuleSlug] = useState<string | undefined>(undefined);
  const [pendingQuery, setPendingQuery] = useState<{
    text: string;
    moduleSlug?: string;
    timestamp: number;
  } | null>(null);

  const triggerAvatarQuestion = useCallback((question: string, moduleSlug?: string) => {
    if (moduleSlug) setActiveModuleSlug(moduleSlug);
    setIsOpen(true);
    setPendingQuery({ text: question, moduleSlug, timestamp: Date.now() });
  }, []);

  const triggerModuleLecture = useCallback((moduleSlug: string) => {
    setActiveModuleSlug(moduleSlug);
    setIsOpen(true);
    const prompt = `Explain the osivault.${moduleSlug} module architecture, cryptographic invariants, and integration steps.`;
    setPendingQuery({ text: prompt, moduleSlug, timestamp: Date.now() });
  }, []);

  const clearPendingQuery = useCallback(() => {
    setPendingQuery(null);
  }, []);

  return (
    <AvatarContext.Provider
      value={{
        isOpen,
        setIsOpen,
        language,
        setLanguage,
        activeModuleSlug,
        setActiveModuleSlug,
        triggerAvatarQuestion,
        triggerModuleLecture,
        pendingQuery,
        clearPendingQuery,
      }}
    >
      {children}
    </AvatarContext.Provider>
  );
}

export function useAvatar() {
  const ctx = useContext(AvatarContext);
  if (!ctx) throw new Error("useAvatar must be used within AvatarProvider");
  return ctx;
}
