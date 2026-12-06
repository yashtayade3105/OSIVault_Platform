export interface PublicApiSymbol {
  name: string;
  type: "function" | "class" | "model" | "cli" | "exception" | "middleware";
  signature: string;
  description: string;
  example?: string;
}

export interface IntegrationStep {
  stepNumber: number;
  title: string;
  titleHinglish: string;
  description: string;
  descriptionHinglish: string;
  code: string;
  language: string;
  filename?: string;
}

export interface AvatarTeachingChapter {
  id: string;
  title: string;
  speechEnglish: string;
  highlightCode?: string;
  keyTakeaway: string;
}

export interface OSIVaultModule {
  id: string;
  slug: string;
  namespace: string;
  name: string;
  shortTitle: string;
  tagline: string;
  taglineHinglish: string;
  badge: string;
  complianceStandard: string;
  complianceCode: string;
  accentColor: string;
  gradientFrom: string;
  gradientTo: string;
  testCount: number;
  testFile: string;
  envelopeSpec: string;
  motto: string;
  mottoHinglish: string;
  problemSolved: string;
  problemSolvedHinglish: string;
  architecturalSolution: string;
  architecturalSolutionHinglish: string;
  architectureFlow: string[];
  keyFeatures: {
    title: string;
    description: string;
    descriptionHinglish: string;
    metric: string;
  }[];
  publicApi: PublicApiSymbol[];
  overviewBullets?: string[];
  integrationSteps: IntegrationStep[];
  troubleshooting?: {
    symptom: string;
    cause: string;
    resolution: string;
  }[];
  avatarChapters: AvatarTeachingChapter[];
}

export const OSIVAULT_META = {
  name: "OSIVault",
  version: "0.1.0",
  company: "One Smarter Inc.",
  division: "OSIVault Security Engineering",
  leadAuthor: "Yash Tayade & OSIVault Security Engineering",
  contactEmail: "tayadeyash2005@gmail.com",
  charterStakeholders: ["Vikram Sethi", "Rushikesh (Owner)", "Prajval (Reviewer)", "Yash Tayade (Lead Architect)"],
  originSystems: [
    {
      name: "Concorde",
      role: "Enterprise Ticketing & Workflow System",
      contribution: "Core field-level envelope encryption & multi-tenant security patterns",
    },
    {
      name: "MeshKor",
      role: "Agentic Trust & Identity System",
      contribution: "Self-describing cryptographic envelopes & allowlist-first verification rule",
    },
    {
      name: "MIR Portal & Claims Platform",
      role: "Healthcare EDI 835/837 Adjudication Applications",
      contribution: "Tamper-evident HMAC-SHA-256 Merkle audit trail & hardware-gated SFTP EDI vault",
    },
  ],
  repoUrl: "https://github.com/OneSmarterInc/OSIVault_Security_System",
  installCommand: 'pip install "git+https://github.com/OneSmarterInc/OSIVault_Security_System.git"',
  pythonVersions: "Python 3.12 | 3.13",
  djangoVersions: "Django 4.2 LTS | 5.0 | 5.1 | 5.2 | 6.0+",
  databases: "PostgreSQL (Hardware Triggers & Advisory Locks), MySQL, MariaDB, SQLite",
  totalTests: 473,
  testPassRate: "472 Passed, 1 Skipped (PG-only)",
  testExecutionTime: "~28 Seconds",
  license: "MIT Enterprise License",
  mainMotto:
    "One versioned security core under every application. When monthly cryptographic audits require an algorithm, library, key size, or mode change, it changes ONCE inside OSIVault—applications bump their git tag pin, run the conformance suite, and zero application code changes.",
  mainMottoHinglish:
    "One versioned security core under every application. When monthly cryptographic audits require an algorithm, library, key size, or mode change, it changes ONCE inside OSIVault—applications bump their git tag pin, run the conformance suite, and zero application code changes.",
};

export const CHARTER_RULES = [
  {
    number: "01",
    title: "Self-Describing Cryptographic Envelopes",
    titleHinglish: "Self-Describing Cryptographic Envelopes",
    rule: "Every function that produces ciphertext, a checksum, a signature, or a token emits a self-describing envelope ($OSV1$, OSV1-SIG, OSIV) that names the algorithm, format version, hash algorithm, and key ID inside the authenticated or signed bytes—never alongside them where they could be swapped.",
    ruleHinglish: "Every function that produces ciphertext, a checksum, a signature, or a token emits a self-describing envelope ($OSV1$, OSV1-SIG, OSIV) that names the algorithm, format version, hash algorithm, and key ID inside the authenticated or signed bytes—never alongside them where they could be swapped.",
    badge: "Header Integrity",
  },
  {
    number: "02",
    title: "Allowlist-First Verification Gate",
    titleHinglish: "Allowlist-First Verification Gate",
    rule: "Every verifier reads the envelope identifiers first, checks them against the strict configured allowlist (ALLOWED_FIELD_ALGORITHMS, ALLOWED_MAC_ALGORITHMS, ALLOWED_SIGNATURE_ALGORITHMS), and rejects immediately before resolving keys or performing any cryptographic work.",
    ruleHinglish: "Every verifier reads the envelope identifiers first, checks them against the strict configured allowlist (ALLOWED_FIELD_ALGORITHMS, ALLOWED_MAC_ALGORITHMS, ALLOWED_SIGNATURE_ALGORITHMS), and rejects immediately before resolving keys or performing any cryptographic work.",
    badge: "Zero Confusion",
  },
  {
    number: "03",
    title: "Per-Class Algorithm Agility",
    titleHinglish: "Per-Class Algorithm Agility",
    rule: "Algorithms are configured per class rather than globally. Audit checksums, field encryption, token signing, and long-lived signatures evolve on independent schedules with tailored security margins.",
    ruleHinglish: "Algorithms are configured per class rather than globally. Audit checksums, field encryption, token signing, and long-lived signatures evolve on independent schedules with tailored security margins.",
    badge: "Crypto-Agile",
  },
  {
    number: "04",
    title: "Fail-Closed Production & Zero Forensic Retention",
    titleHinglish: "Fail-Closed Production & Zero Forensic Retention",
    rule: "When an algorithm leaves the allowlist or a key/signature mismatches, production fails closed with explicit exceptions—never falling back to plaintext. Temporary decrypted streams in RAM are overwritten with null bytes (\x00) before release.",
    ruleHinglish: "When an algorithm leaves the allowlist or a key/signature mismatches, production fails closed with explicit exceptions—never falling back to plaintext. Temporary decrypted streams in RAM are overwritten with null bytes (\x00) before release.",
    badge: "Zero Forensics",
  },
];

export const COMPLIANCE_MATRIX = [
  {
    mandate: "ePHI Encryption at Rest",
    standard: "HIPAA 45 CFR § 164.312(a)(2)(iv)",
    control: "AES-256-GCM envelope encryption with fresh 256-bit per-row DEK & HMAC-SHA-256 blind indexing",
    module: "osivault.fields",
    slug: "fields",
  },
  {
    mandate: "Tamper-Evident Audit Controls",
    standard: "HIPAA 45 CFR § 164.312(b)",
    control: "Keyed HMAC-SHA-256 Merkle hash-linked immutable ledger with PostgreSQL BEFORE UPDATE/DELETE triggers & signed checkpoints",
    module: "osivault.audit",
    slug: "audit",
  },
  {
    mandate: "Phishing-Resistant Authentication",
    standard: "NIST SP 800-63B AAL3",
    control: "FIDO2 / WebAuthn Level 3 hardware security keys (Dual YubiKey 5C NFC), clone detection & monotonic TOTP replay guard",
    module: "osivault.auth",
    slug: "auth",
  },
  {
    mandate: "Transmission & Storage Security",
    standard: "HIPAA § 164.312(e)(1)",
    control: "Strict SSH SHA-256 host-key pinning + AES-256-GCM at-rest OSIV file vault + YubiKey-gated zero-wipe Notepad viewer",
    module: "osivault.sftp",
    slug: "sftp",
  },
  {
    mandate: "Cryptographic Agility & Delegation",
    standard: "SOC2 Type II Trust Services",
    control: "Asymmetric RS256 / Ed25519 JWT issuance with RFC 7517 & RFC 8037 JWKS distribution & zero-downtime key rotation",
    module: "osivault.tokens",
    slug: "tokens",
  },
  {
    mandate: "Non-Repudiation Document Signing",
    standard: "ESIGN Act / eIDAS Standards",
    control: "Self-describing OSV1-SIG signature envelopes with strict allowlist-first enforcement over arbitrary bytes",
    module: "osivault.sign",
    slug: "sign",
  },
  {
    mandate: "Continuous Compliance Assessment",
    standard: "NIST CSF / ISO 27001",
    control: "Machine-readable cryptographic runtime inventory, baseline policy enforcement & automated compliance scorecards",
    module: "osivault.watch",
    slug: "watch",
  },
  {
    mandate: "Post-Quantum & Hybrid Readiness",
    standard: "NIST FIPS 205 / Mosca's Rule",
    control: "Stateless SLH-DSA, Hybrid Ed25519+SLH-DSA (OSV2-PQC$), OSV2-KEM$ & lattice-free crypto-agility policies",
    module: "osivault.pqc",
    slug: "pqc",
  },
];

export const OSIVAULT_MODULES: OSIVaultModule[] = [
  {
    id: "01",
    slug: "fields",
    namespace: "osivault.fields",
    name: "Field-Level Envelope Encryption & Blind Indexing",
    shortTitle: "Encrypted Fields & Blind Index",
    tagline: "Authenticated AES-256-GCM per-row DEK envelope encryption paired with O(1) HMAC-SHA-256 blind indexing.",
    taglineHinglish: "Authenticated AES-256-GCM per-row DEK envelope encryption paired with O(1) HMAC-SHA-256 blind indexing.",
    badge: "HIPAA § 164.312(a)(2)(iv)",
    complianceStandard: "HIPAA ePHI at Rest & PCI-DSS",
    complianceCode: "AES-256-GCM + HMAC-SHA-256",
    accentColor: "#06b6d4",
    gradientFrom: "from-cyan-500",
    gradientTo: "to-blue-600",
    testCount: 41,
    testFile: "tests/test_fields.py",
    envelopeSpec: "OSV1$AES-256-GCM$<key_id>$<base64url({v, alg, kid, iv_dek, edek, iv, ct})>",
    motto: "Never store plaintext sensitive identifiers in SQL tables, and never sacrifice O(1) B-Tree database indexing for strong randomized encryption.",
    mottoHinglish: "Never store plaintext sensitive identifiers in SQL tables, and never sacrifice O(1) B-Tree database indexing for strong randomized encryption.",
    problemSolved: "Traditional database column encryption either prevents WHERE-clause searching completely (because randomized IVs produce different ciphertexts for the same plaintext) or forces developers to use insecure deterministic encryption (ECB/static IV) which leaks frequency patterns and violates HIPAA. Decrypting full tables in Python degrades query latency from O(1) to O(N), crashing production databases at scale.",
    problemSolvedHinglish: "Traditional database column encryption either prevents WHERE-clause searching completely (because randomized IVs produce different ciphertexts for the same plaintext) or forces developers to use insecure deterministic encryption (ECB/static IV) which leaks frequency patterns and violates HIPAA. Decrypting full tables in Python degrades query latency from O(1) to O(N), crashing production databases at scale.",
    architecturalSolution: "osivault.fields implements two-tier AES-256-GCM Envelope Encryption alongside deterministic HMAC-SHA-256 Blind Indexing (SearchHash). Every encrypt() call generates a fresh 32-byte (256-bit) Data Encryption Key (DEK) via os.urandom(32). The DEK is encrypted under the Master Key (with AAD b'DEK-ENVELOPE-V1' and a 12-byte random IV), and the payload is encrypted under the DEK with optional context AAD and its own 12-byte IV. All parameters are packaged into a self-describing $OSV1$AES-256-GCM$ envelope. Simultaneously, SearchHash() computes a salted HMAC-SHA-256 digest stored in an indexed companion column for O(1) constant-time lookups.",
    architecturalSolutionHinglish: "osivault.fields implements two-tier AES-256-GCM Envelope Encryption alongside deterministic HMAC-SHA-256 Blind Indexing (SearchHash). Every encrypt() call generates a fresh 32-byte (256-bit) Data Encryption Key (DEK) via os.urandom(32). The DEK is encrypted under the Master Key (with AAD b'DEK-ENVELOPE-V1' and a 12-byte random IV), and the payload is encrypted under the DEK with optional context AAD and its own 12-byte IV. All parameters are packaged into a self-describing $OSV1$AES-256-GCM$ envelope. Simultaneously, SearchHash() computes a salted HMAC-SHA-256 digest stored in an indexed companion column for O(1) constant-time lookups.",
    architectureFlow: [
      "Plaintext Input (e.g. SSN '123-45-6789')",
      "CSPRNG Generates Fresh 32-Byte DEK (os.urandom(32))",
      "Master Key (LocalKeyring / AWS KMS) Encrypts DEK with AAD 'DEK-ENVELOPE-V1'",
      "DEK Encrypts Plaintext Payload with 12-Byte Nonce & Context AAD",
      "Emits Self-Describing Envelope: OSV1$AES-256-GCM$<kid>$<base64url>",
      "Parallel SearchHash() Emits Salted HMAC-SHA-256 Digest for O(1) SQL Index",
    ],
    keyFeatures: [
      {
        title: "Per-Record 256-Bit Envelope DEK",
        description: "Every single cell encryption generates a unique 32-byte DEK and two independent 12-byte GCM nonces (iv_dek & iv).",
    descriptionHinglish: "Every single cell encryption generates a unique 32-byte DEK and two independent 12-byte GCM nonces (iv_dek & iv).",
        metric: "256-Bit DEK",
      },
      {
        title: "O(1) HMAC-SHA-256 Blind Indexing",
        description: "SearchHash computes a keyed HMAC-SHA-256 digest using OSIVAULT_SEARCH_SALT so exact-match queries hit standard B-Tree indexes.",
    descriptionHinglish: "SearchHash computes a keyed HMAC-SHA-256 digest using OSIVAULT_SEARCH_SALT so exact-match queries hit standard B-Tree indexes.",
        metric: "O(1) Search",
      },
      {
        title: "Drop-In Django ORM Fields",
        description: "EncryptedCharField, EncryptedTextField, and EncryptedJSONField encrypt automatically on get_prep_value() and decrypt on from_db_value().",
    descriptionHinglish: "EncryptedCharField, EncryptedTextField, and EncryptedJSONField encrypt automatically on get_prep_value() and decrypt on from_db_value().",
        metric: "Zero Boilerplate",
      },
      {
        title: "Pluggable KMS & Zero-Downtime DEK Rotation",
        description: "Supports LocalKeyringProvider (OSIVAULT_FIELD_KEY) and AWSKMSProvider (boto3 GenerateDataKey), plus rotate_dek() for key migration.",
    descriptionHinglish: "Supports LocalKeyringProvider (OSIVAULT_FIELD_KEY) and AWSKMSProvider (boto3 GenerateDataKey), plus rotate_dek() for key migration.",
        metric: "AWS KMS Ready",
      },
    ],
    publicApi: [
      {
        name: "encrypt",
        type: "function",
        signature: "encrypt(plaintext: str | bytes, key: bytes | str | None = None, context: str | None = None, key_id: str = 'default') -> str",
        description: "Encrypts plaintext string or bytes using AES-256-GCM envelope encryption with a fresh 256-bit DEK and returns an OSV1$ envelope.",
      },
      {
        name: "decrypt",
        type: "function",
        signature: "decrypt(ciphertext_envelope: str, key: bytes | str | None = None, context: str | None = None) -> str",
        description: "Validates the OSV1$ header against ALLOWED_FIELD_ALGORITHMS first, unwraps the DEK, and decrypts the authenticated ciphertext.",
      },
      {
        name: "rotate_dek",
        type: "function",
        signature: "rotate_dek(ciphertext_envelope: str, new_key=None, old_key=None, context=None, key_id='default') -> str",
        description: "Decrypts an existing envelope under old_key and re-encrypts under new_key with a fresh DEK and nonces.",
      },
      {
        name: "SearchHash",
        type: "function",
        signature: "SearchHash(value: str | bytes, salt: str | bytes | None = None) -> str",
        description: "Computes deterministic 64-char hex HMAC-SHA-256 blind index digest using OSIVAULT_SEARCH_SALT.",
      },
      {
        name: "EncryptedCharField / EncryptedTextField / EncryptedJSONField",
        type: "model",
        signature: "EncryptedCharField(*args, key=None, context=None, search_hash=False, **kwargs)",
        description: "Transparent Django ORM model fields that encrypt values before SQL write and decrypt upon model instantiation.",
      },
      {
        name: "LocalKeyringProvider / AWSKMSProvider",
        type: "class",
        signature: "AWSKMSProvider(aws_region: str | None = None, default_key_id: str | None = None)",
        description: "KMS key management providers enforcing fail-closed behavior in production if OSIVAULT_FIELD_KEY is missing.",
      },
      {
        name: "FieldEncryptionError",
        type: "exception",
        signature: "class FieldEncryptionError(Exception)",
        description: "Raised immediately on header format mismatch, disallowed algorithm, corrupted base64/JSON, or GCM MAC tag failure.",
      },
    ],
    overviewBullets: [
      "Cipher Suite: AES-256-GCM (AEAD) with a fresh 256-bit random Data Encryption Key (DEK) and 12-byte IV per encryption.",
      "Self-Describing Envelope: Stored as OSV1$AES-256-GCM$<kid>$<base64url_payload> with allowlist-first algorithm enforcement.",
      "Context AAD Binding: Optional context= string prevents ciphertext copy-paste attacks across columns, rows, or tenants.",
      "Blind-Index Search: SearchHash(value) uses deterministic HMAC-SHA-256 so models can query encrypted fields via standard Django ORM filters.",
      "Production Fail-Closed: When ENVIRONMENT=production (or prod), missing OSIVAULT_FIELD_KEY or OSIVAULT_SEARCH_SALT raises an error immediately."
    ],
    integrationSteps: [
      {
        stepNumber: 1,
        title: "Step 1 — Installation",
        titleHinglish: "Step 1 — Installation",
        description: "Install OSIVault directly from GitHub into your project virtual environment (optional: install boto3 for AWSKMSProvider).",
        descriptionHinglish: "Install OSIVault directly from GitHub into your project virtual environment (optional: install boto3 for AWSKMSProvider).",
        filename: "terminal",
        language: "bash",
        code: `pip install "git+https://github.com/OneSmarterInc/OSIVault_Security_System.git"

# Optional: If you use AWS KMS via AWSKMSProvider, install boto3 as well:
pip install boto3`,
      },
      {
        stepNumber: 2,
        title: "Step 2 — Configure Keys & Django Settings",
        titleHinglish: "Step 2 — Configure Keys & Django Settings",
        description: "Generate a strong 256-bit (32-byte) master field key and blind-index HMAC salt, add to .env, and load them in Django settings.py.",
        descriptionHinglish: "Generate a strong 256-bit (32-byte) master field key and blind-index HMAC salt, add to .env, and load them in Django settings.py.",
        filename: ".env & config/settings.py",
        language: "python",
        code: `# 1. Generate a strong 256-bit (32-byte) master field key and a blind-index HMAC salt:
python -c "import os; print('OSIVAULT_FIELD_KEY=hex:' + os.urandom(32).hex()); print('OSIVAULT_SEARCH_SALT=' + os.urandom(32).hex())"

# 2. Add these secrets to your .env or environment variables:
# ENVIRONMENT=production
# OSIVAULT_FIELD_KEY=hex:<64_hex_characters>
# OSIVAULT_SEARCH_SALT=<your_64_char_random_salt>

# 3. Load them in Django settings.py (no INSTALLED_APPS entry required):
import os

OSIVAULT_FIELD_KEY = os.environ.get("OSIVAULT_FIELD_KEY")
OSIVAULT_SEARCH_SALT = os.environ.get("OSIVAULT_SEARCH_SALT")`,
      },
      {
        stepNumber: 3,
        title: "Step 3 — Add Encrypted Fields to Django Models",
        titleHinglish: "Step 3 — Add Encrypted Fields to Django Models",
        description: "Use EncryptedCharField, EncryptedTextField, and EncryptedJSONField in models.py. Pair searchable fields with a CharField(max_length=64, db_index=True) via SearchHash().",
        descriptionHinglish: "Use EncryptedCharField, EncryptedTextField, and EncryptedJSONField in models.py. Pair searchable fields with a CharField(max_length=64, db_index=True) via SearchHash().",
        filename: "yourapp/models.py",
        language: "python",
        code: `from django.db import models
from osivault.fields import EncryptedCharField, EncryptedTextField, EncryptedJSONField, SearchHash

class PatientRecord(models.Model):
    patient_id = models.CharField(max_length=32, unique=True)
    ssn = EncryptedCharField(
        max_length=255,
        context="patient:ssn",
        search_hash=True,
        null=True,
        blank=True,
    )
    ssn_hash = models.CharField(max_length=64, db_index=True, blank=True, default="")
    clinical_notes = EncryptedTextField(context="patient:notes", blank=True, default="")
    metadata = EncryptedJSONField(context="patient:meta", null=True, blank=True)

    def save(self, *args, **kwargs):
        if self.ssn:
            self.ssn_hash = SearchHash(self.ssn)
        else:
            self.ssn_hash = ""
        super().save(*args, **kwargs)`,
      },
      {
        stepNumber: 4,
        title: "Step 4 — Generate & Apply Migrations",
        titleHinglish: "Step 4 — Generate & Apply Migrations",
        description: "All osivault.fields model classes implement Django deconstruct() cleanly: context and search_hash are preserved while secret keys are never serialized.",
        descriptionHinglish: "All osivault.fields model classes implement Django deconstruct() cleanly: context and search_hash are preserved while secret keys are never serialized.",
        filename: "terminal",
        language: "bash",
        code: `python manage.py makemigrations
python manage.py migrate`,
      },
      {
        stepNumber: 5,
        title: "Step 5 — Usage, Blind-Index Querying & Key Rotation",
        titleHinglish: "Step 5 — Usage, Blind-Index Querying & Key Rotation",
        description: "Create, query via O(1) SearchHash blind indexes without decrypting SQL rows, and rotate master keys seamlessly with rotate_dek().",
        descriptionHinglish: "Create, query via O(1) SearchHash blind indexes without decrypting SQL rows, and rotate master keys seamlessly with rotate_dek().",
        filename: "yourapp/services.py",
        language: "python",
        code: `from yourapp.models import PatientRecord
from osivault.fields import SearchHash, encrypt, decrypt, rotate_dek, FieldEncryptionError

# Create (automatically encrypted before hitting database)
patient = PatientRecord.objects.create(
    patient_id="PAT-1001",
    ssn="123-45-6789",
    clinical_notes="Patient stable.",
    metadata={"allergies": ["Penicillin"], "active": True},
)

# Read (automatically decrypted on model retrieval)
fetched = PatientRecord.objects.get(patient_id="PAT-1001")
print(fetched.ssn)       # "123-45-6789"
print(fetched.metadata)  # {"allergies": ["Penicillin"], "active": True}

# Blind-index O(1) query without decrypting the database
match = PatientRecord.objects.filter(ssn_hash=SearchHash("123-45-6789")).first()

# Standalone Encrypt / Decrypt & Key Rotation
ct = encrypt("Confidential Payload", context="tenant:alpha")
plaintext = decrypt(ct, context="tenant:alpha")

new_key = "hex:" + ("2b" * 32)
ct_rotated = rotate_dek(ct, new_key=new_key, context="tenant:alpha")`,
      }
    ],
    troubleshooting: [
      { symptom: "ValueError: OSIVAULT_FIELD_KEY environment variable is missing", cause: "ENVIRONMENT=production without OSIVAULT_FIELD_KEY.", resolution: "Set OSIVAULT_FIELD_KEY=hex:<64_hex> in env or settings.py." },
      { symptom: "ValueError: OSIVAULT_SEARCH_SALT environment variable is missing", cause: "Calling SearchHash() in production without OSIVAULT_SEARCH_SALT.", resolution: "Set OSIVAULT_SEARCH_SALT in env or settings.py." },
      { symptom: "ValueError: Invalid 'hex:' master key length", cause: "Key starts with 'hex:' but is not 68 chars total (hex: + 64 hex chars).", resolution: "Provide an exact 32-byte hex key (64 hex chars after 'hex:')." },
      { symptom: "FieldEncryptionError: Decryption or MAC tag authentication failure", cause: "Wrong key, wrong context= AAD, or tampered database ciphertext.", resolution: "Verify OSIVAULT_FIELD_KEY and matching context= value." },
      { symptom: "ValueError: Out of range float values are not JSON compliant", cause: "Passing float('nan') or Infinity into EncryptedJSONField.", resolution: "Sanitize NaN/Infinity values before saving." }
    ],
    avatarChapters: [
      {
        id: "fields-1",
        title: "Motto & Purpose (Why osivault.fields?)",
        speechEnglish:
          "Welcome to osivault.fields! Its core motto is simple: protect sensitive ePHI and PII at rest using authenticated AES-256-GCM envelope encryption without sacrificing O(1) database search performance.",
        keyTakeaway: "AES-256-GCM Envelope Encryption + O(1) HMAC-SHA-256 Blind Indexing",
      },
      {
        id: "fields-2",
        title: "How It Operates: 2-Tier DEK Envelope & SearchHash",
        speechEnglish:
          "Under the hood, every encryption generates a fresh 256-bit Data Encryption Key via os.urandom(32). The DEK is wrapped by the Master Key with AAD 'DEK-ENVELOPE-V1', while your data is encrypted by the DEK. It outputs a self-describing OSV1 envelope, while SearchHash generates a salted HMAC-SHA-256 digest for B-Tree indexing.",
        highlightCode: `return f"OSV1$AES-256-GCM\${key_id}\${b64_payload}"`,
        keyTakeaway: "Fresh 32-byte DEK + two 12-byte nonces per encryption call",
      },
      {
        id: "fields-3",
        title: "How to Integrate with Django ORM",
        speechEnglish:
          "Integration takes three minutes: set OSIVAULT_FIELD_KEY in your environment, replace standard Django fields with EncryptedCharField, EncryptedTextField, or EncryptedJSONField, and use SearchHash for exact-match indexed queries.",
        highlightCode: `ssn = EncryptedCharField(max_length=11, context="patient_ssn")`,
        keyTakeaway: "Drop-in Django model fields with zero query refactoring",
      },
    ],
  },
  {
    id: "02",
    slug: "audit",
    namespace: "osivault.audit",
    name: "Tamper-Evident Merkle Hash-Chain Audit Ledger",
    shortTitle: "Merkle Audit Ledger",
    tagline: "Keyed HMAC-SHA-256 cryptographic hash-chain with PostgreSQL immutability triggers, advisory locks & signed checkpoints.",
    taglineHinglish: "Keyed HMAC-SHA-256 cryptographic hash-chain with PostgreSQL immutability triggers, advisory locks & signed checkpoints.",
    badge: "HIPAA 45 CFR § 164.312(b)",
    complianceStandard: "HIPAA Audit Controls & SOC2",
    complianceCode: "HMAC-SHA-256 Merkle + PG Trigger",
    accentColor: "#10b981",
    gradientFrom: "from-emerald-500",
    gradientTo: "to-teal-600",
    testCount: 35,
    testFile: "tests/test_audit.py",
    envelopeSpec: '{"fmt_ver": 1, "hash_alg": "SHA-256", "key_id": "k1", "mac_alg": "HMAC-SHA-256"}',
    motto: "Make every audit log mathematically unforgeable and physically immutable at both the Django ORM layer and the PostgreSQL engine layer.",
    mottoHinglish: "Make every audit log mathematically unforgeable and physically immutable at both the Django ORM layer and the PostgreSQL engine layer.",
    problemSolved: "Standard database audit tables are trivially compromised: a rogue DBA, compromised root credential, or SQL injection vulnerability can run UPDATE or DELETE FROM audit_log to erase evidence of data theft or financial fraud. Furthermore, concurrent writes in high-traffic systems can cause race conditions that fork hash chains, and whole-table truncation can bypass simple row-to-row linkage.",
    problemSolvedHinglish: "Standard database audit tables are trivially compromised: a rogue DBA, compromised root credential, or SQL injection vulnerability can run UPDATE or DELETE FROM audit_log to erase evidence of data theft or financial fraud. Furthermore, concurrent writes in high-traffic systems can cause race conditions that fork hash chains, and whole-table truncation can bypass simple row-to-row linkage.",
    architecturalSolution: "osivault.audit enforces four layers of defense: (1) Keyed HMAC-SHA-256 Merkle Chaining over canonical sorted JSON including previous_hash, microsecond UTC timestamp, actor, tenant, resource, old_values, and new_values; (2) Concurrency Serialization via PostgreSQL transaction-level advisory locks (pg_advisory_xact_lock with CRC32 table key) and SELECT FOR UPDATE; (3) Dual Immutability Guards—Django ORM OSIVaultAuditQuerySet blocks update/delete/bulk_create while PostgreSQL BEFORE UPDATE OR DELETE triggers block raw SQL manipulation; (4) Signed Periodic Checkpoints (OSIVaultAuditCheckpoint) that detect whole-table truncation or replacement.",
    architecturalSolutionHinglish: "osivault.audit enforces four layers of defense: (1) Keyed HMAC-SHA-256 Merkle Chaining over canonical sorted JSON including previous_hash, microsecond UTC timestamp, actor, tenant, resource, old_values, and new_values; (2) Concurrency Serialization via PostgreSQL transaction-level advisory locks (pg_advisory_xact_lock with CRC32 table key) and SELECT FOR UPDATE; (3) Dual Immutability Guards—Django ORM OSIVaultAuditQuerySet blocks update/delete/bulk_create while PostgreSQL BEFORE UPDATE OR DELETE triggers block raw SQL manipulation; (4) Signed Periodic Checkpoints (OSIVaultAuditCheckpoint) that detect whole-table truncation or replacement.",
    architectureFlow: [
      "Model Event (CREATE / UPDATE / DELETE) or Explicit osivault.audit.append()",
      "Acquire PostgreSQL Transaction Lock: SELECT pg_advisory_xact_lock(crc32(table))",
      "Fetch Last Entry Hash via SELECT ... FOR UPDATE ORDER BY pk DESC",
      "Serialize Canonical Sorted JSON + Validate Envelope (fmt_ver=1, HMAC-SHA-256)",
      "Compute Keyed HMAC-SHA-256 entry_hash & Insert with _osivault_append_token=True",
      "PostgreSQL Trigger trg_osivault_immutable Blocks Any Future UPDATE or DELETE",
    ],
    keyFeatures: [
      {
        title: "Keyed HMAC-SHA-256 Merkle Chain",
        description: "Each row authenticates previous_hash, microsecond ISO-8601 timestamp, actor, tenant, resource, old_values, and new_values.",
    descriptionHinglish: "Each row authenticates previous_hash, microsecond ISO-8601 timestamp, actor, tenant, resource, old_values, and new_values.",
        metric: "SHA-256 Chain",
      },
      {
        title: "PostgreSQL Hardware Trigger Lock",
        description: "install_postgres_immutability_trigger installs a PL/pgSQL BEFORE UPDATE OR DELETE trigger that blocks even superuser SQL edits.",
    descriptionHinglish: "install_postgres_immutability_trigger installs a PL/pgSQL BEFORE UPDATE OR DELETE trigger that blocks even superuser SQL edits.",
        metric: "DB-Level Lock",
      },
      {
        title: "1-Line Auto Signal Auditing",
        description: "register_audit_signal(Model, AuditModel, CentralAuditModel) automatically captures CREATE, UPDATE diffs, and DELETE events.",
    descriptionHinglish: "register_audit_signal(Model, AuditModel, CentralAuditModel) automatically captures CREATE, UPDATE diffs, and DELETE events.",
        metric: "1-Line Setup",
      },
      {
        title: "Signed Checkpoints & Chunked Verification",
        description: "verify_chain() streams millions of rows in 2,000-row chunks; checkpoint() signs table state to catch whole-table truncation.",
    descriptionHinglish: "verify_chain() streams millions of rows in 2,000-row chunks; checkpoint() signs table state to catch whole-table truncation.",
        metric: "2,000/Chunk",
      },
    ],
    publicApi: [
      {
        name: "append",
        type: "function",
        signature: "append(model_class, actor, tenant, resource_type, resource_id, action, old_values=None, new_values=None, key_provider=None) -> OSIVaultAuditLog",
        description: "Atomically appends a new cryptographically chained audit record under pg_advisory_xact_lock and select_for_update.",
      },
      {
        name: "verify_chain",
        type: "function",
        signature: "verify_chain(model_class, key_provider=None, full_report=True) -> AuditVerificationReport",
        description: "Walks the entire audit table in 2,000-row chunks verifying previous_hash linkage and HMAC-SHA-256 signatures under current/previous keys.",
      },
      {
        name: "checkpoint / verify_checkpoint",
        type: "function",
        signature: "checkpoint(model_class, key_provider=None) -> OSIVaultAuditCheckpoint",
        description: "Creates and verifies signed periodic table checkpoints binding last_entry_hash, row_count, and previous_checkpoint_hash.",
      },
      {
        name: "register_audit_signal",
        type: "function",
        signature: "register_audit_signal(target_model_class, audit_model_class, central_audit_model_class=None, tenant_name='default_tenant', actor_field=None)",
        description: "1-line helper registering pre_save, post_save, and post_delete signals with automatic pre-save diff snapshots and PG trigger installation.",
      },
      {
        name: "OSIVaultAuditMiddleware",
        type: "middleware",
        signature: "osivault.audit.OSIVaultAuditMiddleware",
        description: "Django middleware that automatically populates thread-local current_actor (from request.user) and current_tenant (from X-Tenant-ID header).",
      },
      {
        name: "install_postgres_immutability_trigger",
        type: "function",
        signature: "install_postgres_immutability_trigger(table_name: str) -> None",
        description: "Installs PL/pgSQL BEFORE UPDATE OR DELETE trigger raising an exception on any modification attempt.",
      },
      {
        name: "ImmutabilityError / AllowlistError",
        type: "exception",
        signature: "class ImmutabilityError(AuditError)",
        description: "Raised whenever code or SQL attempts to update, delete, bulk_create, or bypass osivault.audit.append().",
      },
    ],
    overviewBullets: [
      "Merkle Hash-Chaining: Every audit row links to the previous entry_hash using HMAC-SHA-256 over canonical JSON.",
      "Auto-PK & UUID-PK Support: Supports standard BigAutoField and custom UUIDField primary keys cleanly.",
      "ORM Immutability Guards: Blocks .update(), .delete(), .bulk_create(), and direct .save() outside osivault.audit.append().",
      "PostgreSQL Hardware Triggers: Automatically installs BEFORE UPDATE OR DELETE database triggers via register_audit_signal() or install_postgres_immutability_trigger().",
      "Signed Checkpoints: Periodic checkpoint() / verify_checkpoint() records catch whole-table replacement or truncation attacks.",
      "Automatic Signal & Request Context: register_audit_signal() captures CREATE, UPDATE (with pre-save diff), and DELETE; OSIVaultAuditMiddleware tracks actor and X-Tenant-ID."
    ],
    integrationSteps: [
      {
        stepNumber: 1,
        title: "Step 1 — Installation",
        titleHinglish: "Step 1 — Installation",
        description: "Install OSIVault (or include [postgres] extras for PostgreSQL production deployments).",
        descriptionHinglish: "Install OSIVault (or include [postgres] extras for PostgreSQL production deployments).",
        filename: "terminal",
        language: "bash",
        code: `pip install "git+https://github.com/OneSmarterInc/OSIVault_Security_System.git"

# If using PostgreSQL in production:
pip install "osivault[postgres] @ git+https://github.com/OneSmarterInc/OSIVault_Security_System.git"`,
      },
      {
        stepNumber: 2,
        title: "Step 2 — Configure Django settings.py & Signing Keys",
        titleHinglish: "Step 2 — Configure Django settings.py & Signing Keys",
        description: "Generate a strong 32+ byte HMAC signing key, register osivault.audit in INSTALLED_APPS, and optionally enable OSIVaultAuditMiddleware.",
        descriptionHinglish: "Generate a strong 32+ byte HMAC signing key, register osivault.audit in INSTALLED_APPS, and optionally enable OSIVaultAuditMiddleware.",
        filename: "config/settings.py",
        language: "python",
        code: `# Key generation:
# python -c "import os; print('OSIVAULT_AUDIT_CURRENT_KEY=' + os.urandom(32).hex())"

import os

INSTALLED_APPS = [
    # ...
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "osivault.audit",
    "yourapp",
]

MIDDLEWARE = [
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "osivault.audit.signals.OSIVaultAuditMiddleware",  # Optional: auto-captures actor & X-Tenant-ID
]

OSIVAULT_AUDIT_CURRENT_KEY = os.environ.get("OSIVAULT_AUDIT_CURRENT_KEY")
OSIVAULT_AUDIT_PREVIOUS_KEY = os.environ.get("OSIVAULT_AUDIT_PREVIOUS_KEY")  # Used during key rotation`,
      },
      {
        stepNumber: 3,
        title: "Step 3 — Define Your Concrete Audit Model(s)",
        titleHinglish: "Step 3 — Define Your Concrete Audit Model(s)",
        description: "OSIVaultAuditLog is abstract. Subclass it in your app's models.py using standard integer PK or UUIDField PK.",
        descriptionHinglish: "OSIVaultAuditLog is abstract. Subclass it in your app's models.py using standard integer PK or UUIDField PK.",
        filename: "yourapp/models.py",
        language: "python",
        code: `import uuid
from django.db import models
from osivault.audit.models import OSIVaultAuditLog

class AppAuditLog(OSIVaultAuditLog):
    class Meta:
        db_table = "app_audit_log"

# Optional: UUID Primary Key Audit Model
class CentralUuidAuditLog(OSIVaultAuditLog):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    class Meta:
        db_table = "central_uuid_audit_log"`,
      },
      {
        stepNumber: 4,
        title: "Step 4 — Generate & Run Migrations",
        titleHinglish: "Step 4 — Generate & Run Migrations",
        description: "Creates your concrete audit table(s) along with osivault_audit_checkpoint.",
        descriptionHinglish: "Creates your concrete audit table(s) along with osivault_audit_checkpoint.",
        filename: "terminal",
        language: "bash",
        code: `python manage.py makemigrations
python manage.py migrate`,
      },
      {
        stepNumber: 5,
        title: "Step 5 — Usage Modes (Manual Append, Signals, Bulk Delete & Checkpoints)",
        titleHinglish: "Step 5 — Usage Modes (Manual Append, Signals, Bulk Delete & Checkpoints)",
        description: "Use audit.append(), verify_chain(), register_audit_signal(), audit_bulk_delete(), and signed checkpoints for tamper-evident non-repudiation.",
        descriptionHinglish: "Use audit.append(), verify_chain(), register_audit_signal(), audit_bulk_delete(), and signed checkpoints for tamper-evident non-repudiation.",
        filename: "yourapp/audit_usage.py",
        language: "python",
        code: `import osivault.audit as audit
from osivault.audit import register_audit_signal, audit_bulk_delete
from yourapp.models import AppAuditLog, PatientClaim

# 1. Manual Append & Chain Verification
audit.append(
    AppAuditLog,
    actor="admin_user",
    tenant="hospital_a",
    resource_type="Claim",
    resource_id="CLM-1001",
    action="APPROVED",
    old_values={"status": "PENDING"},
    new_values={"status": "APPROVED"},
)

report = audit.verify_chain(AppAuditLog)
if not report.is_intact:
    raise RuntimeError(f"Tampering at PK {report.failed_pk}: {report.failure_reason}")

# 2. Automatic 1-Line Model Signal Auditing (in yourapp/apps.py ready()) & Bulk Delete
register_audit_signal(PatientClaim, AppAuditLog, tenant_name="hospital_a")
deleted = audit_bulk_delete(PatientClaim.objects.filter(archived=True), AppAuditLog, actor="cleanup_job")

# 3. Signed Checkpoints & Key Rotation
cp = audit.checkpoint(AppAuditLog)
cp_report = audit.verify_checkpoint(cp, AppAuditLog)
assert cp_report.is_valid`,
      }
    ],
    troubleshooting: [
      { symptom: "ConfigurationError: missing required environment variable 'OSIVAULT_AUDIT_CURRENT_KEY'", cause: "DEBUG=False (or production env) without OSIVAULT_AUDIT_CURRENT_KEY.", resolution: "Set OSIVAULT_AUDIT_CURRENT_KEY in env or settings.py." },
      { symptom: "ImmutabilityError: can only be created through osivault.audit.append()", cause: "Calling Model(...).save(), .update(), or .delete() directly.", resolution: "Always use osivault.audit.append()." },
      { symptom: "verify_chain() reports is_intact=False", cause: "Row modified/deleted directly in SQL, or old key missing after rotation.", resolution: "Restore from backup / set OSIVAULT_AUDIT_PREVIOUS_KEY." },
      { symptom: "PostgreSQL trigger not firing in SQLite tests", cause: "Triggers target PostgreSQL PL/pgSQL only; SQLite relies on ORM guards.", resolution: "Run concurrency/trigger verification on PostgreSQL." }
    ],
    avatarChapters: [
      {
        id: "audit-1",
        title: "Motto & Problem Solved (Tamper-Proof Audit Trail)",
        speechEnglish:
          "Let's explore osivault.audit! Its mission is to guarantee tamper-evident, cryptographically verifiable audit trails that even a privileged database administrator cannot alter or erase.",
        keyTakeaway: "Immutable HMAC-SHA-256 Merkle Chain + PostgreSQL Row Triggers",
      },
      {
        id: "audit-2",
        title: "Merkle Hash-Chain & PostgreSQL Advisory Locks",
        speechEnglish:
          "Every record computes an HMAC-SHA-256 digest over canonical sorted JSON linking the prior row's entry_hash. Concurrency is serialized via pg_advisory_xact_lock and SELECT FOR UPDATE, while PostgreSQL BEFORE UPDATE OR DELETE triggers block raw SQL tampering.",
        highlightCode: `SELECT pg_advisory_xact_lock(crc32(table_name))`,
        keyTakeaway: "Serialized concurrency + dual ORM & DB-engine immutability guards",
      },
      {
        id: "audit-3",
        title: "1-Line Signal Integration & Chain Verification",
        speechEnglish:
          "With register_audit_signal(), a single line hooks pre_save, post_save, and post_delete signals to log diffs automatically. Calling verify_chain() and checkpoint() proves compliance to HIPAA and SOC2 auditors.",
        highlightCode: `register_audit_signal(InsuranceClaim, ClaimAuditLog)`,
        keyTakeaway: "1-line automatic model diff auditing + signed checkpoints",
      },
    ],
  },
  {
    id: "03",
    slug: "auth",
    namespace: "osivault.auth",
    name: "Hardware FIDO2 WebAuthn (YubiKey) & Monotonic MFA",
    shortTitle: "FIDO2 YubiKey & MFA",
    tagline: "NIST SP 800-63B AAL3 hardware security key ceremonies, clone detection, monotonic TOTP replay guards & plug-and-play portals.",
    taglineHinglish: "NIST SP 800-63B AAL3 hardware security key ceremonies, clone detection, monotonic TOTP replay guards & plug-and-play portals.",
    badge: "NIST SP 800-63B AAL3",
    complianceStandard: "NIST AAL3 Phishing-Resistant MFA",
    complianceCode: "FIDO2 CTAP2 + Monotonic TOTP",
    accentColor: "#8b5cf6",
    gradientFrom: "from-violet-500",
    gradientTo: "to-purple-600",
    testCount: 46,
    testFile: "tests/test_auth.py",
    envelopeSpec: "W3C WebAuthn Level 3 Attestation/Assertion + SHA-256 Zero-Knowledge Recovery Hashes",
    motto: "Eliminate phishing, SIM-swapping, and TOTP replay attacks with hardware-bound FIDO2 cryptographic assertions and monotonic counter guards.",
    mottoHinglish: "Eliminate phishing, SIM-swapping, and TOTP replay attacks with hardware-bound FIDO2 cryptographic assertions and monotonic counter guards.",
    problemSolved: "SMS OTP is easily hijacked via SIM-swapping, and standard Authenticator TOTP codes can be stolen in real-time by Evilginx reverse-proxy phishing or replayed by an attacker within the same 30-second validity window. Building W3C WebAuthn Level 3 hardware ceremonies, dual-key backup slots, and recovery flows from scratch takes months of complex cryptographic work.",
    problemSolvedHinglish: "SMS OTP is easily hijacked via SIM-swapping, and standard Authenticator TOTP codes can be stolen in real-time by Evilginx reverse-proxy phishing or replayed by an attacker within the same 30-second validity window. Building W3C WebAuthn Level 3 hardware ceremonies, dual-key backup slots, and recovery flows from scratch takes months of complex cryptographic work.",
    architecturalSolution: "osivault.auth delivers NIST SP 800-63B AAL3 authentication out of the box: (1) WebAuthnRegistrar & WebAuthnAsserter for FIDO2 YubiKey 5C USB/NFC hardware keys with strict RP ID & Origin binding, Dual-Slot support (Primary + Backup YubiKey, max 2 per user), and monotonic sign_count verification to detect cloned hardware keys; (2) TOTPVerifier with valid_window=0 and monotonic timecode tracking (current_counter > last_counter) that blocks replay attacks inside the same 30s window; (3) EmailOTPAdapter with 6-digit CSPRNG codes, 10-minute expiry, and 5-attempt lockout; (4) RecoveryCodes storing 8 single-use XXXXX-XXXXX codes exclusively as SHA-256 hashes; plus built-in UI portals and 14 REST API endpoints.",
    architecturalSolutionHinglish: "osivault.auth delivers NIST SP 800-63B AAL3 authentication out of the box: (1) WebAuthnRegistrar & WebAuthnAsserter for FIDO2 YubiKey 5C USB/NFC hardware keys with strict RP ID & Origin binding, Dual-Slot support (Primary + Backup YubiKey, max 2 per user), and monotonic sign_count verification to detect cloned hardware keys; (2) TOTPVerifier with valid_window=0 and monotonic timecode tracking (current_counter > last_counter) that blocks replay attacks inside the same 30s window; (3) EmailOTPAdapter with 6-digit CSPRNG codes, 10-minute expiry, and 5-attempt lockout; (4) RecoveryCodes storing 8 single-use XXXXX-XXXXX codes exclusively as SHA-256 hashes; plus built-in UI portals and 14 REST API endpoints.",
    architectureFlow: [
      "User Enrolls Email via EmailOTPAdapter (6-Digit CSPRNG, 10m TTL, Max 5 Tries)",
      "WebAuthnRegistrar Issues Challenge -> User Touches YubiKey Golden Sensor (Slot 1 Primary / Slot 2 Backup)",
      "WebAuthnAsserter Verifies CTAP2 Signature, Origin, RP_ID & Monotonic sign_count",
      "TOTPVerifier Enforces current_counter > last_counter (Blocks 30s Window Replay)",
      "RecoveryCodes Generates 8 Single-Use XXXXX-XXXXX Codes Stored as SHA-256 Hashes",
      "Automatically Issues osivault.tokens JWT & Appends Event to osivault.audit",
    ],
    keyFeatures: [
      {
        title: "Dual-Slot FIDO2 YubiKey Ceremonies",
        description: "Supports Primary and Backup hardware keys (USB/NFC) per user with cryptographic origin binding and clone detection.",
    descriptionHinglish: "Supports Primary and Backup hardware keys (USB/NFC) per user with cryptographic origin binding and clone detection.",
        metric: "2 YubiKey Slots",
      },
      {
        title: "Monotonic TOTP Replay Guard",
        description: "TOTPVerifier tracks the exact 30-second timecode counter and rejects any second use of an OTP within the same window.",
    descriptionHinglish: "TOTPVerifier tracks the exact 30-second timecode counter and rejects any second use of an OTP within the same window.",
        metric: "0-Replay TOTP",
      },
      {
        title: "Zero-Knowledge SHA-256 Recovery Codes",
        description: "Generates 8 formatted XXXXX-XXXXX break-glass codes, returning plaintext once and storing only SHA-256 digests in SQL.",
    descriptionHinglish: "Generates 8 formatted XXXXX-XXXXX break-glass codes, returning plaintext once and storing only SHA-256 digests in SQL.",
        metric: "SHA-256 Hashed",
      },
      {
        title: "Plug-and-Play Portals & 14 REST APIs",
        description: "Includes ready-made /portal/, /setup/, and /admin-login/ views plus 14 JSON APIs for Email OTP, WebAuthn, TOTP & Recovery.",
    descriptionHinglish: "Includes ready-made /portal/, /setup/, and /admin-login/ views plus 14 JSON APIs for Email OTP, WebAuthn, TOTP & Recovery.",
        metric: "14 Ready APIs",
      },
    ],
    publicApi: [
      {
        name: "WebAuthnRegistrar / WebAuthnAsserter",
        type: "class",
        signature: "WebAuthnAsserter(rp_id: str).verify_assertion_response(...)",
        description: "W3C WebAuthn Level 3 ceremony adapters verifying FIDO2 hardware signatures, RP ID, origin, and monotonic sign_count.",
      },
      {
        name: "TOTPVerifier",
        type: "class",
        signature: "TOTPVerifier(secret: str = None, last_counter: int = None)",
        description: "RFC 6238 TOTP generator, base64 PNG QR code provisioner, and replay-guarded verifier enforcing current_counter > last_counter.",
      },
      {
        name: "EmailOTPAdapter",
        type: "class",
        signature: "EmailOTPAdapter.generate_otp(email, purpose='REGISTRATION', expiry_minutes=10)",
        description: "6-digit CSPRNG email verification dispatcher and verifier with 5-attempt brute-force throttling.",
      },
      {
        name: "RecoveryCodes",
        type: "class",
        signature: "RecoveryCodes.generate(count: int = 8, code_length: int = 10) -> Tuple[List[str], List[str]]",
        description: "Generates single-use XXXXX-XXXXX emergency recovery codes and their SHA-256 hashes.",
      },
      {
        name: "UserWebAuthnKey / UserTOTPDevice / UserRecoveryCode / UserMFAProfile",
        type: "model",
        signature: "osivault.auth.models.*",
        description: "High-concurrency Django models indexed for 2M+ users with multi-tenant isolation (tenant_id).",
      },
    ],
    overviewBullets: [
      "FIDO2 / WebAuthn Level 3: Hardware YubiKey & platform passkeys with strict origin, RP ID, challenge single-use, and monotonic sign_count clone detection.",
      "Monotonic TOTP MFA: Authenticator app setup with offline local PNG QR generation (zero external API leaks) and replay guard (last_counter).",
      "Production-Safe Email OTP: 6-digit OTP verification with 10-minute expiry, 5-attempt limit, and automatic hiding of otp_code from HTTP responses when ENVIRONMENT=production.",
      "Break-Glass Recovery Codes: 8 single-use backup codes stored strictly as SHA-256 hashes.",
      "Custom User Model Support: Works seamlessly with standard Django User AND email-only AbstractBaseUser models (e.g., UUID PK without username column).",
      "Optional Audit Integration: Set OSIVAULT_AUTH_AUDIT_MODEL to log MFA/OTP events directly into your OSIVaultAuditLog table."
    ],
    integrationSteps: [
      {
        stepNumber: 1,
        title: "Step 1 — Installation",
        titleHinglish: "Step 1 — Installation",
        description: "Install OSIVault into your Django virtual environment.",
        descriptionHinglish: "Install OSIVault into your Django virtual environment.",
        filename: "terminal",
        language: "bash",
        code: `pip install "git+https://github.com/OneSmarterInc/OSIVault_Security_System.git"`,
      },
      {
        stepNumber: 2,
        title: "Step 2 — Configure Django settings.py",
        titleHinglish: "Step 2 — Configure Django settings.py",
        description: "Ensure standard Django SessionMiddleware, AuthenticationMiddleware, TEMPLATES (APP_DIRS=True), SMTP EMAIL_BACKEND, and OSIVAULT_TOKEN_PRIVATE_KEY are enabled.",
        descriptionHinglish: "Ensure standard Django SessionMiddleware, AuthenticationMiddleware, TEMPLATES (APP_DIRS=True), SMTP EMAIL_BACKEND, and OSIVAULT_TOKEN_PRIVATE_KEY are enabled.",
        filename: "config/settings.py",
        language: "python",
        code: `INSTALLED_APPS = [
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "osivault.auth",
    # Optional: "osivault.audit",
    "yourapp",
]

MIDDLEWARE = [
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
]

TEMPLATES = [{
    "BACKEND": "django.template.backends.django.DjangoTemplates",
    "APP_DIRS": True,
    "OPTIONS": {"context_processors": [
        "django.template.context_processors.request",
        "django.contrib.auth.context_processors.auth",
    ]},
}]

# Email backend (use SMTP in production so Email OTPs are delivered)
EMAIL_BACKEND = "django.core.mail.backends.smtp.EmailBackend"

# Optional: Audit MFA/OTP events into your concrete OSIVaultAuditLog model
# OSIVAULT_AUTH_AUDIT_MODEL = "yourapp.AppAuditLog"

# JWT signing key for /api/user/register/ and /api/user/login/ tokens
OSIVAULT_TOKEN_PRIVATE_KEY = os.environ.get("OSIVAULT_TOKEN_PRIVATE_KEY")`,
      },
      {
        stepNumber: 3,
        title: "Step 3 — Mount URLs & Run Migrations",
        titleHinglish: "Step 3 — Mount URLs & Run Migrations",
        description: "Mount osivault.auth.urls (all built-in templates and redirects automatically resolve whatever mount prefix you choose) and apply migrations.",
        descriptionHinglish: "Mount osivault.auth.urls (all built-in templates and redirects automatically resolve whatever mount prefix you choose) and apply migrations.",
        filename: "config/urls.py & terminal",
        language: "python",
        code: `# config/urls.py
from django.urls import path, include

urlpatterns = [
    path("osivault/auth/", include("osivault.auth.urls")),
]

# Run in terminal:
# python manage.py migrate`,
      },
      {
        stepNumber: 4,
        title: "Step 4 — Built-in UI Routes & JSON API Endpoints",
        titleHinglish: "Step 4 — Built-in UI Routes & JSON API Endpoints",
        description: "Use the ready-made registration, MFA setup, and admin login portals alongside the 14 built-in REST APIs.",
        descriptionHinglish: "Use the ready-made registration, MFA setup, and admin login portals alongside the 14 built-in REST APIs.",
        filename: "urls_and_apis.md",
        language: "text",
        code: `Built-in UI Pages:
  GET /osivault/auth/portal/       — User Registration, Email OTP Verification & Login Portal
  GET /osivault/auth/setup/        — Authenticated MFA Setup Portal (YubiKeys, Offline TOTP QR, Recovery Codes)
  GET /osivault/auth/admin-login/  — Enterprise Admin Sign-In Page (Password + WebAuthn Hardware Key)

Core JSON APIs:
  POST /api/email-otp/send/ & /api/email-otp/verify/              — Send & verify 6-digit registration/login OTPs
  POST /api/user/register/, /api/user/login/, /api/user/logout/   — User onboarding/login issuing RS256/Ed25519 JWT
  POST /api/totp/setup/ & /api/totp/verify/                       — Offline data:image/png;base64 QR + monotonic verification
  POST /api/recovery-codes/generate/ & /api/recovery-codes/verify/— Generates 8 single-use SHA-256 backup codes
  GET/POST /api/webauthn/register/options|verify/ & assertion/options|verify/ — FIDO2 hardware key registration & assertion`,
      }
    ],
    troubleshooting: [
      { symptom: "otp_code missing from /api/email-otp/send/ JSON", cause: "Expected production behavior when ENVIRONMENT=production.", resolution: "Read OTP from user's email inbox (SMTP) or set OSIVAULT_AUTH_EXPOSE_OTP_IN_RESPONSE=True only in staging." },
      { symptom: "WebAuthn assertion fails on origin mismatch", cause: "Browser origin header does not match HTTP_HOST / HTTPS scheme.", resolution: "Serve over HTTPS in production (or localhost in dev) with matching RP ID." },
      { symptom: "TOTP verify returns 400 for valid-looking 6-digit code", cause: "Monotonic replay guard blocked reusing the same 30-second window code.", resolution: "Wait for the next 30-second TOTP window." }
    ],
    avatarChapters: [
      {
        id: "auth-1",
        title: "Motto & Phishing-Resistant Hardware Security",
        speechEnglish:
          "Welcome to osivault.auth! Its motto is zero-trust, phishing-resistant authentication compliant with NIST SP 800-63B AAL3 using FIDO2 hardware keys and replay-guarded TOTP.",
        keyTakeaway: "NIST SP 800-63B AAL3 Hardware WebAuthn + Monotonic TOTP",
      },
      {
        id: "auth-2",
        title: "Dual YubiKey Slots, Clone Detection & TOTP Replay Guard",
        speechEnglish:
          "Users can enroll two hardware YubiKeys (Primary and Backup). Every assertion validates the cryptographic signature and enforces monotonic sign_count increments to detect cloned hardware. TOTPVerifier tracks last_counter so no 6-digit code can be replayed within its 30-second window.",
        highlightCode: `if min_counter is not None and current_counter <= min_counter: return False`,
        keyTakeaway: "Monotonic counters defeat both hardware cloning and TOTP replay",
      },
      {
        id: "auth-3",
        title: "Plug-and-Play Portals & 14 Built-in APIs",
        speechEnglish:
          "Simply mount osivault.auth.urls in Django to unlock ready-made Registration, MFA Setup Studio, and 14 REST APIs for Email OTP, WebAuthn, TOTP QR provisioning, and SHA-256 Recovery Codes.",
        highlightCode: `path("osivault/auth/", include("osivault.auth.urls"))`,
        keyTakeaway: "Ready-made portals + 14 REST APIs in 1 line of URL routing",
      },
    ],
  },
  {
    id: "04",
    slug: "sftp",
    namespace: "osivault.sftp",
    name: "At-Rest Encrypted SFTP Vault & Hardware-Gated Zero-Wipe Viewer",
    shortTitle: "Encrypted SFTP & Zero-Wipe",
    tagline: "Strict SSH host-key pinned transport, AES-256-GCM at-rest OSIV file encryption, 3-Superuser Dual-YubiKey gate & RAM zero-wipe viewer.",
    taglineHinglish: "Strict SSH host-key pinned transport, AES-256-GCM at-rest OSIV file encryption, 3-Superuser Dual-YubiKey gate & RAM zero-wipe viewer.",
    badge: "HIPAA § 164.312(e)(1)",
    complianceStandard: "HIPAA Transmission & Storage Vault",
    complianceCode: "SSH Pinning + OSIV AES-256-GCM + 0x00 Wipe",
    accentColor: "#f59e0b",
    gradientFrom: "from-amber-500",
    gradientTo: "to-orange-600",
    testCount: 204,
    testFile: "tests/test_sftp*.py",
    envelopeSpec: "Binary Header: b'OSIV' (4B Magic) || Nonce (12B) || AES-256-GCM Ciphertext (AAD: b'osivault.sftp.v1')",
    motto: "Files must remain encrypted even after landing on server disks, and viewing them must require physical hardware touch with zero forensic trace left behind.",
    mottoHinglish: "Files must remain encrypted even after landing on server disks, and viewing them must require physical hardware touch with zero forensic trace left behind.",
    problemSolved: "Standard SFTP libraries (Paramiko/pysftp) only encrypt data while moving across the network tunnel. Once healthcare EDI 835/837 files or financial batches land on the server disk, they sit in cleartext where root admins, backups, or malware can steal them. Furthermore, opening sensitive files in text editors leaves plaintext copies in OS temp folders for forensic carving.",
    problemSolvedHinglish: "Standard SFTP libraries (Paramiko/pysftp) only encrypt data while moving across the network tunnel. Once healthcare EDI 835/837 files or financial batches land on the server disk, they sit in cleartext where root admins, backups, or malware can steal them. Furthermore, opening sensitive files in text editors leaves plaintext copies in OS temp folders for forensic carving.",
    architecturalSolution: "osivault.sftp builds an Armored File Vault: (1) SecureSFTPClient enforces StrictHostKeyPolicy (pinning the remote SSH server's exact SHA256:... fingerprint against MitM attacks); (2) encrypt_file_payload() encrypts files with AES-256-GCM prepended with a 4-byte b'OSIV' magic header and 12-byte nonce so files sit on disk strictly as ciphertext; (3) Enforces a strict governance cap of maximum 3 SFTP Superusers per project (create_sftp_superuser CLI wizard), each enrolled with 2 mandatory YubiKeys (Primary & Backup); (4) sftp_view_file CLI & verify_yubikey_and_decrypt_file verify physical YubiKey golden sensor touch, open selected files as multi-tabs in Notepad/TextEdit, and upon editor close immediately overwrite temporary buffers with 0x00 null bytes and log the purge to osivault.audit!",
    architecturalSolutionHinglish: "osivault.sftp builds an Armored File Vault: (1) SecureSFTPClient enforces StrictHostKeyPolicy (pinning the remote SSH server's exact SHA256:... fingerprint against MitM attacks); (2) encrypt_file_payload() encrypts files with AES-256-GCM prepended with a 4-byte b'OSIV' magic header and 12-byte nonce so files sit on disk strictly as ciphertext; (3) Enforces a strict governance cap of maximum 3 SFTP Superusers per project (create_sftp_superuser CLI wizard), each enrolled with 2 mandatory YubiKeys (Primary & Backup); (4) sftp_view_file CLI & verify_yubikey_and_decrypt_file verify physical YubiKey golden sensor touch, open selected files as multi-tabs in Notepad/TextEdit, and upon editor close immediately overwrite temporary buffers with 0x00 null bytes and log the purge to osivault.audit!",
    architectureFlow: [
      "SecureSFTPClient Validates SSH Server Fingerprint via StrictHostKeyPolicy (SHA256:...)",
      "Payload Encrypted with AES-256-GCM -> Stored on Disk with 4-Byte 'OSIV' Magic Header",
      "Superuser Enrolls via 'python manage.py create_sftp_superuser' (Max 3/Project, 2 YubiKeys)",
      "Superuser Runs 'python manage.py sftp_view_file' -> Authenticates Password + Physical YubiKey Touch",
      "Decrypted in RAM & Opened in Multi-Tab Notepad / TextEdit Session",
      "On Editor Close: Overwritten with 0x00 Null Bytes, Unlinked & Logged to osivault.audit",
    ],
    keyFeatures: [
      {
        title: "OSIV At-Rest Ciphertext Storage",
        description: "Files on disk start with the 4-byte 'OSIV' magic header followed by a 12-byte GCM nonce and authenticated ciphertext.",
    descriptionHinglish: "Files on disk start with the 4-byte 'OSIV' magic header followed by a 12-byte GCM nonce and authenticated ciphertext.",
        metric: "OSIV Binary Header",
      },
      {
        title: "Strict SSH Host-Key Pinning",
        description: "StrictHostKeyPolicy computes SHA-256 fingerprints of server public keys and aborts instantly on MitM mismatch.",
    descriptionHinglish: "StrictHostKeyPolicy computes SHA-256 fingerprints of server public keys and aborts instantly on MitM mismatch.",
        metric: "SHA-256 Pinned",
      },
      {
        title: "Max 3 Superusers + Dual YubiKey Policy",
        description: "SFTPSuperUser model & CLI wizard enforce a hard cap of 3 superusers per project, each bound to Primary & Backup YubiKeys.",
    descriptionHinglish: "SFTPSuperUser model & CLI wizard enforce a hard cap of 3 superusers per project, each bound to Primary & Backup YubiKeys.",
        metric: "Max 3 Superusers",
      },
      {
        title: "Multi-Tab Viewer & 0x00 Zero-Wipe",
        description: "Opens multiple decrypted files in editor tabs and overwrites buffers with b'\\x00' * len(payload) the instant the window closes.",
    descriptionHinglish: "Opens multiple decrypted files in editor tabs and overwrites buffers with b'\\x00' * len(payload) the instant the window closes.",
        metric: "0x00 RAM Purge",
      },
    ],
    publicApi: [
      {
        name: "SecureSFTPClient",
        type: "class",
        signature: "SecureSFTPClient(hostname, port=22, username='root', private_key_path=None, expected_fingerprint=None, encryption_key=None, auto_audit=True)",
        description: "Context-managed SFTP client with strict host-key pinning, at-rest AES-256-GCM encryption, SHA-256 checksums, and auto audit logging.",
      },
      {
        name: "encrypt_file_payload / decrypt_file_payload",
        type: "function",
        signature: "encrypt_file_payload(payload: bytes, key: bytes = None, context_aad: bytes = None) -> Tuple[bytes, bytes, str]",
        description: "Encrypts and decrypts binary file payloads with the 4-byte b'OSIV' header, 12-byte nonce, and b'osivault.sftp.v1' AAD.",
      },
      {
        name: "verify_yubikey_and_decrypt_file",
        type: "function",
        signature: "verify_yubikey_and_decrypt_file(encrypted_file_path_or_bytes, decryption_key, credential_id, ...)",
        description: "Verifies physical YubiKey FIDO2 assertion via osivault.auth before decrypting file payload in volatile memory.",
      },
      {
        name: "launch_secure_multi_notepad_viewer",
        type: "function",
        signature: "launch_secure_multi_notepad_viewer(file_items: List[Tuple[str, bytes]], wait_for_close: bool = True) -> bool",
        description: "Launches OS editor (Notepad/TextEdit) with multiple files in tabs and overwrites buffers with 0x00 bytes in a finally block on exit.",
      },
      {
        name: "create_sftp_superuser / sftp_view_file",
        type: "cli",
        signature: "python manage.py create_sftp_superuser | python manage.py sftp_view_file <path>",
        description: "Interactive cyber-terminal wizards for 3-Superuser Dual-YubiKey enrollment and hardware-gated directory/file decryption.",
      },
    ],
    overviewBullets: [
      "At-Rest Payload Encryption: Every file stored on disk is encrypted with AES-256-GCM (OSIV header + 12-byte random nonce + ciphertext).",
      "Strict Host Key Pinning: StrictHostKeyPolicy verifies SSH server SHA256:... fingerprints to prevent MitM attacks.",
      "Auto-Encrypt Watcher (sftp_watch): Background or single-sweep daemon automatically encrypts incoming files after write-stability checks.",
      "Hardware-Gated Inspection (sftp_session & sftp_view_file): Superusers (max 3 per project) authenticate with password + physical YubiKey touch; temporary buffers are zero-wiped (\x00) and fsynced before unlink.",
      "In-Memory EDI X12 Search & Universal Roster Analysis: Search encrypted EDI 834/835/837 vaults in RAM without leaving plaintext on disk."
    ],
    integrationSteps: [
      {
        stepNumber: 1,
        title: "Step 1 — Installation",
        titleHinglish: "Step 1 — Installation",
        description: "Install OSIVault directly from GitHub.",
        descriptionHinglish: "Install OSIVault directly from GitHub.",
        filename: "terminal",
        language: "bash",
        code: `pip install "git+https://github.com/OneSmarterInc/OSIVault_Security_System.git"`,
      },
      {
        stepNumber: 2,
        title: "Step 2 — Configure Django settings.py & Environment",
        titleHinglish: "Step 2 — Configure Django settings.py & Environment",
        description: "Generate a 32-byte OSIVAULT_SFTP_KEY, register osivault.sftp, and configure OSIVAULT_SFTP_DIRECTORY and OSIVAULT_WATCHER_DB_PATH.",
        descriptionHinglish: "Generate a 32-byte OSIVAULT_SFTP_KEY, register osivault.sftp, and configure OSIVAULT_SFTP_DIRECTORY and OSIVAULT_WATCHER_DB_PATH.",
        filename: "config/settings.py",
        language: "python",
        code: `# Key generation:
# python -c "import os; print('OSIVAULT_SFTP_KEY=hex:' + os.urandom(32).hex())"

import os

INSTALLED_APPS = [
    "django.contrib.contenttypes",
    "osivault.sftp",
    "yourapp",
]

OSIVAULT_SFTP_DIRECTORY = "/var/vault/sftp_storage"
OSIVAULT_SFTP_KEY = os.environ.get("OSIVAULT_SFTP_KEY")

# Optional: Custom writable path for watcher SQLite registry (recommended in Docker/Linux)
OSIVAULT_WATCHER_DB_PATH = "/var/vault/osivault_watcher.db"`,
      },
      {
        stepNumber: 3,
        title: "Step 3 — Run Migrations & Register SFTP Superuser",
        titleHinglish: "Step 3 — Run Migrations & Register SFTP Superuser",
        description: "Apply database migrations and enroll an authorized SFTP Superuser interactively or non-interactively in CI/automation.",
        descriptionHinglish: "Apply database migrations and enroll an authorized SFTP Superuser interactively or non-interactively in CI/automation.",
        filename: "terminal",
        language: "bash",
        code: `python manage.py migrate

# Interactive superuser creation:
python manage.py create_sftp_superuser

# Or non-interactive CI/automation:
python manage.py create_sftp_superuser --username vault_admin --email admin@corp.com --mobile +15550001 --password "StrongPassword!9" --noinput`,
      },
      {
        stepNumber: 4,
        title: "Step 4 — Auto-Encrypt Watcher CLI",
        titleHinglish: "Step 4 — Auto-Encrypt Watcher CLI",
        description: "Register target directories so incoming files are automatically encrypted after write-stability verification.",
        descriptionHinglish: "Register target directories so incoming files are automatically encrypted after write-stability verification.",
        filename: "terminal",
        language: "bash",
        code: `# Register directory for automatic encryption
python manage.py sftp_watch register --path /var/vault/sftp_storage --recursive

# Run single sweep or continuous daemon
python manage.py sftp_watch run --once
python manage.py sftp_watch status`,
      },
      {
        stepNumber: 5,
        title: "Step 5 — Secure SFTP Client Transfer in Python",
        titleHinglish: "Step 5 — Secure SFTP Client Transfer in Python",
        description: "Transfer files using SecureSFTPClient with pinned SSH host-key fingerprint and decrypt_at_rest=False so files stay encrypted on disk.",
        descriptionHinglish: "Transfer files using SecureSFTPClient with pinned SSH host-key fingerprint and decrypt_at_rest=False so files stay encrypted on disk.",
        filename: "pipelines/edi_sync.py",
        language: "python",
        code: `from osivault.sftp import SecureSFTPClient

with SecureSFTPClient(
    hostname="sftp.partner.com",
    username="gateway_user",
    private_key_path="/etc/ssl/id_ed25519",
    expected_fingerprint="SHA256:your_server_fingerprint_here",
    require_connected=True,
) as client:
    client.download_file(
        remote_path="/outbound/claims_837.edi",
        local_path="/var/vault/sftp_storage/claims_837.edi",
        decrypt_at_rest=False,  # Keeps encrypted ciphertext on disk
    )`,
      },
      {
        stepNumber: 6,
        title: "Step 6 — Hardware-Gated Session Viewing & EDI Search",
        titleHinglish: "Step 6 — Hardware-Gated Session Viewing & EDI Search",
        description: "Activate a hardware-gated session to inspect encrypted files or search EDI 834/835/837 payloads safely in RAM.",
        descriptionHinglish: "Activate a hardware-gated session to inspect encrypted files or search EDI 834/835/837 payloads safely in RAM.",
        filename: "terminal",
        language: "bash",
        code: `python manage.py sftp_session activate --duration 60
python manage.py sftp_session view /var/vault/sftp_storage/claims_837.edi
python manage.py sftp_session search --field member_id --query MEM123456
python manage.py sftp_session status
python manage.py sftp_session deactivate`,
      }
    ],
    troubleshooting: [
      { symptom: "HostKeyVerificationError on connect", cause: "Server SSH key fingerprint changed or does not match expected_fingerprint.", resolution: "Verify server SSH fingerprint out-of-band and update expected_fingerprint." },
      { symptom: "SFTPCryptoError: File decryption failed", cause: "Wrong OSIVAULT_SFTP_KEY or file tampered on disk.", resolution: "Ensure matching 32-byte OSIVAULT_SFTP_KEY=hex:<64_hex> is loaded." },
      { symptom: "Read-only watcher DB error in Docker", cause: "site-packages is read-only on container user.", resolution: "Set OSIVAULT_WATCHER_DB_PATH to a writable volume path." }
    ],
    avatarChapters: [
      {
        id: "sftp-1",
        title: "Motto & Armored File Vault (Why osivault.sftp?)",
        speechEnglish:
          "osivault.sftp transforms standard file transfers into an Armored File Vault. Files are protected in transit via SHA-256 host-key pinning and stored on disk as AES-256-GCM ciphertext with an OSIV binary header.",
        keyTakeaway: "SSH Host-Key Pinning + At-Rest OSIV Ciphertext Storage",
      },
      {
        id: "sftp-2",
        title: "Max 3 Superusers, Dual YubiKeys & Zero-Wipe Notepad Viewer",
        speechEnglish:
          "Governance is enforced at the model level: a maximum of 3 SFTP Superusers per project, each requiring Primary and Backup YubiKeys. When viewing files via sftp_view_file, buffers are decrypted in RAM, opened in multi-tab Notepad or TextEdit, and overwritten with 0x00 null bytes immediately upon closing.",
        highlightCode: `f.write(b"\\x00" * len(payload))`,
        keyTakeaway: "3-Superuser cap + Dual YubiKey touch + 0x00 forensic zero-wipe",
      },
      {
        id: "sftp-3",
        title: "Step-by-Step Pipeline & CLI Integration",
        speechEnglish:
          "Add osivault.sftp to INSTALLED_APPS, use SecureSFTPClient in your data pipelines, and run create_sftp_superuser and sftp_view_file from your terminal.",
        highlightCode: `python manage.py sftp_view_file /var/vault/sftp_storage/`,
        keyTakeaway: "Automated audit trail integration with osivault.audit on every view",
      },
    ],
  },
  {
    id: "05",
    slug: "tokens",
    namespace: "osivault.tokens",
    name: "Asymmetric JWT Engine & RFC 7517 / RFC 8037 JWKS",
    shortTitle: "Asymmetric JWT & JWKS",
    tagline: "Crypto-agile RS256 & Ed25519 token issuance wrapped behind osivault.sign with RFC 7517/8037 JWKS discovery & zero-downtime key rotation.",
    taglineHinglish: "Crypto-agile RS256 & Ed25519 token issuance wrapped behind osivault.sign with RFC 7517/8037 JWKS discovery & zero-downtime key rotation.",
    badge: "SOC2 Type II & RFC 7517/8037",
    complianceStandard: "SOC2 Cryptographic Delegation",
    complianceCode: "RS256 / Ed25519 + JWKS",
    accentColor: "#3b82f6",
    gradientFrom: "from-blue-500",
    gradientTo: "to-indigo-600",
    testCount: 66,
    testFile: "tests/test_tokens.py",
    envelopeSpec: "JWT (header.payload.sig) backed by OSV1-SIG$<alg>$<kid>$SHA256 + RFC 7517/8037 JWKS JSON",
    motto: "Sign tokens in one place with an isolated private key; let every microservice verify tokens autonomously using published RFC 7517/8037 JWKS public keys.",
    mottoHinglish: "Sign tokens in one place with an isolated private key; let every microservice verify tokens autonomously using published RFC 7517/8037 JWKS public keys.",
    problemSolved: "Most web apps use symmetric HS256 JWTs where every microservice shares the exact same secret key. If even one minor service is breached, the attacker can forge admin JWTs for the entire company. Furthermore, rotating a static secret logs out all active users simultaneously, and poorly implemented JWT parsers fall victim to 'alg: none' or RSA/HMAC key-confusion attacks.",
    problemSolvedHinglish: "Most web apps use symmetric HS256 JWTs where every microservice shares the exact same secret key. If even one minor service is breached, the attacker can forge admin JWTs for the entire company. Furthermore, rotating a static secret logs out all active users simultaneously, and poorly implemented JWT parsers fall victim to 'alg: none' or RSA/HMAC key-confusion attacks.",
    architecturalSolution: "osivault.tokens implements an Asymmetric Identity Token Engine built directly on top of osivault.sign: (1) Tokens are signed exclusively with asymmetric private keys (RS256 2048-bit RSA or Ed25519); (2) jwks_document() exports standard RFC 7517 (RSA n, e) and RFC 8037 (Ed25519 OKP x) JSON Web Key Sets containing kid identifiers so external services (Node, Go, React, Django) can verify tokens without holding private keys; (3) rotate() generates fresh keypairs and unique key IDs (key-<hex>) for zero-downtime rotation; (4) Strictly enforces ALLOWED_SIGNATURE_ALGORITHMS before parsing signatures, defeating 'none' and algorithm confusion exploits (verified across 62 automated test cases!).",
    architecturalSolutionHinglish: "osivault.tokens implements an Asymmetric Identity Token Engine built directly on top of osivault.sign: (1) Tokens are signed exclusively with asymmetric private keys (RS256 2048-bit RSA or Ed25519); (2) jwks_document() exports standard RFC 7517 (RSA n, e) and RFC 8037 (Ed25519 OKP x) JSON Web Key Sets containing kid identifiers so external services (Node, Go, React, Django) can verify tokens without holding private keys; (3) rotate() generates fresh keypairs and unique key IDs (key-<hex>) for zero-downtime rotation; (4) Strictly enforces ALLOWED_SIGNATURE_ALGORITHMS before parsing signatures, defeating 'none' and algorithm confusion exploits (verified across 62 automated test cases!).",
    architectureFlow: [
      "rotate() Generates Asymmetric Keypair (RSA-2048 RS256 or Ed25519) + Unique kid",
      "issue() Packages Claims (sub, role, tenant_id, iat, exp, jti) & Signs via osivault.sign",
      "jwks_document() Publishes Public Keys in RFC 7517 (RSA) & RFC 8037 (OKP) Format",
      "verify() Checks alg Against Allowlist First (Blocks 'none' & HS256 Confusion)",
      "Resolves Matching Public Key by kid from JWKS or Public Key Object",
      "Verifies Cryptographic Signature via osivault.sign & Validates exp / nbf / iss Claims",
    ],
    keyFeatures: [
      {
        title: "Asymmetric RS256 & Ed25519 Signing",
        description: "Private signing keys never leave the issuer; consuming services only need the public key or JWKS dictionary.",
    descriptionHinglish: "Private signing keys never leave the issuer; consuming services only need the public key or JWKS dictionary.",
        metric: "RS256 & Ed25519",
      },
      {
        title: "RFC 7517 & RFC 8037 JWKS Generator",
        description: "jwks_document() outputs standard RSA (n, e) and Ed25519 OKP (crv, x) key sets ready for /.well-known/jwks.json.",
    descriptionHinglish: "jwks_document() outputs standard RSA (n, e) and Ed25519 OKP (crv, x) key sets ready for /.well-known/jwks.json.",
        metric: "RFC 7517 / 8037",
      },
      {
        title: "Zero-Downtime Key Rotation",
        description: "rotate() creates a new keypair and kid while allowing multi-key JWKS sets to verify existing in-flight sessions.",
    descriptionHinglish: "rotate() creates a new keypair and kid while allowing multi-key JWKS sets to verify existing in-flight sessions.",
        metric: "Zero Downtime",
      },
      {
        title: "62-Test Attack-Hardened Verifier",
        description: "Backed by osivault.sign allowlist-first enforcement, blocking alg:none, key confusion, expired/future tokens, and issuer spoofing.",
    descriptionHinglish: "Backed by osivault.sign allowlist-first enforcement, blocking alg:none, key confusion, expired/future tokens, and issuer spoofing.",
        metric: "62 Test Cases",
      },
    ],
    publicApi: [
      {
        name: "issue",
        type: "function",
        signature: "issue(claims: dict, private_key=None, key_id='default', ttl_seconds=3600, alg='RS256') -> str",
        description: "Issues a signed JWT with automatic iat, exp, and uuid4 jti claims wrapped behind osivault.sign.",
      },
      {
        name: "verify",
        type: "function",
        signature: "verify(token: str, public_key_or_jwks=None, expected_issuer: str | None = None) -> dict",
        description: "Verifies algorithm allowlist, resolves public key by kid from JWKS or key object, verifies signature, and validates exp/nbf/iss.",
      },
      {
        name: "jwks_document",
        type: "function",
        signature: "jwks_document(keys: list[tuple[Any, str, str]]) -> dict[str, list[dict[str, str]]]",
        description: "Generates RFC 7517 (RSA) and RFC 8037 (Ed25519 OKP) compliant JSON Web Key Set dictionary.",
      },
      {
        name: "rotate",
        type: "function",
        signature: "rotate() -> tuple[RSAPrivateKey, RSAPublicKey, str]",
        description: "Generates a fresh 2048-bit RSA keypair and unique key-<hex> identifier.",
      },
      {
        name: "TokenError",
        type: "exception",
        signature: "class TokenError(Exception)",
        description: "Raised on disallowed algorithm, unknown kid, invalid signature, expired token (exp), premature token (nbf), or issuer mismatch.",
      },
    ],
    overviewBullets: [
      "Asymmetric-Only Signing: Supports RS256 (RSA-2048) and Ed25519; rejects alg=none and HS256 key-confusion attacks.",
      "Auto-Algorithm Inference: Omitting alg= automatically infers Ed25519 for Ed25519 private keys or defaults to RS256.",
      "RFC 7517 / RFC 8037 JWKS: jwks_document() publishes public keys for external microservices (React, Node, Go).",
      "Zero-Downtime Key Rotation: rotate('RS256') or rotate('Ed25519') generates fresh keypairs with unique key IDs (kid).",
      "Production Fail-Closed: When ENVIRONMENT=production, issue() requires OSIVAULT_TOKEN_PRIVATE_KEY or an explicit private_key."
    ],
    integrationSteps: [
      {
        stepNumber: 1,
        title: "Step 1 — Installation & Key Configuration",
        titleHinglish: "Step 1 — Installation & Key Configuration",
        description: "Install OSIVault and configure a persistent Ed25519 or RSA private key PEM in .env / settings.py.",
        descriptionHinglish: "Install OSIVault and configure a persistent Ed25519 or RSA private key PEM in .env / settings.py.",
        filename: "terminal & .env",
        language: "bash",
        code: `pip install "git+https://github.com/OneSmarterInc/OSIVault_Security_System.git"

# Generate a persistent Ed25519 or RSA private key PEM and configure in .env / settings.py:
ENVIRONMENT=production
OSIVAULT_TOKEN_KEY_ID=prod-ed25519-v1
OSIVAULT_TOKEN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----
...
-----END PRIVATE KEY-----"`,
      },
      {
        stepNumber: 2,
        title: "Step 2 — Issue & Verify JWTs",
        titleHinglish: "Step 2 — Issue & Verify JWTs",
        description: "Issue signed JWT claims using OSIVAULT_TOKEN_PRIVATE_KEY (or explicit private_key=) and verify issuer & signature fail-closed.",
        descriptionHinglish: "Issue signed JWT claims using OSIVAULT_TOKEN_PRIVATE_KEY (or explicit private_key=) and verify issuer & signature fail-closed.",
        filename: "auth_service/tokens.py",
        language: "python",
        code: `from osivault.tokens import issue, verify, TokenError

# Uses OSIVAULT_TOKEN_PRIVATE_KEY (or pass private_key= explicitly)
token = issue(
    claims={"sub": "user_101", "role": "physician", "iss": "https://auth.company.com"},
    ttl_seconds=3600,
)

try:
    claims = verify(token, expected_issuer="https://auth.company.com")
except TokenError as exc:
    raise PermissionError(f"Invalid token: {exc}")`,
      },
      {
        stepNumber: 3,
        title: "Step 3 — Expose /.well-known/jwks.json & Rotate Keys",
        titleHinglish: "Step 3 — Expose /.well-known/jwks.json & Rotate Keys",
        description: "Rotate keys cleanly with rotate('Ed25519') and publish public keys via jwks_document() for automatic 'kid' matching.",
        descriptionHinglish: "Rotate keys cleanly with rotate('Ed25519') and publish public keys via jwks_document() for automatic 'kid' matching.",
        filename: "auth_service/views.py",
        language: "python",
        code: `from django.http import JsonResponse
from osivault.tokens import jwks_document, rotate, verify

priv_new, pub_new, kid_new = rotate("Ed25519")
jwks = jwks_document([(pub_new, kid_new, "Ed25519")])

def jwks_view(request):
    return JsonResponse(jwks)

# Verifying with JWKS dictionary automatically matches the token's 'kid'
decoded = verify(token, public_key_or_jwks=jwks)`,
      }
    ],
    troubleshooting: [
      { symptom: "TokenError: Production fails closed: set OSIVAULT_TOKEN_PRIVATE_KEY", cause: "ENVIRONMENT=production without persistent signing key.", resolution: "Set OSIVAULT_TOKEN_PRIVATE_KEY (PEM string or file path) in env or settings.py." },
      { symptom: "TokenError: Token algorithm 'HS256' is disallowed", cause: "Symmetric or 'none' algorithm rejected by allowlist.", resolution: "Only RS256 and Ed25519 are allowed." },
      { symptom: "TokenError: Issuer mismatch", cause: "expected_issuer passed to verify() did not match token 'iss' claim.", resolution: "Include matching 'iss' claim when calling issue()." }
    ],
    avatarChapters: [
      {
        id: "tokens-1",
        title: "Motto & Why Asymmetric JWTs? (osivault.tokens)",
        speechEnglish:
          "osivault.tokens replaces vulnerable shared-secret HS256 tokens with asymmetric RS256 and Ed25519 JWTs. Only the issuer holds the private key, while microservices verify tokens using published JWKS public keys.",
        keyTakeaway: "Asymmetric RS256/Ed25519 JWTs + RFC 7517/8037 JWKS",
      },
      {
        id: "tokens-2",
        title: "JWKS Discovery & Zero-Downtime Rotation",
        speechEnglish:
          "jwks_document() exports standard RSA and Ed25519 OKP key sets with kid identifiers. Calling rotate() enables seamless key rotation without invalidating active user sessions.",
        highlightCode: `jwks = jwks_document([(public_key, key_id, "RS256")])`,
        keyTakeaway: "Zero-downtime rotation via kid lookup in JWKS",
      },
      {
        id: "tokens-3",
        title: "Allowlist-First Protection (62 Test Cases)",
        speechEnglish:
          "Because osivault.tokens wraps osivault.sign, every verify() call enforces allowlist-first algorithm checks, defeating algorithm confusion and 'none' attacks across 62 automated test cases.",
        highlightCode: `decoded = verify(token, public_key_or_jwks=jwks)`,
        keyTakeaway: "62 automated tests verifying expiry, nbf, iss, and attack vectors",
      },
    ],
  },
  {
    id: "06",
    slug: "sign",
    namespace: "osivault.sign",
    name: "Self-Describing Digital Signature Envelopes",
    shortTitle: "Signature Envelopes",
    tagline: "Non-repudiation OSV1-SIG$<alg>$<kid>$<hash_alg>$<payload>$<sig> envelopes with strict allowlist-first verification.",
    taglineHinglish: "Non-repudiation OSV1-SIG$<alg>$<kid>$<hash_alg>$<payload>$<sig> envelopes with strict allowlist-first verification.",
    badge: "ESIGN Act / eIDAS",
    complianceStandard: "Cryptographic Non-Repudiation",
    complianceCode: "OSV1-SIG (RS256 & Ed25519)",
    accentColor: "#ec4899",
    gradientFrom: "from-pink-500",
    gradientTo: "to-rose-600",
    testCount: 58,
    testFile: "tests/test_sign.py",
    envelopeSpec: "OSV1-SIG$<alg>$<key_id>$<hash_alg>$<base64url_payload>$<base64url_signature>",
    motto: "Bind the algorithm, key identifier, hash function, payload, and signature into one tamper-proof string—and reject unallowed algorithms before touching a key.",
    mottoHinglish: "Bind the algorithm, key identifier, hash function, payload, and signature into one tamper-proof string—and reject unallowed algorithms before touching a key.",
    problemSolved: "In regulated healthcare and financial workflows (e.g., a doctor signing a surgical authorization or an adjudicator approving a payout), storing detached signatures separately from payloads leads to broken verification pipelines and metadata swapping. Worse, verifiers that parse keys before checking the algorithm header are vulnerable to algorithm confusion attacks.",
    problemSolvedHinglish: "In regulated healthcare and financial workflows (e.g., a doctor signing a surgical authorization or an adjudicator approving a payout), storing detached signatures separately from payloads leads to broken verification pipelines and metadata swapping. Worse, verifiers that parse keys before checking the algorithm header are vulnerable to algorithm confusion attacks.",
    architecturalSolution: "osivault.sign wraps any bytes or string into a 6-part Self-Describing Signature Envelope: OSV1-SIG$<alg>$<key_id>$<hash_alg>$<base64url_payload>$<base64url_signature>. It strictly enforces Crypto-Agility Rule #2: ALLOWED_SIGNATURE_ALGORITHMS = {'RS256', 'Ed25519'} is checked FIRST before calling key_resolver(key_id) or executing any OpenSSL verification. Upon valid verification, verify() returns a structured Envelope dataclass containing sig_alg, fmt_ver, hash_alg, key_id, payload (bytes), and signature (bytes).",
    architecturalSolutionHinglish: "osivault.sign wraps any bytes or string into a 6-part Self-Describing Signature Envelope: OSV1-SIG$<alg>$<key_id>$<hash_alg>$<base64url_payload>$<base64url_signature>. It strictly enforces Crypto-Agility Rule #2: ALLOWED_SIGNATURE_ALGORITHMS = {'RS256', 'Ed25519'} is checked FIRST before calling key_resolver(key_id) or executing any OpenSSL verification. Upon valid verification, verify() returns a structured Envelope dataclass containing sig_alg, fmt_ver, hash_alg, key_id, payload (bytes), and signature (bytes).",
    architectureFlow: [
      "Input Arbitrary Bytes or String (e.g. Surgical Authorization / Claim Payout)",
      "Allowlist Gate Checks alg in {'RS256', 'Ed25519'} Before Signing",
      "Signs Payload via RSA-PKCS1v15-SHA256 or Ed25519 Private Key",
      "Packs 6-Part Envelope: OSV1-SIG$<alg>$<kid>$SHA256$<b64_payload>$<b64_sig>",
      "verify() Splits 6 Parts & Enforces Allowlist Gate BEFORE Resolving Key",
      "Calls key_resolver(kid) or Uses public_key -> Returns Verified Envelope Dataclass",
    ],
    keyFeatures: [
      {
        title: "Self-Describing 6-Part OSV1-SIG Format",
        description: "Prefix, algorithm, key_id, hash_alg, base64url payload, and base64url signature travel together as one atomic string.",
    descriptionHinglish: "Prefix, algorithm, key_id, hash_alg, base64url payload, and base64url signature travel together as one atomic string.",
        metric: "6-Part Envelope",
      },
      {
        title: "Strict Allowlist-First Gate",
        description: "Rejects any algorithm outside {'RS256', 'Ed25519'} before invoking key_resolver or touching OpenSSL.",
    descriptionHinglish: "Rejects any algorithm outside {'RS256', 'Ed25519'} before invoking key_resolver or touching OpenSSL.",
        metric: "58 Test Cases",
      },
      {
        title: "Dynamic Key Resolver Callback",
        description: "Pass key_resolver=lambda kid: key_store[kid] to dynamically look up public keys by key_id at verification time.",
    descriptionHinglish: "Pass key_resolver=lambda kid: key_store[kid] to dynamically look up public keys by key_id at verification time.",
        metric: "Dynamic kid Lookup",
      },
      {
        title: "Ed25519 & RSA-2048 Support",
        description: "Supports both high-speed modern elliptic-curve Ed25519 signatures and enterprise FIPS/legacy RS256 keys.",
    descriptionHinglish: "Supports both high-speed modern elliptic-curve Ed25519 signatures and enterprise FIPS/legacy RS256 keys.",
        metric: "Ed25519 + RS256",
      },
    ],
    publicApi: [
      {
        name: "sign",
        type: "function",
        signature: "sign(payload: bytes | str, key=None, alg='RS256', key_id='default', hash_alg='SHA256') -> str",
        description: "Signs arbitrary bytes or UTF-8 string with RS256 or Ed25519 and returns a 6-part OSV1-SIG$ envelope string.",
      },
      {
        name: "verify",
        type: "function",
        signature: "verify(envelope_str: str, key_resolver=None, public_key=None) -> Envelope",
        description: "Checks header format and algorithm allowlist first, resolves public key via public_key or key_resolver(kid), verifies signature, and returns Envelope.",
      },
      {
        name: "Envelope",
        type: "class",
        signature: "@dataclass class Envelope(sig_alg: str, fmt_ver: int, hash_alg: str, key_id: str | None, payload: bytes, signature: bytes)",
        description: "Structured verified envelope object returned by verify().",
      },
      {
        name: "SignatureVerificationError",
        type: "exception",
        signature: "class SignatureVerificationError(Exception)",
        description: "Raised when envelope header is malformed, algorithm is not in allowlist, key is missing, or signature/payload is tampered.",
      },
    ],
    overviewBullets: [
      "Self-Describing Format: OSV1-SIG$<alg>$<key_id>$<hash_alg>$<base64url_payload>$<base64url_signature>",
      "Allowlist-First Security: Only RS256 (RSA-2048 PKCS1v15 SHA-256) and Ed25519 are permitted; disallowed algorithms are rejected before key resolution.",
      "Dynamic Key Resolution: Supports direct public_key= or a key_resolver(key_id) callback for multi-key rotation."
    ],
    integrationSteps: [
      {
        stepNumber: 1,
        title: "Step 1 — Installation",
        titleHinglish: "Step 1 — Installation",
        description: "Install OSIVault directly from GitHub.",
        descriptionHinglish: "Install OSIVault directly from GitHub.",
        filename: "terminal",
        language: "bash",
        code: `pip install "git+https://github.com/OneSmarterInc/OSIVault_Security_System.git"`,
      },
      {
        stepNumber: 2,
        title: "Step 2 — Sign & Verify Payloads",
        titleHinglish: "Step 2 — Sign & Verify Payloads",
        description: "Generate an Ed25519 keypair, emit a self-describing OSV1-SIG envelope, and verify payload authenticity cleanly.",
        descriptionHinglish: "Generate an Ed25519 keypair, emit a self-describing OSV1-SIG envelope, and verify payload authenticity cleanly.",
        filename: "approvals/service.py",
        language: "python",
        code: `from cryptography.hazmat.primitives.asymmetric import ed25519
from osivault.sign import sign, verify, SignatureVerificationError

private_key = ed25519.Ed25519PrivateKey.generate()
public_key = private_key.public_key()

envelope_str = sign(
    payload=b"Prescription #RX-9001 authorized",
    key=private_key,
    alg="Ed25519",
    key_id="rx-signer-v1",
)

try:
    verified = verify(envelope_str, public_key=public_key)
    print(verified.sig_alg, verified.key_id, verified.payload)
except SignatureVerificationError as exc:
    raise ValueError(f"Invalid or tampered envelope: {exc}")`,
      },
      {
        stepNumber: 3,
        title: "Step 3 — Multi-Key Verification via key_resolver",
        titleHinglish: "Step 3 — Multi-Key Verification via key_resolver",
        description: "Use a key_resolver(key_id) callback such as KEY_STORE.get to support rotated signer keys seamlessly.",
        descriptionHinglish: "Use a key_resolver(key_id) callback such as KEY_STORE.get to support rotated signer keys seamlessly.",
        filename: "approvals/verify_service.py",
        language: "python",
        code: `KEY_STORE = {
    "rx-signer-v1": public_key_v1,
    "rx-signer-v2": public_key_v2,
}

verified = verify(envelope_str, key_resolver=KEY_STORE.get)`,
      }
    ],
    troubleshooting: [
      { symptom: "SignatureVerificationError: Allowlist check failed", cause: "Envelope algorithm is not RS256 or Ed25519.", resolution: "Sign and verify exclusively using RS256 or Ed25519." },
      { symptom: "SignatureVerificationError: No public key available for key_id", cause: "Neither public_key nor key_resolver returned a key.", resolution: "Pass public_key= or ensure key_resolver(key_id) returns the matching public key." },
      { symptom: "TypeError: Ed25519 requires cryptography Ed25519PrivateKey", cause: "Key type does not match alg= parameter.", resolution: "Match RSAPrivateKey with RS256 and Ed25519PrivateKey with Ed25519." }
    ],
    avatarChapters: [
      {
        id: "sign-1",
        title: "Motto & Non-Repudiation Envelopes (osivault.sign)",
        speechEnglish:
          "Welcome to osivault.sign! Its motto is verifiable non-repudiation: binding payload bytes, algorithm metadata, key ID, and cryptographic signatures into a single self-describing OSV1-SIG envelope.",
        keyTakeaway: "Self-describing OSV1-SIG$<alg>$<kid>$SHA256$<payload>$<sig> format",
      },
      {
        id: "sign-2",
        title: "Allowlist-First Rule (MeshKor Architecture)",
        speechEnglish:
          "Enforcing Charter Rule #2, verify() inspects the algorithm identifier against ALLOWED_SIGNATURE_ALGORITHMS = {'RS256', 'Ed25519'} before invoking key_resolver or touching OpenSSL primitives.",
        highlightCode: `if alg not in ALLOWED_SIGNATURE_ALGORITHMS: raise SignatureVerificationError(...)`,
        keyTakeaway: "Zero algorithm confusion—allowlist checked before key resolution",
      },
      {
        id: "sign-3",
        title: "Dynamic Key Resolver & Integration",
        speechEnglish:
          "Call sign() with an Ed25519 or RSA private key, and verify() with a public_key or dynamic key_resolver callback to retrieve the authenticated Envelope dataclass.",
        highlightCode: `envelope = verify(signed_envelope, key_resolver=lambda kid: KEY_STORE.get(kid))`,
        keyTakeaway: "Supports dynamic key_id lookup via key_resolver callbacks",
      },
    ],
  },
  {
    id: "07",
    slug: "watch",
    namespace: "osivault.watch",
    name: "Automated Compliance Inventory & Posture Auditing",
    shortTitle: "Compliance Watch Auditor",
    tagline: "Continuous machine-readable cryptographic runtime inventory, corporate baseline policy enforcement & automated compliance scorecards.",
    taglineHinglish: "Continuous machine-readable cryptographic runtime inventory, corporate baseline policy enforcement & automated compliance scorecards.",
    badge: "NIST CSF / ISO 27001",
    complianceStandard: "Continuous Cryptographic Posture",
    complianceCode: "inventory() + baseline() + report()",
    accentColor: "#14b8a6",
    gradientFrom: "from-teal-500",
    gradientTo: "to-emerald-600",
    testCount: 16,
    testFile: "tests/test_watch.py",
    envelopeSpec: "Machine-Readable JSON Posture Scorecard (COMPLIANT / NON-COMPLIANT + Inventory + Violations)",
    motto: "Turn manual, week-long HIPAA and SOC2 cryptographic audits into a 1-millisecond machine-readable Python function call.",
    mottoHinglish: "Turn manual, week-long HIPAA and SOC2 cryptographic audits into a 1-millisecond machine-readable Python function call.",
    problemSolved: "During HIPAA, SOC2 Type II, HITRUST, and ISO 27001 audits, security teams spend days manually documenting which OpenSSL/cryptography versions, key sizes, cipher modes, and MFA protocols are deployed across servers. Environment drift (such as a missing psycopg2 or webauthn library in a container) often goes unnoticed until production fails.",
    problemSolvedHinglish: "During HIPAA, SOC2 Type II, HITRUST, and ISO 27001 audits, security teams spend days manually documenting which OpenSSL/cryptography versions, key sizes, cipher modes, and MFA protocols are deployed across servers. Environment drift (such as a missing psycopg2 or webauthn library in a container) often goes unnoticed until production fails.",
    architecturalSolution: "osivault.watch provides three zero-dependency inspection functions: (1) inventory() introspects the live Python runtime, OS platform, active primitives across all OSIVault modules (AES-256-GCM, HMAC-SHA-256, RS256, FIDO2/WebAuthn), and exact installed versions of cryptography, django, webauthn, psycopg2, pyjwt, and pyotp; (2) baseline() returns the immutable corporate security policy (SECURITY_BASELINE: min 2048-bit RSA, SHA-256/384/512, HMAC-SHA-256, AES-256-GCM, WebAuthn/TOTP); (3) report() evaluates inventory() against baseline() and outputs a machine-readable JSON compliance report with is_compliant, summary ('COMPLIANT' vs 'NON-COMPLIANT'), passed_checks, warnings, and violations.",
    architecturalSolutionHinglish: "osivault.watch provides three zero-dependency inspection functions: (1) inventory() introspects the live Python runtime, OS platform, active primitives across all OSIVault modules (AES-256-GCM, HMAC-SHA-256, RS256, FIDO2/WebAuthn), and exact installed versions of cryptography, django, webauthn, psycopg2, pyjwt, and pyotp; (2) baseline() returns the immutable corporate security policy (SECURITY_BASELINE: min 2048-bit RSA, SHA-256/384/512, HMAC-SHA-256, AES-256-GCM, WebAuthn/TOTP); (3) report() evaluates inventory() against baseline() and outputs a machine-readable JSON compliance report with is_compliant, summary ('COMPLIANT' vs 'NON-COMPLIANT'), passed_checks, warnings, and violations.",
    architectureFlow: [
      "Call osivault.watch.inventory() -> Introspects sys, platform & importlib.metadata",
      "Maps Active Primitives for fields, audit, sign, tokens & auth_mfa",
      "Call osivault.watch.baseline() -> Loads SECURITY_BASELINE Policy (Min 2048-Bit RSA, AES-256-GCM)",
      "Call osivault.watch.report() -> Evaluates Runtime Dependencies & Primitives vs Baseline",
      " tallies passed_checks, warnings (e.g. optional connectors) & violations",
      "Emits Machine-Readable JSON Scorecard: summary = 'COMPLIANT' | 'NON-COMPLIANT'",
    ],
    keyFeatures: [
      {
        title: "Live Runtime & Dependency Introspection",
        description: "Automatically detects exact installed versions of cryptography, django, webauthn, psycopg2, pyjwt, and pyotp.",
    descriptionHinglish: "Automatically detects exact installed versions of cryptography, django, webauthn, psycopg2, pyjwt, and pyotp.",
        metric: "Live Metadata",
      },
      {
        title: "Codified Corporate Security Baseline",
        description: "Enforces min_rsa_key_bits: 2048, allowed_cipher_algorithms: ['AES-256-GCM'], and required_mfa_protocols.",
    descriptionHinglish: "Enforces min_rsa_key_bits: 2048, allowed_cipher_algorithms: ['AES-256-GCM'], and required_mfa_protocols.",
        metric: "NIST / SOC2 Policy",
      },
      {
        title: "Automated CI/CD & Healthcheck Gate",
        description: "Drop osivault.watch.report() into Kubernetes readiness probes or GitHub Actions to block non-compliant deployments.",
    descriptionHinglish: "Drop osivault.watch.report() into Kubernetes readiness probes or GitHub Actions to block non-compliant deployments.",
        metric: "CI/CD Gate",
      },
      {
        title: "Auditor-Ready JSON Scorecards",
        description: "Outputs timestamped JSON reports with passed_checks_count, warnings_count, violations_count, and full primitive mapping.",
    descriptionHinglish: "Outputs timestamped JSON reports with passed_checks_count, warnings_count, violations_count, and full primitive mapping.",
        metric: "1-Click Audit JSON",
      },
    ],
    publicApi: [
      {
        name: "inventory",
        type: "function",
        signature: "inventory() -> Dict[str, Any]",
        description: "Returns machine-readable dictionary of timestamp, osivault_version, python_version, platform, cryptographic_primitives, and dependency versions.",
      },
      {
        name: "baseline",
        type: "function",
        signature: "baseline() -> Dict[str, Any]",
        description: "Returns the official SECURITY_BASELINE specification dictionary.",
      },
      {
        name: "report",
        type: "function",
        signature: "report() -> Dict[str, Any]",
        description: "Compares live inventory against baseline and returns is_compliant, summary ('COMPLIANT' / 'NON-COMPLIANT'), passed_checks, warnings, and violations.",
      },
    ],
    overviewBullets: [
      "inventory(): Machine-readable snapshot of active OSIVault cryptographic primitives, Python version, platform, environment mode, and installed library versions.",
      "baseline(): Returns the approved corporate security baseline (RSA >= 2048, SHA-256+, AES-256-GCM, RS256/Ed25519, FIDO2/TOTP).",
      "report(): Audits live environment posture against the baseline and flags missing production secrets as VIOLATIONS (NON-COMPLIANT)."
    ],
    integrationSteps: [
      {
        stepNumber: 1,
        title: "Step 1 — Installation",
        titleHinglish: "Step 1 — Installation",
        description: "Install OSIVault directly from GitHub.",
        descriptionHinglish: "Install OSIVault directly from GitHub.",
        filename: "terminal",
        language: "bash",
        code: `pip install "git+https://github.com/OneSmarterInc/OSIVault_Security_System.git"`,
      },
      {
        stepNumber: 2,
        title: "Step 2 — Run Compliance Check in Django Healthcheck / CI",
        titleHinglish: "Step 2 — Run Compliance Check in Django Healthcheck / CI",
        description: "Evaluate watch.report() inside a Django view returning HTTP 200 when compliant or 503 when non-compliant.",
        descriptionHinglish: "Evaluate watch.report() inside a Django view returning HTTP 200 when compliant or 503 when non-compliant.",
        filename: "compliance/views.py",
        language: "python",
        code: `from django.http import JsonResponse
import osivault.watch as watch

def compliance_health_view(request):
    rep = watch.report()
    status_code = 200 if rep["is_compliant"] else 503
    return JsonResponse(rep, status=status_code)`,
      },
      {
        stepNumber: 3,
        title: "Step 3 — CLI / Startup Gate Example",
        titleHinglish: "Step 3 — CLI / Startup Gate Example",
        description: "Fail CI/CD builds or container startup automatically whenever watch.report()['is_compliant'] is False.",
        descriptionHinglish: "Fail CI/CD builds or container startup automatically whenever watch.report()['is_compliant'] is False.",
        filename: "terminal",
        language: "bash",
        code: `python -c "import osivault.watch as w, sys; r = w.report(); print(r['summary']); sys.exit(0 if r['is_compliant'] else 1)"`,
      }
    ],
    troubleshooting: [
      { symptom: "summary == 'NON-COMPLIANT' in production", cause: "One or more required OSIVAULT_* keys missing when ENVIRONMENT=production.", resolution: "Configure OSIVAULT_FIELD_KEY, OSIVAULT_AUDIT_CURRENT_KEY, OSIVAULT_TOKEN_PRIVATE_KEY, and OSIVAULT_SFTP_KEY." },
      { symptom: "psycopg2 warning in report()['warnings']", cause: "psycopg2 / psycopg2-binary not installed in environment.", resolution: "Install osivault[postgres] if deploying on PostgreSQL." }
    ],
    avatarChapters: [
      {
        id: "watch-1",
        title: "Motto & Continuous Compliance (osivault.watch)",
        speechEnglish:
          "osivault.watch is our seventh core module, designed for Continuous Automated Compliance Assessment across HIPAA, SOC2, and ISO 27001 environments.",
        keyTakeaway: "Automated cryptographic inventory & baseline drift detection",
      },
      {
        id: "watch-2",
        title: "3 Core Functions: inventory(), baseline(), report()",
        speechEnglish:
          "It exposes three clean functions: inventory() inspects active runtime primitives and installed packages; baseline() defines corporate cryptographic rules; and report() evaluates them to emit a COMPLIANT or NON-COMPLIANT scorecard.",
        highlightCode: `report = osivault.watch.report() # -> "COMPLIANT"`,
        keyTakeaway: "inventory() + baseline() + report() = 1ms Compliance Audit",
      },
      {
        id: "watch-3",
        title: "CI/CD Gate & Healthcheck Integration",
        speechEnglish:
          "Embed osivault.watch.report() into your CI/CD pipelines or healthcheck endpoints to guarantee that no container ever deploys with missing or non-compliant cryptographic primitives.",
        highlightCode: `assert osivault.watch.report()["is_compliant"] is True`,
        keyTakeaway: "Zero-effort auditor evidence for SOC2 & HIPAA inspections",
      },
    ],
  },
  {
    id: "08",
    slug: "pqc",
    namespace: "osivault.pqc",
    name: "Post-Quantum & Hybrid Cryptography (SLH-DSA, KEM & Policies)",
    shortTitle: "Post-Quantum & Hybrid PQC",
    tagline: "Stateless hash-based SLH-DSA, Hybrid Ed25519+SLH-DSA envelopes, X25519/PQC KEM seal/unseal & strict lattice-free policy gates.",
    taglineHinglish: "Stateless hash-based SLH-DSA, Hybrid Ed25519+SLH-DSA envelopes, X25519/PQC KEM seal/unseal & strict lattice-free policy gates.",
    badge: "NIST FIPS 205 / Mosca's Rule",
    complianceStandard: "Post-Quantum Cryptography & Crypto-Agility",
    complianceCode: "SLH-DSA + Hybrid Ed25519 + OSV2-KEM",
    accentColor: "#9333ea",
    gradientFrom: "from-purple-600",
    gradientTo: "to-fuchsia-600",
    testCount: 7,
    testFile: "tests/test_pqc.py",
    envelopeSpec: "OSV2-PQC$<alg>$<key_id>$SHA256$<payload>$<sig> | OSV2-KEM$<alg>$<context_aad>$...",
    motto: "Defeat harvest-now-decrypt-later quantum threats and lattice breakthroughs simultaneously without changing application call sites.",
    mottoHinglish: "Defeat harvest-now-decrypt-later quantum threats and lattice breakthroughs simultaneously without changing application call sites.",
    problemSolved: "Adversaries capturing encrypted healthcare ePHI, financial settlements, and signed documents today can decrypt classical RSA/ECC payloads once fault-tolerant quantum computers arrive (Mosca's Rule)—while relying solely on single structured-lattice schemes creates monoculture risk.",
    problemSolvedHinglish: "Adversaries capturing encrypted healthcare ePHI, financial settlements, and signed documents today can decrypt classical RSA/ECC payloads once fault-tolerant quantum computers arrive (Mosca's Rule).",
    architecturalSolution: "Combines pure-Python NIST FIPS 205 stateless hash-based SLH-DSA with classical Ed25519 inside self-describing OSV2-PQC$ hybrid envelopes where BOTH signatures must pass, pairs X25519/PQC KEM with HKDF-SHA-256 + AES-256-GCM (OSV2-KEM$), and enforces declarative PQCPolicy gates.",
    architecturalSolutionHinglish: "Combines pure-Python NIST FIPS 205 stateless hash-based SLH-DSA with classical Ed25519 inside OSV2-PQC$ envelopes alongside OSV2-KEM$ and POLICY_POST_ANTHROPIC_STRICT.",
    architectureFlow: [
      "generate_signing_keypair('HYBRID-ED25519-SLH-DSA')",
      "Evaluate PQCPolicy Gate BEFORE Key Resolution",
      "Dual-Sign: Ed25519 + Stateless Hash SLH-DSA",
      "Emit OSV2-PQC$ / OSV2-KEM$ Envelope",
      "Verify Both Classical & Post-Quantum Proofs",
      "Context-Bound KEM seal() / unseal() Transfer",
    ],
    keyFeatures: [
      {
        title: "Zero-Dep Stateless SLH-DSA",
        description: "Pure-Python SLH-DSA-SHA2-128f / SLH-DSA-SHAKE-128f with zero C extensions and zero lattice assumptions.",
        descriptionHinglish: "Pure-Python SLH-DSA-SHA2-128f / SLH-DSA-SHAKE-128f with zero C extensions.",
        metric: "FIPS 205 Pure-Py",
      },
      {
        title: "Hybrid Dual Signatures",
        description: "Wraps Ed25519 + SLH-DSA in OSV2-PQC$; verification fails closed unless both signatures match.",
        descriptionHinglish: "Wraps Ed25519 + SLH-DSA in OSV2-PQC$; both signatures must pass.",
        metric: "Dual Verify",
      },
      {
        title: "Strict Policy Agility Gates",
        description: "POLICY_POST_ANTHROPIC_STRICT enforces lattice_free_only=True and require_hybrid=True before key lookup.",
        descriptionHinglish: "POLICY_POST_ANTHROPIC_STRICT rejects insecure or lattice-only schemes.",
        metric: "Lattice-Free",
      },
      {
        title: "Context-Bound OSV2-KEM$",
        description: "seal() / unseal() derives session keys with HKDF-SHA-256 and binds tenant context via AES-256-GCM AAD.",
        descriptionHinglish: "seal() / unseal() binds tenant context via HKDF-SHA-256 and AES-256-GCM.",
        metric: "OSV2-KEM$",
      },
    ],
    publicApi: [
      {
        name: "generate_signing_keypair",
        type: "function",
        signature: "generate_signing_keypair(alg: str = 'HYBRID-ED25519-SLH-DSA') -> tuple[PrivateKey, PublicKey]",
        description: "Generates signing keypairs for HYBRID-ED25519-SLH-DSA, SLH-DSA-SHA2-128f, SLH-DSA-SHAKE-128f, or optional ML-DSA-65.",
      },
      {
        name: "sign / verify",
        type: "function",
        signature: "sign(payload: bytes, private_key, alg: str, key_id: str, policy: PQCPolicy = ...) -> str",
        description: "Creates or verifies OSV2-PQC$ envelopes enforcing PQCPolicy before touching cryptographic primitives.",
      },
      {
        name: "generate_kem_keypair / seal / unseal",
        type: "function",
        signature: "seal(plaintext: str | bytes, recipient_public_key, context: str = '') -> str",
        description: "Performs KEM encapsulation paired with HKDF-SHA-256 + AES-256-GCM context-bound encryption.",
      },
      {
        name: "POLICY_POST_ANTHROPIC_STRICT",
        type: "class",
        signature: "PQCPolicy(lattice_free_only=True, require_hybrid=True)",
        description: "Blocks pure lattice algorithms and mandates hybrid lattice-free dual verification.",
      },
      {
        name: "PQCAlgorithmError / PQCBackendUnavailableError",
        type: "exception",
        signature: "class PQCAlgorithmError(Exception) | class PQCBackendUnavailableError(Exception)",
        description: "Fail-closed exceptions raised on policy rejection or missing optional liboqs-python backend.",
      },
    ],
    overviewBullets: [
      "Stateless Hash-Based Signatures (SLH-DSA-SHA2-128f / SLH-DSA-SHAKE-128f): Built-in pure-Python implementation (zero C dependencies, zero lattice math — immune to both Shor's algorithm and structured-lattice breakthroughs).",
      "Hybrid Dual Signatures (HYBRID-ED25519-SLH-DSA): Wraps Ed25519 + SLH-DSA inside OSV2-PQC$ self-describing envelopes; BOTH signatures must pass verification.",
      "Declarative Crypto-Agility Policies (PQCPolicy): Enforce POLICY_POST_ANTHROPIC_STRICT (lattice_free_only=True, require_hybrid=True) before key resolution.",
      "Key Encapsulation + AES-256-GCM (OSV2-KEM$): seal() / unseal() with HKDF-SHA-256 + context AAD binding.",
      "Optional liboqs Backend: Automatically enables ML-DSA-65, ML-KEM-768, HQC-128, and hybrids when liboqs-python is installed; fails closed otherwise."
    ],
    integrationSteps: [
      {
        stepNumber: 1,
        title: "Step 1 — Installation",
        titleHinglish: "Step 1 — Installation",
        description: "Install OSIVault from GitHub (built-in pure-Python SLH-DSA + Hybrid Ed25519+SLH-DSA work with zero C dependencies; optionally install liboqs-python for ML-DSA-65/ML-KEM-768/HQC-128).",
        descriptionHinglish: "Install OSIVault from GitHub (built-in pure-Python SLH-DSA + Hybrid Ed25519+SLH-DSA work with zero C dependencies; optionally install liboqs-python for ML-DSA-65/ML-KEM-768/HQC-128).",
        filename: "terminal",
        language: "bash",
        code: `pip install "git+https://github.com/OneSmarterInc/OSIVault_Security_System.git"

# Optional: Enable ML-DSA-65, ML-KEM-768 & HQC-128 backends
pip install liboqs-python`,
      },
      {
        stepNumber: 2,
        title: "Step 2 — Hybrid Signing & Verification (Zero External Deps)",
        titleHinglish: "Step 2 — Hybrid Signing & Verification (Zero External Deps)",
        description: "Generate a HYBRID-ED25519-SLH-DSA keypair and sign/verify envelopes strictly under POLICY_POST_ANTHROPIC_STRICT.",
        descriptionHinglish: "Generate a HYBRID-ED25519-SLH-DSA keypair and sign/verify envelopes strictly under POLICY_POST_ANTHROPIC_STRICT.",
        filename: "treasury/pqc_sign.py",
        language: "python",
        code: `from osivault.pqc import (
    generate_signing_keypair,
    sign,
    verify,
    POLICY_POST_ANTHROPIC_STRICT,
)

sk, pk = generate_signing_keypair("HYBRID-ED25519-SLH-DSA")

envelope = sign(
    payload=b"Wire Transfer #9001 Approved",
    private_key=sk,
    alg="HYBRID-ED25519-SLH-DSA",
    key_id="treasury-hyb-v1",
    policy=POLICY_POST_ANTHROPIC_STRICT,
)

verified = verify(envelope, public_key=pk, policy=POLICY_POST_ANTHROPIC_STRICT)
print(verified.sig_alg, verified.payload)`,
      },
      {
        stepNumber: 3,
        title: "Step 3 — KEM Seal / Unseal (Encrypted Payload Transfer)",
        titleHinglish: "Step 3 — KEM Seal / Unseal (Encrypted Payload Transfer)",
        description: "Generate a post-quantum KEM keypair and seal/unseal context-bound payloads via HKDF-SHA-256 + AES-256-GCM.",
        descriptionHinglish: "Generate a post-quantum KEM keypair and seal/unseal context-bound payloads via HKDF-SHA-256 + AES-256-GCM.",
        filename: "pipelines/pqc_kem.py",
        language: "python",
        code: `from osivault.pqc import generate_kem_keypair, seal, unseal

sk_kem, pk_kem = generate_kem_keypair("X25519-AES-256-GCM")
sealed = seal("Sensitive ePHI", recipient_public_key=pk_kem, context="tenant:clinic-1")
plaintext = unseal(sealed, recipient_private_key=sk_kem, context="tenant:clinic-1")`,
      }
    ],
    troubleshooting: [
      { symptom: "PQCAlgorithmError: uses structured lattices", cause: "ML-DSA/ML-KEM blocked by PQCPolicy(lattice_free_only=True).", resolution: "Use HYBRID-ED25519-SLH-DSA, SLH-DSA-*, or HQC-128." },
      { symptom: "PQCBackendUnavailableError: requires optional 'liboqs-python'", cause: "ML-DSA-65, ML-KEM-768, or HQC-128 requested without oqs installed.", resolution: "Install liboqs-python or use built-in SLH-DSA / HYBRID-ED25519-SLH-DSA." }
    ],
    avatarChapters: [
      {
        id: "pqc-1",
        title: "Motto & Post-Quantum Defense (osivault.pqc)",
        speechEnglish:
          "Welcome to osivault.pqc, our eighth cryptographic module! It neutralizes harvest-now-decrypt-later quantum attacks using pure-Python stateless SLH-DSA and hybrid dual signatures.",
        keyTakeaway: "Stateless hash-based SLH-DSA + Hybrid Ed25519+SLH-DSA (FIPS 205)",
      },
      {
        id: "pqc-2",
        title: "Lattice-Free Hybrid Envelopes & POLICY_POST_ANTHROPIC_STRICT",
        speechEnglish:
          "By wrapping Ed25519 and SLH-DSA inside OSV2-PQC$ envelopes, BOTH signatures must verify. POLICY_POST_ANTHROPIC_STRICT blocks lattice-only schemes before key resolution.",
        highlightCode: `envelope = sign(payload=b"Wire Transfer #9001 Approved", private_key=sk, alg="HYBRID-ED25519-SLH-DSA", policy=POLICY_POST_ANTHROPIC_STRICT)`,
        keyTakeaway: "Zero C dependencies for built-in SLH-DSA & OSV2-KEM$ seal/unseal",
      },
      {
        id: "pqc-3",
        title: "KEM Seal / Unseal & Optional liboqs Support",
        speechEnglish:
          "Use generate_kem_keypair, seal, and unseal for context-bound encrypted transfers, and optionally install liboqs-python when ML-DSA-65 or HQC-128 backends are required.",
        highlightCode: `sealed = seal("Sensitive ePHI", recipient_public_key=pk_kem, context="tenant:clinic-1")`,
        keyTakeaway: "Crypto-agile KEM encapsulation + HKDF-SHA-256 + AES-256-GCM",
      },
    ],
  },
];

export const TEST_SUITE_BREAKDOWN = [
  {
    module: "osivault.sftp",
    testFile: "tests/test_sftp*.py (6 Suites)",
    testCases: 204,
    areasCovered: "Pinned SSH, OSIV encryption, EDI 834/835/837 in-memory & roster scan, Auto-Encrypt Watcher, 80 comprehensive & E2E concurrency checks",
    status: "100% Passed",
  },
  {
    module: "osivault.tokens",
    testFile: "tests/test_tokens.py",
    testCases: 66,
    areasCovered: "RS256/Ed25519 issuance, expiry, RFC 7517/8037 JWKS, key rotation, alg:none & confusion attacks",
    status: "100% Passed",
  },
  {
    module: "osivault.sign",
    testFile: "tests/test_sign.py",
    testCases: 58,
    areasCovered: "OSV1-SIG envelopes, allowlist-first rejection, payload tampering, dynamic key_resolver, malformed inputs",
    status: "100% Passed",
  },
  {
    module: "osivault.auth",
    testFile: "tests/test_auth.py",
    testCases: 46,
    areasCovered: "FIDO2 YubiKey ceremonies, monotonic TOTP replay guard, Email OTP throttling, SHA-256 recovery codes",
    status: "100% Passed",
  },
  {
    module: "osivault.fields",
    testFile: "tests/test_fields.py",
    testCases: 41,
    areasCovered: "AES-256-GCM at rest, HMAC-SHA-256 blind indexing, key providers, DRF JSONField, fail-closed guards",
    status: "100% Passed",
  },
  {
    module: "osivault.audit",
    testFile: "tests/test_audit.py",
    testCases: 35,
    areasCovered: "Merkle hash linkage, chunk iteration, append-only triggers, signed checkpoints (34 Passed, 1 PG-only)",
    status: "34/35 (1 PG-only)",
  },
  {
    module: "osivault.watch",
    testFile: "tests/test_watch.py",
    testCases: 16,
    areasCovered: "Baseline verification, runtime inventory, HIPAA/SOC2 compliance posture checks",
    status: "100% Passed",
  },
  {
    module: "osivault.pqc",
    testFile: "tests/test_pqc.py",
    testCases: 7,
    areasCovered: "Stateless SLH-DSA, Hybrid Ed25519+SLH-DSA, OSV2-KEM$ seal/unseal, POLICY_POST_ANTHROPIC_STRICT gates",
    status: "100% Passed",
  },
];
