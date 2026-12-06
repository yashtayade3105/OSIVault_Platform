# OSIVault Enterprise Platform (`v0.1.0`)

**OSIVault** is **One Smarter Inc.'s** shared zero-trust cryptographic security core (`OneSmarterInc/OSIVault_Security_System`) paired with this full-stack Next.js showcase, interactive 3D module simulators, ARIA 3D AI documentation guide, live 317-source Cyber Threat Wire, and Weekly AI Solutions Hub.

> **Upstream Cryptographic Core Repository:** [https://github.com/OneSmarterInc/OSIVault_Security_System](https://github.com/OneSmarterInc/OSIVault_Security_System)  
> **Platform Version:** `v0.1.0` | **Conformance Suite:** `473` Tests (`472 Passed, 1 Skipped (PG-only)`) | **License:** MIT Enterprise License

---

## Table of Contents

- [Architecture & Core Charter](#architecture--core-charter)
- [Frontend Platform Routes & Features](#frontend-platform-routes--features)
- [Federal & Enterprise Compliance Matrix](#federal--enterprise-compliance-matrix)
- [OSIVault Security Core — Complete 8-Module Developer Integration Guide](#osivault-security-core--complete-8-module-developer-integration-guide)
  - [Module 1: `osivault.fields` — Field-Level Encryption & Blind-Index Search](#module-1-osivaultfields--field-level-encryption--blind-index-search)
  - [Module 2: `osivault.audit` — Tamper-Evident Merkle Hash-Chain Audit Ledger](#module-2-osivaultaudit--tamper-evident-merkle-hash-chain-audit-ledger)
  - [Module 3: `osivault.auth` — FIDO2/WebAuthn, Monotonic TOTP, Email OTP & Recovery Codes](#module-3-osivaultauth--fido2webauthn-monotonic-totp-email-otp--recovery-codes)
  - [Module 4: `osivault.sftp` — Encrypted SFTP Vault, Watcher, EDI Search & CLI](#module-4-osivaultsftp--encrypted-sftp-vault-watcher-edi-search--cli)
  - [Module 5: `osivault.tokens` — Asymmetric RS256/Ed25519 JWT & JWKS](#module-5-osivaulttokens--asymmetric-rs256ed25519-jwt--jwks)
  - [Module 6: `osivault.sign` — Self-Describing Signature Envelopes](#module-6-osivaultsign--self-describing-signature-envelopes)
  - [Module 7: `osivault.watch` — Runtime Crypto Inventory & Compliance Report](#module-7-osivaultwatch--runtime-crypto-inventory--compliance-report)
  - [Module 8: `osivault.pqc` — Post-Quantum & Hybrid Cryptography (`SLH-DSA`, `HYBRID`, `KEM`)](#module-8-osivaultpqc--post-quantum--hybrid-cryptography-slh-dsa-hybrid-kem)
- [Conformance Test Suite Breakdown (`473` Tests)](#conformance-test-suite-breakdown-473-tests)
- [Frontend Project Structure](#frontend-project-structure)
- [Local Setup & Vercel Deployment](#local-setup--vercel-deployment)

---

## Architecture & Core Charter

**One versioned security core under every application.** When monthly cryptographic audits require an algorithm, library, key size, or mode change, it changes once inside OSIVault—applications bump their git tag pin, run the conformance suite, and require zero application code changes.

### Production Heritage

| System | Role | Core Security Contribution |
| :--- | :--- | :--- |
| **Concorde** | Enterprise Ticketing & Workflow System | Core field-level envelope encryption & multi-tenant security patterns |
| **MeshKor** | Agentic Trust & Identity System | Self-describing cryptographic envelopes & allowlist-first verification rule |
| **MIR Portal & Claims Platform** | Healthcare EDI 835/837 Adjudication Applications | Tamper-evident HMAC-SHA-256 Merkle audit trail & hardware-gated SFTP EDI vault |

### 4 Binding Crypto-Agility Rules

1. **Self-Describing Cryptographic Envelopes:** Every function producing ciphertext, a checksum, a signature, or a token emits a self-describing envelope (`$OSV1$`, `OSV1-SIG`, `OSIV`, `OSV2-PQC$`, `OSV2-KEM$`) naming the algorithm, format version, hash algorithm, and key ID inside the authenticated or signed bytes—never alongside them where they could be swapped.
2. **Allowlist-First Verification Gate:** Every verifier inspects the envelope identifiers first against strict allowlists (`ALLOWED_FIELD_ALGORITHMS`, `ALLOWED_MAC_ALGORITHMS`, `ALLOWED_SIGNATURE_ALGORITHMS`) and rejects before resolving keys or running cryptographic operations.
3. **Per-Class Algorithm Agility:** Audit checksums, field encryption, token signing, long-lived signatures, and post-quantum schemes evolve on independent schedules with tailored security margins.
4. **Fail-Closed Production & Zero Forensic Retention:** Disallowed algorithms, missing production keys, or mismatched tags fail closed with explicit exceptions—never falling back to plaintext. Decrypted temporary buffers in RAM are overwritten with null bytes (`\x00`) before release.

---

## Frontend Platform Routes & Features

- **`/` — Enterprise Flagship Home:**
  - Interactive 3D WebGL Zero-Trust Vault Core (`HeroVaultCore3D`), full-page 3D cryptographic topology (`FullPage3DSecurityExperience`), YubiKey 5C NFC 3D hardware enclave (`YubiKeyCyber3DShowcase`), live crypto console (`OSIVaultLiveConsole`), attack-defense matrix (`AttackDefenseMatrix`), compliance scorecard wizard (`ComplianceAuditWizard`), multi-language SDK snippets (`MultiLanguageSDKStudio`), and SOC radar (`EnterpriseSOCCommandCenter`).
- **`/modules` & `/modules/[slug]` — 8 Dedicated Interactive 3D Module Labs:**
  - Individual pages for `fields`, `audit`, `auth`, `sftp`, `tokens`, `sign`, `watch`, and `pqc` with live WebGL scenes (`ModuleScene3D`), interactive cryptographic sandboxes (`ModuleInteractiveLab`), public API references, and ARIA audio walkthrough triggers.
- **`/docs` — Interactive Developer Reference & Integration Hub:**
  - Searchable sidebar covering the Core Charter, 5-Step Quickstart, Compliance Matrix, and full integration guides + troubleshooting tables for all 8 modules.
- **`/news` & `/news?tab=weekly` — Live Cyber Threat Wire & Weekly AI Solutions:**
  - **Hourly Threat Wire:** Gmail-inbox style `Latest -> Oldest` hourly threat feed across 317 curated sources (`20` fresh articles per hour slot with source diversity, severity/category/source filters, Watchlist pinning, and `ThreatDossierModal`).
  - **Weekly AI Solutions Hub:** Monday `12:01 AM IST` autonomous Top-20 AI synthesis (`WeeklyAnalysisHub`), root-cause analysis (`Why Attack Happened`), mandatory prevention controls, OSIVault Python mitigation blueprints, historical weekly inbox archive, and Gemini/Groq configuration modal.
- **ARIA — 3D Talking AI Security Architect:**
  - Floating accessible assistant (`AIAvatarAgent`) supporting 3D rigged WebGL (`Avatar3DCanvas`) and photorealistic presenter modes (`RealHumanPresenter`), voice speech synthesis + microphone input (`AvatarContext`), and chapter-by-chapter module explanations backed by `/api/avatar`.

---

## Federal & Enterprise Compliance Matrix

| Mandate | Standard | Technical Control | Module |
| :--- | :--- | :--- | :--- |
| ePHI Encryption at Rest | HIPAA 45 CFR § 164.312(a)(2)(iv) | AES-256-GCM envelope encryption with fresh 256-bit per-row DEK & HMAC-SHA-256 blind indexing | `osivault.fields` |
| Tamper-Evident Audit Controls | HIPAA 45 CFR § 164.312(b) | Keyed HMAC-SHA-256 Merkle hash-linked immutable ledger with PostgreSQL triggers & signed checkpoints | `osivault.audit` |
| Phishing-Resistant Authentication | NIST SP 800-63B AAL3 | FIDO2 / WebAuthn Level 3 hardware security keys (Dual YubiKey 5C NFC), clone detection & monotonic TOTP | `osivault.auth` |
| Transmission & Storage Security | HIPAA § 164.312(e)(1) | Strict SSH SHA-256 host-key pinning + AES-256-GCM at-rest OSIV vault + zero-wipe Notepad viewer | `osivault.sftp` |
| Cryptographic Agility & Delegation | SOC2 Type II Trust Services | Asymmetric RS256 / Ed25519 JWT issuance with RFC 7517 & RFC 8037 JWKS + zero-downtime rotation | `osivault.tokens` |
| Non-Repudiation Document Signing | ESIGN Act / eIDAS Standards | Self-describing `OSV1-SIG` signature envelopes with allowlist-first enforcement | `osivault.sign` |
| Continuous Compliance Assessment | NIST CSF / ISO 27001 | Runtime crypto inventory, corporate baseline policy checks & automated compliance scorecards | `osivault.watch` |
| Post-Quantum & Hybrid Readiness | NIST FIPS 205 / Mosca's Rule | Stateless SLH-DSA, Hybrid Ed25519+SLH-DSA (`OSV2-PQC$`), `OSV2-KEM$` & lattice-free policies | `osivault.pqc` |

---

## OSIVault Security Core — Complete 8-Module Developer Integration Guide

> **Prerequisites:** Python `>= 3.12` (`3.12 | 3.13`), Django `>= 4.2` (`4.2 LTS | 5.0 | 5.1 | 5.2 | 6.0+`), PostgreSQL / MySQL / MariaDB / SQLite.

### Install Package

```bash
pip install "git+https://github.com/OneSmarterInc/OSIVault_Security_System.git"

# With PostgreSQL trigger & advisory lock driver:
pip install "osivault[postgres] @ git+https://github.com/OneSmarterInc/OSIVault_Security_System.git"
```

---

### Module 1: `osivault.fields` — Field-Level Encryption & Blind-Index Search

**Overview & Cryptographic Architecture:**
- **Cipher Suite:** AES-256-GCM (AEAD) with a fresh 256-bit random Data Encryption Key (DEK) and 12-byte IV per encryption.
- **Self-Describing Envelope:** Stored as `OSV1$AES-256-GCM$<kid>$<base64url_payload>` with allowlist-first algorithm enforcement.
- **Context AAD Binding:** Optional `context=` string prevents ciphertext copy-paste attacks across columns, rows, or tenants.
- **Blind-Index Search:** `SearchHash(value)` uses deterministic HMAC-SHA-256 so models can query encrypted fields via standard Django ORM filters.
- **Production Fail-Closed:** When `ENVIRONMENT=production` (or `prod`), missing `OSIVAULT_FIELD_KEY` or `OSIVAULT_SEARCH_SALT` raises an error immediately.

#### Step 1 — Install

```bash
pip install "git+https://github.com/OneSmarterInc/OSIVault_Security_System.git"
# Optional AWS KMS support via AWSKMSProvider:
pip install boto3
```

#### Step 2 — Configure Keys & Django Settings

```bash
python -c "import os; print('OSIVAULT_FIELD_KEY=hex:' + os.urandom(32).hex()); print('OSIVAULT_SEARCH_SALT=' + os.urandom(32).hex())"
```

Add to `.env`:

```env
ENVIRONMENT=production
OSIVAULT_FIELD_KEY=hex:<64_hex_characters>
OSIVAULT_SEARCH_SALT=<your_64_char_random_salt>
```

Load in `settings.py` (`osivault.fields` does not require adding to `INSTALLED_APPS`):

```python
import os
OSIVAULT_FIELD_KEY = os.environ.get("OSIVAULT_FIELD_KEY")
OSIVAULT_SEARCH_SALT = os.environ.get("OSIVAULT_SEARCH_SALT")
```

> Accepted key formats for `OSIVAULT_FIELD_KEY`: `'hex:<64_hex_chars>'` (recommended exact 256-bit key), strict Base64 of 32 bytes, or 32-byte raw string.

#### Step 3 — Add Encrypted Fields to Django Models

```python
from django.db import models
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
        super().save(*args, **kwargs)
```

#### Step 4 — Generate & Apply Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

#### Step 5 — Usage, Blind-Index Querying & Key Rotation

```python
from yourapp.models import PatientRecord
from osivault.fields import SearchHash, encrypt, decrypt, rotate_dek

patient = PatientRecord.objects.create(
    patient_id="PAT-1001",
    ssn="123-45-6789",
    clinical_notes="Patient stable.",
    metadata={"allergies": ["Penicillin"], "active": True},
)

fetched = PatientRecord.objects.get(patient_id="PAT-1001")
print(fetched.ssn)       # "123-45-6789"
print(fetched.metadata)  # {"allergies": ["Penicillin"], "active": True}

# Blind-index O(1) query without decrypting database rows
match = PatientRecord.objects.filter(ssn_hash=SearchHash("123-45-6789")).first()

# Standalone usage + key rotation
ct = encrypt("Confidential Payload", context="tenant:alpha")
plaintext = decrypt(ct, context="tenant:alpha")
new_key = "hex:" + ("2b" * 32)
ct_rotated = rotate_dek(ct, new_key=new_key, context="tenant:alpha")
```

#### `osivault.fields` Troubleshooting

| Symptom / Error | Root Cause | Resolution |
| :--- | :--- | :--- |
| `ValueError: OSIVAULT_FIELD_KEY environment variable is missing` | `ENVIRONMENT=production` without `OSIVAULT_FIELD_KEY` | Set `OSIVAULT_FIELD_KEY=hex:<64_hex>` in env or `settings.py` |
| `ValueError: OSIVAULT_SEARCH_SALT environment variable is missing` | Calling `SearchHash()` in production without salt | Set `OSIVAULT_SEARCH_SALT` in env or `settings.py` |
| `ValueError: Invalid 'hex:' master key length` | Key after `hex:` is not 64 hex chars | Supply an exact 32-byte key (68 chars total including `hex:`) |
| `FieldEncryptionError: Decryption or MAC tag authentication failure` | Wrong key, mismatched `context=` AAD, or tampered row | Verify matching `OSIVAULT_FIELD_KEY` and `context=` string |
| `ValueError: Out of range float values are not JSON compliant` | Passing `float('nan')` or `Infinity` to `EncryptedJSONField` | Sanitize non-finite floats before saving |

---

### Module 2: `osivault.audit` — Tamper-Evident Merkle Hash-Chain Audit Ledger

**Overview & Security Architecture:**
- **Merkle Hash-Chaining:** Every audit row links to `prev_hash` via HMAC-SHA-256 over canonical JSON.
- **Auto-PK & UUID-PK Support:** Works cleanly with both standard integer PKs and `UUIDField` PKs.
- **ORM Immutability Guards:** Blocks `.update()`, `.delete()`, `.bulk_create()`, and direct `.save()` outside `osivault.audit.append()`.
- **PostgreSQL Hardware Triggers:** Installs `BEFORE UPDATE OR DELETE` PL/pgSQL triggers via `register_audit_signal()` or `install_postgres_immutability_trigger()`.
- **Signed Checkpoints:** `checkpoint()` / `verify_checkpoint()` detects whole-table replacement or truncation.

#### Step 1 — Configure `settings.py` & Signing Keys

```bash
python -c "import os; print('OSIVAULT_AUDIT_CURRENT_KEY=' + os.urandom(32).hex())"
```

```python
import os

INSTALLED_APPS = [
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
    "osivault.audit.signals.OSIVaultAuditMiddleware",  # Optional actor + X-Tenant-ID capture
]

OSIVAULT_AUDIT_CURRENT_KEY = os.environ.get("OSIVAULT_AUDIT_CURRENT_KEY")
OSIVAULT_AUDIT_PREVIOUS_KEY = os.environ.get("OSIVAULT_AUDIT_PREVIOUS_KEY")
```

#### Step 2 — Subclass `OSIVaultAuditLog` & Migrate

```python
import uuid
from django.db import models
from osivault.audit.models import OSIVaultAuditLog


class AppAuditLog(OSIVaultAuditLog):
    class Meta:
        db_table = "app_audit_log"


class CentralUuidAuditLog(OSIVaultAuditLog):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)

    class Meta:
        db_table = "central_uuid_audit_log"
```

```bash
python manage.py makemigrations
python manage.py migrate
```

#### Step 3 — Append, Auto-Signals, Bulk Delete & Verify Chain

```python
import osivault.audit as audit
from yourapp.models import AppAuditLog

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

# Signed checkpoint verification
cp = audit.checkpoint(AppAuditLog)
assert audit.verify_checkpoint(cp, AppAuditLog).is_valid
```

Automatic 1-line model auditing in `apps.py`:

```python
from django.apps import AppConfig


class YourAppConfig(AppConfig):
    name = "yourapp"

    def ready(self):
        from osivault.audit import register_audit_signal
        from yourapp.models import PatientClaim, AppAuditLog

        register_audit_signal(PatientClaim, AppAuditLog, tenant_name="hospital_a")
```

For bulk deletions:

```python
from osivault.audit import audit_bulk_delete

deleted = audit_bulk_delete(PatientClaim.objects.filter(archived=True), AppAuditLog, actor="cleanup_job")
```

#### `osivault.audit` Troubleshooting

| Symptom / Error | Root Cause | Resolution |
| :--- | :--- | :--- |
| `ConfigurationError: missing required environment variable 'OSIVAULT_AUDIT_CURRENT_KEY'` | `DEBUG=False` without audit key | Set `OSIVAULT_AUDIT_CURRENT_KEY` in env or `settings.py` |
| `ImmutabilityError: can only be created through osivault.audit.append()` | Calling direct `.save()`, `.update()`, or `.delete()` | Always mutate ledger via `osivault.audit.append()` |
| `verify_chain()` reports `is_intact=False` | Direct SQL tampering or missing previous rotated key | Restore from verified backup / set `OSIVAULT_AUDIT_PREVIOUS_KEY` |
| PostgreSQL trigger not firing in SQLite tests | Triggers are PostgreSQL PL/pgSQL only; SQLite uses ORM guards | Run trigger concurrency verification against PostgreSQL |

---

### Module 3: `osivault.auth` — FIDO2/WebAuthn, Monotonic TOTP, Email OTP & Recovery Codes

**Overview & Security Capabilities:**
- **FIDO2 / WebAuthn Level 3:** Hardware YubiKey & platform passkeys with strict origin, RP ID, single-use challenges, and monotonic `sign_count` clone detection.
- **Monotonic TOTP MFA:** Local offline PNG QR generation (`data:image/png;base64`) and `last_counter` replay protection.
- **Production-Safe Email OTP:** 6-digit OTP, 10-minute expiry, 5-attempt lockout, and hides `otp_code` from HTTP JSON when `ENVIRONMENT=production`.
- **Break-Glass Recovery Codes:** 8 single-use codes stored strictly as SHA-256 hashes.
- **Custom User Models:** Works with standard `User` and email-only `AbstractBaseUser` models.

#### Configuration & Mounting

```python
INSTALLED_APPS = [
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "osivault.auth",
    "yourapp",
]

EMAIL_BACKEND = "django.core.mail.backends.smtp.EmailBackend"
OSIVAULT_TOKEN_PRIVATE_KEY = os.environ.get("OSIVAULT_TOKEN_PRIVATE_KEY")
```

```python
# urls.py
from django.urls import path, include

urlpatterns = [
    path("osivault/auth/", include("osivault.auth.urls")),
]
```

```bash
python manage.py migrate
```

#### Built-In UI & API Endpoints
- **UI Portals:** `GET /osivault/auth/portal/`, `GET /osivault/auth/setup/`, `GET /osivault/auth/admin-login/`
- **JSON APIs:**
  - `POST /api/email-otp/send/` & `/api/email-otp/verify/`
  - `POST /api/user/register/`, `/api/user/login/`, `/api/user/logout/`
  - `POST /api/totp/setup/` & `/api/totp/verify/`
  - `POST /api/recovery-codes/generate/` & `/api/recovery-codes/verify/`
  - `GET/POST /api/webauthn/register/options|verify/` & `assertion/options|verify/`

#### `osivault.auth` Troubleshooting

| Symptom / Error | Root Cause | Resolution |
| :--- | :--- | :--- |
| `otp_code` missing from `/api/email-otp/send/` JSON | Normal security behavior when `ENVIRONMENT=production` | Read OTP from SMTP inbox (use `OSIVAULT_AUTH_EXPOSE_OTP_IN_RESPONSE=True` only in staging) |
| WebAuthn assertion fails on origin mismatch | Browser origin does not match `HTTP_HOST` / HTTPS scheme | Serve over HTTPS in production (or `localhost` in dev) with matching RP ID |
| TOTP verify returns `400` on valid-looking code | Monotonic replay guard blocked reusing code in same 30s window | Wait for next 30-second window |

---

### Module 4: `osivault.sftp` — Encrypted SFTP Vault, Watcher, EDI Search & CLI

**Overview & Security Architecture:**
- **At-Rest Payload Encryption:** Files written to disk use AES-256-GCM (`OSIV` header + 12-byte random nonce + ciphertext).
- **Strict Host Key Pinning:** `StrictHostKeyPolicy` validates SSH server `SHA256:...` fingerprints to stop MitM attacks.
- **Auto-Encrypt Watcher (`sftp_watch`):** Automatically encrypts newly uploaded files after stability checks.
- **Hardware-Gated Viewing (`sftp_session`):** Superusers (max 3) authenticate via password + YubiKey touch; temp buffers are zero-wiped (`\x00`) and `fsync`ed before unlink.
- **In-Memory EDI X12 Search:** Search encrypted EDI 834/835/837 vaults in RAM without writing plaintext to disk.

#### Configuration & CLI Commands

```bash
python -c "import os; print('OSIVAULT_SFTP_KEY=hex:' + os.urandom(32).hex())"
```

```python
import os

INSTALLED_APPS = ["django.contrib.contenttypes", "osivault.sftp", "yourapp"]
OSIVAULT_SFTP_DIRECTORY = "/var/vault/sftp_storage"
OSIVAULT_SFTP_KEY = os.environ.get("OSIVAULT_SFTP_KEY")
OSIVAULT_WATCHER_DB_PATH = "/var/vault/osivault_watcher.db"
```

```bash
python manage.py migrate
python manage.py create_sftp_superuser

# Watcher & hardware-gated session CLI:
python manage.py sftp_watch register --path /var/vault/sftp_storage --recursive
python manage.py sftp_watch run --once
python manage.py sftp_watch status
python manage.py sftp_session activate --duration 60
python manage.py sftp_session view /var/vault/sftp_storage/claims_837.edi
python manage.py sftp_session search --field member_id --query MEM123456
python manage.py sftp_session deactivate
```

Python SFTP client usage:

```python
from osivault.sftp import SecureSFTPClient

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
        decrypt_at_rest=False,
    )
```

---

### Module 5: `osivault.tokens` — Asymmetric RS256/Ed25519 JWT & JWKS

- **Asymmetric-Only Signing:** Supports `RS256` (RSA-2048) and `Ed25519`; rejects `alg=none` and `HS256` algorithm-confusion attacks.
- **RFC 7517 / RFC 8037 JWKS:** `jwks_document()` publishes keys for microservices (`React`, `Node`, `Go`).
- **Zero-Downtime Key Rotation:** `rotate("RS256")` or `rotate("Ed25519")` issues new keys with unique `kid`.

```python
from django.http import JsonResponse
from osivault.tokens import issue, verify, jwks_document, rotate, TokenError

token = issue(
    claims={"sub": "user_101", "role": "physician", "iss": "https://auth.company.com"},
    ttl_seconds=3600,
)
claims = verify(token, expected_issuer="https://auth.company.com")

priv_new, pub_new, kid_new = rotate("Ed25519")
jwks = jwks_document([(pub_new, kid_new, "Ed25519")])

def jwks_view(request):
    return JsonResponse(jwks)

decoded = verify(token, public_key_or_jwks=jwks)
```

---

### Module 6: `osivault.sign` — Self-Describing Signature Envelopes

- **Envelope Format:** `OSV1-SIG$<alg>$<key_id>$<hash_alg>$<base64url_payload>$<base64url_signature>`
- **Allowlist-First Security:** Permits only `RS256` and `Ed25519`; disallowed algorithms fail before key lookup.

```python
from cryptography.hazmat.primitives.asymmetric import ed25519
from osivault.sign import sign, verify

private_key = ed25519.Ed25519PrivateKey.generate()
public_key = private_key.public_key()

envelope_str = sign(
    payload=b"Prescription #RX-9001 authorized",
    key=private_key,
    alg="Ed25519",
    key_id="rx-signer-v1",
)
verified = verify(envelope_str, public_key=public_key)

# Multi-key rotation via resolver callback:
KEY_STORE = {"rx-signer-v1": public_key}
verified = verify(envelope_str, key_resolver=KEY_STORE.get)
```

---

### Module 7: `osivault.watch` — Runtime Crypto Inventory & Compliance Report

- **`inventory()`:** Snapshots active primitives, Python version, platform, and crypto library versions.
- **`baseline()`:** Returns corporate approved algorithm minimums (`RSA >= 2048`, `SHA-256+`, `AES-256-GCM`, `RS256/Ed25519`, `FIDO2/TOTP`).
- **`report()`:** Audits environment posture and flags missing production secrets as `NON-COMPLIANT`.

```python
from django.http import JsonResponse
import osivault.watch as watch

def compliance_health_view(request):
    rep = watch.report()
    return JsonResponse(rep, status=200 if rep["is_compliant"] else 503)
```

CI / startup health gate:

```bash
python -c "import osivault.watch as w, sys; r = w.report(); print(r['summary']); sys.exit(0 if r['is_compliant'] else 1)"
```

---

### Module 8: `osivault.pqc` — Post-Quantum & Hybrid Cryptography (`SLH-DSA`, `HYBRID`, `KEM`)

- **Stateless Hash-Based Signatures:** Pure-Python `SLH-DSA-SHA2-128f` / `SLH-DSA-SHAKE-128f` (zero C dependencies, zero lattice math).
- **Hybrid Dual Signatures (`HYBRID-ED25519-SLH-DSA`):** Wraps Ed25519 + SLH-DSA inside `OSV2-PQC$` envelopes; BOTH signatures must pass.
- **Declarative Policies:** `POLICY_POST_ANTHROPIC_STRICT` (`lattice_free_only=True, require_hybrid=True`).
- **KEM Encapsulation (`OSV2-KEM$`):** `seal()` / `unseal()` with `HKDF-SHA-256` + `AES-256-GCM` + context AAD binding.
- **Optional `liboqs-python`:** Enables `ML-DSA-65`, `ML-KEM-768`, and `HQC-128` when installed; fails closed otherwise.

```python
from osivault.pqc import (
    generate_signing_keypair,
    generate_kem_keypair,
    sign,
    verify,
    seal,
    unseal,
    POLICY_POST_ANTHROPIC_STRICT,
)

# 1. Hybrid Post-Quantum Signatures
sk, pk = generate_signing_keypair("HYBRID-ED25519-SLH-DSA")
envelope = sign(
    payload=b"Wire Transfer #9001 Approved",
    private_key=sk,
    alg="HYBRID-ED25519-SLH-DSA",
    key_id="treasury-hyb-v1",
    policy=POLICY_POST_ANTHROPIC_STRICT,
)
verified = verify(envelope, public_key=pk, policy=POLICY_POST_ANTHROPIC_STRICT)

# 2. Context-Bound KEM Seal / Unseal
sk_kem, pk_kem = generate_kem_keypair("X25519-AES-256-GCM")
sealed = seal("Sensitive ePHI", recipient_public_key=pk_kem, context="tenant:clinic-1")
plaintext = unseal(sealed, recipient_private_key=sk_kem, context="tenant:clinic-1")
```

---

## Conformance Test Suite Breakdown (`473` Tests)

| Module | Test Suite | Cases | Areas Covered | Status |
| :--- | :--- | :---: | :--- | :--- |
| `osivault.sftp` | `tests/test_sftp*.py` (6 Suites) | `204` | Pinned SSH, `OSIV` encryption, EDI 834/835/837 in-memory & roster scan, Watcher, E2E concurrency | 100% Passed |
| `osivault.tokens` | `tests/test_tokens.py` | `66` | RS256/Ed25519 issuance, expiry, RFC 7517/8037 JWKS, key rotation, `alg=none` & confusion blocks | 100% Passed |
| `osivault.sign` | `tests/test_sign.py` | `58` | `OSV1-SIG` envelopes, allowlist-first rejection, payload tampering, dynamic `key_resolver` | 100% Passed |
| `osivault.auth` | `tests/test_auth.py` | `46` | FIDO2 YubiKey ceremonies, monotonic TOTP replay guard, Email OTP throttling, SHA-256 recovery | 100% Passed |
| `osivault.fields` | `tests/test_fields.py` | `41` | AES-256-GCM at rest, HMAC-SHA-256 blind indexing, key providers, DRF JSONField, fail-closed checks | 100% Passed |
| `osivault.audit` | `tests/test_audit.py` | `35` | Merkle hash linkage, chunk iteration, append-only triggers, signed checkpoints | 34/35 (1 PG-only) |
| `osivault.watch` | `tests/test_watch.py` | `16` | Baseline verification, runtime inventory, HIPAA/SOC2 compliance posture checks | 100% Passed |
| `osivault.pqc` | `tests/test_pqc.py` | `7` | Stateless SLH-DSA, Hybrid Ed25519+SLH-DSA, `OSV2-KEM$` seal/unseal, strict policy gates | 100% Passed |

---

## Frontend Project Structure

```text
├── .env.example                          # Frontend env template (DJANGO_BACKEND_URL)
├── next.config.mjs                       # Next.js config, API rewrites & security headers
├── tailwind.config.ts                    # Tailwind theme & responsive breakpoints
├── public/
│   ├── avatar/                           # ARIA photorealistic portraits & viseme frames
│   └── models/                           # WebGL 3D GLB presenter models
└── src/
    ├── app/
    │   ├── layout.tsx                    # Root shell, Navbar, Footer, AvatarProvider
    │   ├── page.tsx                      # Flagship 3D home & platform overview
    │   ├── docs/page.tsx                 # Interactive docs & integration hub
    │   ├── modules/page.tsx              # 8-module directory
    │   ├── modules/[slug]/page.tsx       # Individual module 3D scene & interactive lab
    │   ├── news/page.tsx                 # Cyber-Wire & Weekly AI Solutions page
    │   └── api/                          # Next.js proxy gateways -> Django REST backend
    ├── components/
    │   ├── avatar/                       # ARIA 3D Canvas, RealHumanPresenter & drawer agent
    │   ├── layout/                       # Responsive Navbar, Footer & Ctrl+K CommandPalette
    │   ├── news/                         # CyberSecurityNewsWire, TelemetryDeck, ThreatDossierModal, WeeklyAnalysisHub
    │   ├── simulators/                   # Interactive Lab, SOC Radar, Compliance Wizard, SDK Studio, Live Console
    │   └── three/                        # Three.js Vault Core, ModuleScene3D & YubiKey 3D Showcase
    ├── context/AvatarContext.tsx         # Shared AI voice & teaching state
    ├── data/osivault-data.ts             # Canonical module, charter, compliance & doc definitions
    └── lib/                              # Local RAG fallback, article synthesizer & news service
```

---

## Local Setup & Vercel Deployment

### 1. Environment Variables

Copy `.env.example` to `.env.local`:

```env
DJANGO_BACKEND_URL=http://127.0.0.1:8000
```

In production (Vercel / Node host), set `DJANGO_BACKEND_URL` to your deployed Django REST backend URL without a trailing slash (e.g. `https://api.osivault.yourdomain.com`).

### 2. Install & Run Locally

```bash
# Install frontend dependencies
npm install

# Run typecheck & development server
npx tsc --noEmit
npm run dev
```

### 3. Production Build & Start

```bash
npm run build
npm run start
```

---

## Governance & License

- **Organization:** One Smarter Inc. — OSIVault Security Engineering
- **Lead Author & Architect:** Yash Tayade (`tayadeyash2005@gmail.com`)
- **Charter Stakeholders:** Vikram Sethi, Rushikesh (Owner), Prajval (Reviewer), Yash Tayade (Lead Architect)
- **License:** MIT Enterprise License
