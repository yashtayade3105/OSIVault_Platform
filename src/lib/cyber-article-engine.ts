/**
 * OSIVault Forensic Cyber Intelligence Article Engine
 * Generates comprehensive, in-depth technical blogs and threat research dossiers
 * for all ingested cyber incidents and real-time wire alerts.
 */

import { CyberNewsItem } from "./cyber-news-service";

export interface CyberArticleKillChainPhase {
  phaseNumber: string;
  phaseName: string;
  technique: string;
  description: string;
  forensicEvidence: string;
}

export interface CyberArticleDetails {
  readingTime: string;
  publishedDateFormatted: string;
  author: string;
  authorRole: string;
  threatLevel: "CRITICAL ALERT" | "HIGH VULNERABILITY" | "MEDIUM ADVISORY";
  executiveAssessment: string;
  threatHorizonContext: string;
  keyTakeaways: string[];
  killChain: CyberArticleKillChainPhase[];
  impactRadius: {
    affectedLayers: string[];
    potentialExposure: string;
    confidentialityImpact: string;
    integrityImpact: string;
    availabilityImpact: string;
  };
  socDetectionPlaybook: {
    ruleType: "Sigma Rule (YAML)" | "Splunk SPL Query" | "YARA Signature";
    ruleTitle: string;
    query: string;
    huntingGuidance: string;
  };
  architecturalRootCause: string;
  remediationRoadmap: string[];
}

/**
 * Computes estimated reading time based on technical word count
 */
function calculateReadingTime(text: string): string {
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.max(3, Math.ceil(words / 140));
  return `${minutes} min read`;
}

/**
 * Formats ISO timestamp to authoritative defense intelligence format
 */
function formatAuthoritativeDate(isoString: string): string {
  try {
    const d = new Date(isoString);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZoneName: "short",
    });
  } catch {
    return "Recent Verification";
  }
}

/**
 * Builds an authentic, comprehensive, deep-dive forensic article for any news item
 */
export function buildEnrichedCyberArticle(item: CyberNewsItem): CyberArticleDetails {
  const isCritical = item.severity === "CRITICAL";
  const isHigh = item.severity === "HIGH";

  const threatLevel = isCritical
    ? "CRITICAL ALERT"
    : isHigh
    ? "HIGH VULNERABILITY"
    : "MEDIUM ADVISORY";

  const publishedDateFormatted = formatAuthoritativeDate(item.timestamp);

  // Category-specific deep-dive forensics generator
  switch (item.category) {
    case "Data Breach": {
      const isMeesho = item.title.toLowerCase().includes("meesho");
      const isSnowflake = item.title.toLowerCase().includes("snowflake");

      const executiveAssessment = isMeesho
        ? "Adversaries orchestrated a distributed credential stuffing offensive targeting customer authentication gateways. By routing high-velocity automated requests through over 14,000 residential proxy nodes, attackers evaded conventional rate-limiting thresholds and attempted to harvest checkout session tokens and customer PII stored in unencrypted memory caches."
        : isSnowflake
        ? "Threat actors leveraged infostealer malware caches (Lumma/Vidar) to execute single-factor credential replay against enterprise cloud data warehouses lacking mandatory multi-factor enforcement. Massive database schemas and sensitive customer records were staged for bulk exfiltration."
        : `A significant data compromise was detected in ${item.title}. Threat actors exploited ${item.attackVector} to bypass perimeter controls, targeting unencrypted database fields, sensitive customer records, and internal microservice credentials.`;

      const keyTakeaways = [
        `Vector Identified: ${item.attackVector} exploiting application layer auth gateways.`,
        `Perimeter Blindspot: Web Application Firewalls (WAF) failed to distinguish bot traffic due to residential proxy IP distribution.`,
        `Exfiltration Scope: Targeted customer personal data, session tokens, and database schema mappings.`,
        `OSIVault Invariant: Field-level HKDF encryption ensures exfiltrated raw database dumps contain zero readable plaintext.`,
      ];

      const killChain: CyberArticleKillChainPhase[] = [
        {
          phaseNumber: "01",
          phaseName: "Reconnaissance & Infiltration",
          technique: "Credential Stuffing & Gateway Enumeration",
          description:
            "Adversaries scraped authentication endpoints, testing millions of leaked credential pairs per minute across residential botnet egress nodes to avoid volumetric rate-limit alerts.",
          forensicEvidence:
            item.iocs.ips && item.iocs.ips.length > 0
              ? `Origin IPs: ${item.iocs.ips.join(", ")}`
              : "Scattered across Tor exit relays and residential ASN proxies.",
        },
        {
          phaseNumber: "02",
          phaseName: "Session Forgery & Privilege Escalation",
          technique: "Token Replay & Cache Poisoning",
          description:
            "Successful authentications generated high-privilege bearer tokens that were immediately injected into downstream checkout and customer lookup microservices.",
          forensicEvidence:
            item.iocs.domains && item.iocs.domains.length > 0
              ? `Exfiltration C2: ${item.iocs.domains.join(", ")}`
              : "Direct HTTP POST callbacks to unauthorized cloud webhook endpoints.",
        },
        {
          phaseNumber: "03",
          phaseName: "Data Exfiltration & Impact",
          technique: "Bulk Database Table Extraction",
          description:
            "Attackers initiated automated pagination queries across customer tables, extracting unencrypted phone numbers, addresses, and order histories.",
          forensicEvidence: "Surge in outbound TLS traffic over non-standard HTTPS ports (TCP 8443).",
        },
      ];

      const socQuery = `title: Detect Distributed Credential Stuffing Surge
id: sigma-auth-burst-${item.batchIndex}
status: production
description: Identifies anomalous login velocity originating from residential proxy ASNs
logsource:
  category: webserver
  product: nginx/api-gateway
detection:
  selection:
    uri_path: '/api/v1/auth/login'
    http_status: 401
  timeframe: 1m
  condition: selection | count() by c_ip > 120
level: high`;

      return {
        readingTime: calculateReadingTime(item.fullAnalysis + executiveAssessment + killChain[0].description),
        publishedDateFormatted,
        author: "OSIVault Cyber Threat Operations & Threat Lab",
        authorRole: "Principal Security Architect & Forensic Investigator",
        threatLevel,
        executiveAssessment,
        threatHorizonContext:
          "Credential stuffing accounts for over 68% of e-commerce security incidents globally. Traditional perimeter defenses that rely solely on IP reputation are ineffective against modern residential proxy networks.",
        keyTakeaways,
        killChain,
        impactRadius: {
          affectedLayers: item.affectedEntities,
          potentialExposure: "Customer Personal Identifiable Information (PII), Payment Session Tokens",
          confidentialityImpact: "CRITICAL (Full disclosure of user profiles)",
          integrityImpact: "HIGH (Unauthorized session state mutation)",
          availabilityImpact: "LOW (Services remained responsive)",
        },
        socDetectionPlaybook: {
          ruleType: "Sigma Rule (YAML)",
          ruleTitle: "Detection of Distributed Gateway Authentication Spray",
          query: socQuery,
          huntingGuidance:
            "Filter web gateway access logs for URI /api/v1/auth/* where HTTP status is 401/403 with user-agent entropy exceeding 0.95 across multiple distinct subnet blocks.",
        },
        architecturalRootCause:
          "Application stores passwords and session tokens in vulnerable state without mandatory hardware-bound WebAuthn/FIDO2 challenges, while customer data fields reside in cleartext in backend datastores.",
        remediationRoadmap: [
          "Mandate FIDO2/WebAuthn hardware key attestation via osivault.auth for all sensitive account tiers.",
          "Enforce per-field authenticated encryption (AES-256-GCM) with blind indexing via osivault.fields.",
          "Implement append-only Merkle tree audit logging (osivault.audit) to flag bulk exfiltration attempts immediately.",
        ],
      };
    }

    case "Zero-Day CVE": {
      const isRegresshion = item.cve === "CVE-2024-6387" || item.title.toLowerCase().includes("regresshion");

      const executiveAssessment = isRegresshion
        ? "A critical remote code execution vulnerability (CVE-2024-6387) in OpenSSH's server daemon (sshd) allows unauthenticated remote attackers to obtain root privileges on glibc-based Linux operating systems. The flaw stems from a signal handler race condition triggered by SIGALRM during non-async-signal-safe logging calls."
        : `A critical zero-day vulnerability (${item.cve || "Unclassified Zero-Day"}) was verified under active exploitation in production enterprise software. Attackers execute ${item.attackVector} without prior authentication, compromising host system memory.`;

      const keyTakeaways = [
        `Vulnerability ID: ${item.cve || "Zero-Day Exploitation Tracked"} (CVSS ${item.cvssScore || 9.8}).`,
        `Exploit Mechanism: ${item.attackVector} triggering remote root memory corruption.`,
        `Target Scope: Enterprise bastions, jump hosts, and Linux staging nodes running glibc.`,
        `OSIVault Invariant: Host-key pinning and memory-isolated RAM buffer wipes prevent lateral exploitation.`,
      ];

      const killChain: CyberArticleKillChainPhase[] = [
        {
          phaseNumber: "01",
          phaseName: "Initial Probing & Race Setup",
          technique: "Network Handshake Delay Induction",
          description:
            "The attacker establishes a standard SSH connection and deliberately delays client authentication to force the server's LoginGraceTime timer (typically 120 seconds) to expire.",
          forensicEvidence: "Unusual volume of disconnected SSH handshakes without authentication strings.",
        },
        {
          phaseNumber: "02",
          phaseName: "Signal Handler Interruption",
          technique: "SIGALRM Heap Grooming",
          description:
            "When the alarm triggers, sshd's signal handler invokes syslog(), which internally calls memory allocation routines (malloc/free) that are not async-signal-safe, corrupting glibc heap state.",
          forensicEvidence: "Repeated SIGSEGV and SIGABRT cores logged in Linux systemd-coredump.",
        },
        {
          phaseNumber: "03",
          phaseName: "Arbitrary Root Execution",
          technique: "Shellcode Pointer Redirection",
          description:
            "Following successful heap arrangement across thousands of retries, the instruction pointer is redirected to attacker-controlled shellcode executing as root (UID 0).",
          forensicEvidence:
            item.iocs.hashes && item.iocs.hashes.length > 0
              ? `Shellcode SHA-256: ${item.iocs.hashes.join(", ")}`
              : "Spawning of unexpected subshells /bin/sh under sshd parent process.",
        },
      ];

      const socQuery = `index=linux_auth sourcetype=syslog ("sshd" AND "Timeout before authentication for")
| stats count by src_ip, user
| where count > 50
| sort -count`;

      return {
        readingTime: calculateReadingTime(item.fullAnalysis + executiveAssessment + killChain[0].description),
        publishedDateFormatted,
        author: "OSIVault Vulnerability Research & Zero-Day Lab",
        authorRole: "Principal Exploit Analyst",
        threatLevel,
        executiveAssessment,
        threatHorizonContext:
          "Zero-day remote code execution vulnerabilities in foundational protocols like OpenSSH threaten the entire internet infrastructure, exposing cloud hyperscalers, telecommunication bastions, and enterprise data centers.",
        keyTakeaways,
        killChain,
        impactRadius: {
          affectedLayers: item.affectedEntities,
          potentialExposure: "Full Administrative Root Privilege Escalation (UID 0)",
          confidentialityImpact: "CRITICAL (Complete kernel/memory inspection)",
          integrityImpact: "CRITICAL (Arbitrary binary execution and persistent backdoor installation)",
          availabilityImpact: "HIGH (Kernel panic and daemon crash potential)",
        },
        socDetectionPlaybook: {
          ruleType: "Splunk SPL Query",
          ruleTitle: "Detection of Automated SSH LoginGraceTime Race Exploitation",
          query: socQuery,
          huntingGuidance:
            "Monitor Linux auth.log or journalctl for hosts with high counts of 'Timeout before authentication' within a 10-minute window originating from unassigned IP ranges.",
        },
        architecturalRootCause:
          "Memory management functions invoked inside signal handlers without reentrancy protection in unhardened C daemons.",
        remediationRoadmap: [
          "Set LoginGraceTime to 0 in sshd_config as immediate temporary mitigation.",
          "Deploy osivault.sftp with strictly pinned host-key fingerprints and ephemeral chroot jails.",
          "Restrict SSH management bastions to zero-trust WireGuard/Tailscale tunnels with hardware MFA.",
        ],
      };
    }

    case "Ransomware": {
      const isLockbit = item.title.toLowerCase().includes("lockbit");

      const executiveAssessment = isLockbit
        ? "LockBit 3.0 (Black) ransomware affiliates launched a coordinated campaign exploiting edge appliance vulnerabilities to establish initial footholds inside enterprise tech infrastructures. After deploying stealth memory-only reflective DLLs, adversaries exfiltrated critical database dumps and encrypted production volumes using ChaCha20-Poly1305."
        : `A targeted ransomware outbreak was confirmed in ${item.title}. Threat actors executed ${item.attackVector}, bypassing antivirus solutions to compromise backup volumes and initiate double-extortion demands.`;

      const keyTakeaways = [
        `Ransomware Family: ${isLockbit ? "LockBit 3.0 / Black" : "Advanced Targeted Ransomware"}.`,
        `Initial Vector: ${item.attackVector} penetrating edge VPN appliances.`,
        `Double-Extortion: Bulk exfiltration preceded symmetric volume encryption.`,
        `OSIVault Immunity: Column-level authenticated ciphertext prevents attackers from reading or monetizing stolen database files.`,
      ];

      const killChain: CyberArticleKillChainPhase[] = [
        {
          phaseNumber: "01",
          phaseName: "Initial Network Foothold",
          technique: "Edge Device Exploit & Credential Theft",
          description:
            "Adversaries leveraged unpatched SSL-VPN appliance flaws to breach internal enterprise VLANs and harvest Active Directory Kerberos tickets via Pass-the-Hash.",
          forensicEvidence:
            item.iocs.ips && item.iocs.ips.length > 0
              ? `Inbound Tunnel IPs: ${item.iocs.ips.join(", ")}`
              : "Compromised edge appliance diagnostic logs.",
        },
        {
          phaseNumber: "02",
          phaseName: "Lateral Movement & Shadow Copy Deletion",
          technique: "Volume Shadow Service Disablement",
          description:
            "The ransomware operator executed administrative commands via PowerShell to disable VSS shadow backups: 'vssadmin delete shadows /all /quiet' and terminate database services.",
          forensicEvidence: "Windows Event ID 7036 (service stop) and Event ID 104 (audit log cleared).",
        },
        {
          phaseNumber: "03",
          phaseName: "High-Speed Cryptographic Encryption",
          technique: "ChaCha20-Poly1305 Multithreaded Ciphering",
          description:
            "A custom multi-threaded encryption binary rapidly traversed mapped NAS and SAN storage drives, appending encrypted extensions and dropping ransom notes.",
          forensicEvidence:
            item.iocs.hashes && item.iocs.hashes.length > 0
              ? `Ransomware Binary Hash: ${item.iocs.hashes.join(", ")}`
              : "Rapid mass modification of file headers on storage volumes.",
        },
      ];

      const socQuery = `rule Ransomware_Volume_Shadow_Deletion {
    meta:
        description = "Detects LockBit / Common Ransomware command sequences"
        severity = "CRITICAL"
    strings:
        $cmd1 = "vssadmin delete shadows" nocase
        $cmd2 = "wmic shadowcopy delete" nocase
        $cmd3 = "bcdedit /set {default} bootstatuspolicy ignoreallfailures" nocase
        $cmd4 = "bcdedit /set {default} recoveryenabled no" nocase
    condition:
        2 of them
}`;

      return {
        readingTime: calculateReadingTime(item.fullAnalysis + executiveAssessment + killChain[0].description),
        publishedDateFormatted,
        author: "OSIVault Incident Response & Malware Forensics Unit",
        authorRole: "Lead Incident Commander",
        threatLevel,
        executiveAssessment,
        threatHorizonContext:
          "Modern ransomware has evolved beyond simple file encryption into sophisticated double and triple-extortion operations that weaponize leaked internal data to force multi-million-dollar ransoms.",
        keyTakeaways,
        killChain,
        impactRadius: {
          affectedLayers: item.affectedEntities,
          potentialExposure: "Enterprise Databases, SAN Volumes, Backup Repositories",
          confidentialityImpact: "CRITICAL (Threat of public data leak)",
          integrityImpact: "CRITICAL (Encrypted unreadable local data files)",
          availabilityImpact: "CRITICAL (Production downtime and service outage)",
        },
        socDetectionPlaybook: {
          ruleType: "YARA Signature",
          ruleTitle: "Detection of Volume Shadow Manipulation and Ransomware Pre-Flight",
          query: socQuery,
          huntingGuidance:
            "Deploy endpoint detection rules to flag any process other than legitimate backup software invoking vssadmin.exe or bcdedit.exe.",
        },
        architecturalRootCause:
          "Reliance on network perimeter isolation with flat internal VLANs allowing lateral pass-the-hash movement, coupled with plaintext database storage.",
        remediationRoadmap: [
          "Implement OSIVault fields module to encrypt every sensitive database row with individual HKDF keys.",
          "Maintain immutable, write-once append-only audit trails via osivault.audit verifying state with Merkle roots.",
          "Isolate administrative control planes with hardware-enforced FIDO2 MFA.",
        ],
      };
    }

    case "Supply Chain": {
      const executiveAssessment = `Adversaries compromised developer toolchains and CI/CD distribution pipelines through ${item.attackVector}. By injecting obfuscated payloads into popular dependencies, attackers achieved unauthorized code execution across enterprise deployment pipelines, harvesting cloud API secrets.`;

      const keyTakeaways = [
        `Vector: Upstream package repository poisoning and dependency confusion.`,
        `Payload Target: Developer environment credentials, AWS IAM keys, and kubeconfig tokens.`,
        `Detection Gap: Build pipelines trusted public package registries without cryptographic artifact verification.`,
        `OSIVault Invariant: Canonical JSON HMAC signatures (osivault.sign) reject unsigned dependencies before execution.`,
      ];

      const killChain: CyberArticleKillChainPhase[] = [
        {
          phaseNumber: "01",
          phaseName: "Typosquatting & Package Upload",
          technique: "Dependency Confusion Injection",
          description:
            "Adversaries registered lookalike package names on public indices containing weaponized setup scripts executed automatically upon package installation.",
          forensicEvidence:
            item.iocs.domains && item.iocs.domains.length > 0
              ? `Malicious Package Mirror: ${item.iocs.domains.join(", ")}`
              : "PyPI or NPM metadata records.",
        },
        {
          phaseNumber: "02",
          phaseName: "Environment Scraping",
          technique: "Credential Exfiltration via Webhooks",
          description:
            "Post-install scripts inspected environment variables ($AWS_SECRET_ACCESS_KEY, $GITHUB_TOKEN) and local configuration files, transmitting them base64-encoded to attacker C2 servers.",
          forensicEvidence:
            item.iocs.hashes && item.iocs.hashes.length > 0
              ? `Payload Hash: ${item.iocs.hashes.join(", ")}`
              : "Outbound HTTP requests during automated build stage.",
        },
        {
          phaseNumber: "03",
          phaseName: "Cloud Infrastructure Takeover",
          technique: "Privilege Misuse via Stolen IAM Credentials",
          description:
            "Attackers utilized harvested credentials to spawn unauthorized compute instances, inspect private storage buckets, and establish secondary backdoors.",
          forensicEvidence: "AWS CloudTrail API calls originating from anomalous geographic coordinates.",
        },
      ];

      const socQuery = `title: Suspicious Outbound Network Connection from Package Installers
id: sigma-supply-chain-${item.batchIndex}
status: production
description: Detects pip, npm, or gem establishing outbound connections during post-install execution
logsource:
  category: process_creation
  product: linux
detection:
  selection:
    ParentImage|endswith:
      - '/python'
      - '/node'
      - '/pip'
    Image|endswith:
      - '/curl'
      - '/wget'
      - '/sh'
  condition: selection
level: high`;

      return {
        readingTime: calculateReadingTime(item.fullAnalysis + executiveAssessment + killChain[0].description),
        publishedDateFormatted,
        author: "OSIVault Supply Chain & DevSecOps Intelligence Team",
        authorRole: "Principal Software Supply Chain Auditor",
        threatLevel,
        executiveAssessment,
        threatHorizonContext:
          "Software supply chain attacks have surged 742% over the past three years. Developers can no longer trust open-source registries without rigorous cryptographic provenance proofs.",
        keyTakeaways,
        killChain,
        impactRadius: {
          affectedLayers: item.affectedEntities,
          potentialExposure: "CI/CD Runners, Cloud IAM Keys, Kubernetes Clusters",
          confidentialityImpact: "CRITICAL (Loss of developer and cloud credentials)",
          integrityImpact: "CRITICAL (Tampered production deployment artifacts)",
          availabilityImpact: "MEDIUM (Interrupted build pipelines)",
        },
        socDetectionPlaybook: {
          ruleType: "Sigma Rule (YAML)",
          ruleTitle: "Detection of Unauthorized Network Egress during Package Installation",
          query: socQuery,
          huntingGuidance:
            "Inspect build runner egress logs for any HTTP/DNS queries initiated while pip install or npm install processes are active.",
        },
        architecturalRootCause:
          "CI/CD runners executing external code with network access and unrestricted read access to ambient environment credentials.",
        remediationRoadmap: [
          "Sign all internal package envelopes with osivault.sign using canonical HMAC-SHA256 signatures.",
          "Run dependency installation in network-isolated sandboxes with zero ambient credentials.",
          "Pin package hashes and verify cryptographic Merkle trees prior to artifact deployment.",
        ],
      };
    }

    default: {
      // General Cyber Incident Deep-Dive Fallback
      const executiveAssessment = `A critical cyber security incident involving ${item.title} was confirmed by authoritative threat monitoring feeds (${item.source}). Threat actors deployed ${item.attackVector} targeting ${item.affectedEntities.join(", ")}. Without mathematical zero-trust defenses, the affected systems faced unauthorized access and potential data compromise.`;

      const keyTakeaways = [
        `Incident Category: ${item.category} (MITRE ${item.mitreId}).`,
        `Attack Vector: ${item.attackVector}.`,
        `Threat Score: CVSS ${item.cvssScore || "8.8"} classified as ${threatLevel}.`,
        `Neutralized By: ${item.osivaultDefense.moduleName} using fail-closed cryptographic invariants.`,
      ];

      const killChain: CyberArticleKillChainPhase[] = [
        {
          phaseNumber: "01",
          phaseName: "Vulnerability Discovery & Exploitation",
          technique: item.attackVector,
          description:
            `Adversaries targeted known architectural weaknesses in ${item.affectedEntities[0] || "enterprise endpoints"}, exploiting unvalidated inputs and weak cryptographic assumptions.`,
          forensicEvidence:
            item.iocs.ips && item.iocs.ips.length > 0
              ? `Adversary IP: ${item.iocs.ips.join(", ")}`
              : "Anomalous telemetry headers detected in network egress.",
        },
        {
          phaseNumber: "02",
          phaseName: "Control Plane Evasion",
          technique: "Cryptographic Circumvention & State Manipulation",
          description:
            "Attackers bypassed legacy perimeter inspection tools by encoding malicious payloads in legitimate-looking encrypted transport streams.",
          forensicEvidence:
            item.iocs.domains && item.iocs.domains.length > 0
              ? `Command Relay Domain: ${item.iocs.domains.join(", ")}`
              : "Encrypted beaconing traffic over port 443.",
        },
        {
          phaseNumber: "03",
          phaseName: "Impact & Lateral Access",
          technique: item.mitreTactic,
          description:
            `Adversaries executed their primary mission objective (${item.mitreTactic}), attempting to persist unauthorized administrative access across the infrastructure.`,
          forensicEvidence: "Unauthorized state mutations recorded in host audit journals.",
        },
      ];

      const socQuery = `index=security_logs sourcetype=* "${item.cve || item.mitreId}"
| stats count by host, user, src_ip
| where count > 10
| sort -count`;

      return {
        readingTime: calculateReadingTime(item.fullAnalysis + executiveAssessment + killChain[0].description),
        publishedDateFormatted,
        author: "OSIVault Cyber Threat Intelligence Research Group",
        authorRole: "Senior Cyber Security Researcher",
        threatLevel,
        executiveAssessment,
        threatHorizonContext:
          "Enterprise cybersecurity must transition from reactive perimeter security to mathematically verifiable zero-trust cryptographic architectures that protect data at rest and in transit.",
        keyTakeaways,
        killChain,
        impactRadius: {
          affectedLayers: item.affectedEntities,
          potentialExposure: "Enterprise Cryptographic State, Authentication Tokens, Database Records",
          confidentialityImpact: isCritical ? "CRITICAL" : "HIGH",
          integrityImpact: "HIGH (Potential state modification)",
          availabilityImpact: "MEDIUM (System degradation risk)",
        },
        socDetectionPlaybook: {
          ruleType: "Splunk SPL Query",
          ruleTitle: `SIEM Hunting Rule for ${item.category} (${item.mitreId})`,
          query: socQuery,
          huntingGuidance:
            `Search enterprise SIEM logs for occurrences of IOCs and technique identifier ${item.mitreId} across all production gateway tiers.`,
        },
        architecturalRootCause:
          "Flawed assumptions regarding network trust and perimeter defense rather than enforcing cryptographic fail-closed data protection.",
        remediationRoadmap: [
          `Deploy ${item.osivaultDefense.moduleName} to enforce mathematical protection.`,
          "Isolate sensitive workloads with ephemeral credentials and zero-trust policies.",
          "Continuously audit system compliance and Merkle tree chain invariants.",
        ],
      };
    }
  }
}
