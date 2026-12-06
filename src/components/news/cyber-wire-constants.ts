import React from "react";
import {
  Shield,
  Zap,
  Lock,
  Package,
  KeyRound,
  Cloud,
  FileKey,
} from "lucide-react";
import {
  CyberCategory,
  CyberNewsItem,
  CyberSeverity,
} from "@/lib/cyber-news-service";

export const CATEGORIES: ("All" | CyberCategory)[] = [
  "All",
  "Data Breach",
  "Zero-Day CVE",
  "Ransomware",
  "Supply Chain",
  "Identity & Auth",
  "Cloud Security",
  "Cryptographic Failure",
];

export const SEVERITIES: ("All" | CyberSeverity)[] = [
  "All",
  "CRITICAL",
  "HIGH",
  "MEDIUM",
];

export type SourceFilter =
  | "All"
  | "CISA KEV"
  | "CISA Advisories"
  | "The Hacker News"
  | "BleepingComputer"
  | "SecurityWeek"
  | "Dark Reading"
  | "Global Threat Feeds";

export const SOURCE_FILTERS: {
  id: SourceFilter;
  label: string;
  shortLabel: string;
  dotColor: string;
}[] = [
  { id: "All", label: "All Sources", shortLabel: "All", dotColor: "bg-indigo-500" },
  { id: "CISA KEV", label: "CISA KEV Catalog", shortLabel: "CISA KEV", dotColor: "bg-rose-500" },
  { id: "CISA Advisories", label: "CISA Advisories", shortLabel: "CISA Alerts", dotColor: "bg-orange-500" },
  { id: "The Hacker News", label: "The Hacker News", shortLabel: "THN Live", dotColor: "bg-emerald-500" },
  { id: "BleepingComputer", label: "BleepingComputer", shortLabel: "Bleeping", dotColor: "bg-blue-500" },
  { id: "SecurityWeek", label: "SecurityWeek", shortLabel: "SecurityWeek", dotColor: "bg-cyan-500" },
  { id: "Dark Reading", label: "Dark Reading", shortLabel: "Dark Reading", dotColor: "bg-violet-500" },
  { id: "Global Threat Feeds", label: "200+ Global Feeds & CERTs", shortLabel: "200+ Feeds", dotColor: "bg-amber-500" },
];

export function matchesSourceFilter(
  item: CyberNewsItem,
  filter: SourceFilter
): boolean {
  if (filter === "All") return true;
  const src = item.source.toLowerCase();
  if (filter === "CISA KEV") return src.includes("cisa kev");
  if (filter === "CISA Advisories") return src.includes("cisa advisor");
  if (filter === "The Hacker News") return src.includes("hacker news");
  if (filter === "BleepingComputer") return src.includes("bleepingcomputer");
  if (filter === "SecurityWeek") return src.includes("securityweek");
  if (filter === "Dark Reading") return src.includes("dark reading");
  if (filter === "Global Threat Feeds") {
    return (
      !src.includes("cisa kev") &&
      !src.includes("cisa advisor") &&
      !src.includes("hacker news") &&
      !src.includes("bleepingcomputer") &&
      !src.includes("securityweek") &&
      !src.includes("dark reading")
    );
  }
  return true;
}

export function getSeverityBadgeClass(severity: CyberSeverity): string {
  switch (severity) {
    case "CRITICAL":
      return "bg-rose-100 text-rose-900 border border-rose-200";
    case "HIGH":
      return "bg-amber-100 text-amber-900 border border-amber-200";
    default:
      return "bg-sky-100 text-sky-900 border border-sky-200";
  }
}

export interface CategoryMeta {
  badgeClass: string;
  activePillClass: string;
  accentColor: string;
  barColor: string;
  borderGradient: string;
  glowColor: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const CATEGORY_META: Record<string, CategoryMeta> = {
  "Data Breach": {
    badgeClass: "bg-pink-50 text-pink-700 border-pink-200/90 shadow-2xs font-semibold",
    activePillClass: "bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-md shadow-pink-500/25",
    accentColor: "text-pink-600",
    barColor: "bg-pink-500",
    borderGradient: "from-pink-500 to-rose-500",
    glowColor: "hover:shadow-pink-500/10",
    icon: Shield,
  },
  "Zero-Day CVE": {
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200/90 shadow-2xs font-semibold",
    activePillClass: "bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-md shadow-red-500/25",
    accentColor: "text-rose-600",
    barColor: "bg-rose-600",
    borderGradient: "from-red-500 to-rose-500",
    glowColor: "hover:shadow-red-500/10",
    icon: Zap,
  },
  "Ransomware": {
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200/90 shadow-2xs font-semibold",
    activePillClass: "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/25",
    accentColor: "text-amber-700",
    barColor: "bg-amber-500",
    borderGradient: "from-amber-500 to-orange-500",
    glowColor: "hover:shadow-amber-500/10",
    icon: Lock,
  },
  "Supply Chain": {
    badgeClass: "bg-violet-50 text-violet-700 border-violet-200/90 shadow-2xs font-semibold",
    activePillClass: "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-md shadow-violet-500/25",
    accentColor: "text-violet-600",
    barColor: "bg-violet-500",
    borderGradient: "from-violet-500 to-purple-500",
    glowColor: "hover:shadow-violet-500/10",
    icon: Package,
  },
  "Identity & Auth": {
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200/90 shadow-2xs font-semibold",
    activePillClass: "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-500/25",
    accentColor: "text-emerald-600",
    barColor: "bg-emerald-500",
    borderGradient: "from-emerald-500 to-teal-500",
    glowColor: "hover:shadow-emerald-500/10",
    icon: KeyRound,
  },
  "Cloud Security": {
    badgeClass: "bg-sky-50 text-sky-700 border-sky-200/90 shadow-2xs font-semibold",
    activePillClass: "bg-gradient-to-r from-sky-500 to-cyan-600 text-white shadow-md shadow-sky-500/25",
    accentColor: "text-sky-600",
    barColor: "bg-sky-500",
    borderGradient: "from-sky-500 to-cyan-500",
    glowColor: "hover:shadow-cyan-500/10",
    icon: Cloud,
  },
  "Cryptographic Failure": {
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200/90 shadow-2xs font-semibold",
    activePillClass: "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-500/25",
    accentColor: "text-indigo-600",
    barColor: "bg-indigo-500",
    borderGradient: "from-indigo-500 to-blue-500",
    glowColor: "hover:shadow-indigo-500/10",
    icon: FileKey,
  },
};
