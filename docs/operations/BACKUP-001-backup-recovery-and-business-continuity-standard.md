# BACKUP-001 — Backup, Recovery and Business Continuity Standard

## 1. Document Control

| Attribute | Value |
|---|---|
| Document ID | BACKUP-001 |
| Version | 0.1 |
| Status | Draft — architecture and founder review required |
| Owner | Founder / Strategic Authority pending assignment of an operational owner |
| Scope | DREVAIA data, source, configuration, integrations and recovery governance |
| Approval | Founder / Strategic Authority; Security, Database, Platform Operations and legal/privacy review as applicable |
| Review frequency | Proposed: annually, after material architecture/provider change, recovery exercise, or data-loss incident |
| Related documents | INCIDENT-001; DREVAIA OS Master Knowledge Index; DREVAIA Core (Draft); applicable security, privacy, deployment and provider records |

This is a proposed standard, not evidence that backups are active, recovery targets approved, or restoration tested.

## 2. Purpose and Objectives

Establish a provider-independent framework to protect DREVAIA information and restore capabilities after loss, corruption, compromise or service disruption. Objectives: preserve business/user/editorial records and integrity; limit downtime and data loss; keep auditable backup/restore evidence; support provider evolution; require human authorization and privacy review.

DREVAIA Core says AI is a tool, not the organizational purpose, and the purpose should survive technology changes; the Core is marked Draft, so this is architectural context, not approved policy (drevaia-os/docs/foundation/DREVAIA_CORE.md, status and Purpose). The active DREVAIA OS index names n8n, OpenAI, Supabase and Storage in its execution layer; this is not evidence of deployment or backup (drevaia-os/docs/00_INDEX.md, Architecture).

## 3. Scope and System Boundaries

Repository evidence only. Source presence does not prove deployment, completeness or recovery capability.

| Component | Evidence and persistence boundary | Recovery requirement / confidence |
|---|---|---|
| Application source/build | React/Vite/TypeScript and local build scripts exist (package.json:6–10); ebook assets are under src/assets/ebooks/. | Preserve source, lockfiles, releases and provenance. Remote protection/artifact retention NOT VERIFIED. |
| PostgreSQL/Supabase | AIProjectsRepository writes ai_projects; KnowledgeRepository writes knowledge_entries; LibraryPage queries books (AIProjectsRepository.ts:67–89; KnowledgeRepository.ts:20–48; LibraryPage.tsx:144–170). Migrations define sales and a proposed financial extension. | Protect records, schema, relationships and access rules. Backup, PITR, exports and restore NOT VERIFIED. |
| Supabase/object Storage | OS index lists Storage; no .storage API call or bucket creation found in reviewed app/functions/migrations. This does not rule out provider-console/unreviewed use. | Inventory real buckets, objects and policies. Current inventory/backups NOT VERIFIED. |
| User/editorial content | Project save includes reflection, editorial, SEO, review and runtime fields; knowledge records include narrative, keywords and summary (AIProjectsRepository.ts:67–81; KnowledgeRepository.ts:20–43). | Treat as valuable, non-reproducible data. Preserve ownership and relationships. |
| Ebook/publication assets | Static ebook assets exist in source; functions/ebook.ts redirects to Payhip (1–3); library queries books. | Preserve assets and catalog together. No private object recovery path established. |
| AI Runtime state | RuntimeTelemetry writes execution and metrics with console.log; persistent integrations are described as future possibilities (ai-runtime/runtime/RuntimeTelemetry.ts). | Define authoritative outputs and needed metadata. Console output is not proven durable. |
| Edge Functions/config | supabase/functions and local supabase/config.toml exist. | Preserve source, config and release identity. Deployed settings, secret recovery and rollback NOT VERIFIED. |
| Automation | n8n appears in OS architecture; no authoritative workflow export/recovery process identified. | Inventory active workflows; export definitions/state without plaintext credentials. Deployment/backups NOT VERIFIED. |
| Integrations/secrets | Source references Supabase, OpenAI, Sentry, PostHog and external service paths; secret values were not inspected. | Preserve non-secret config; protect secret recovery/rotation separately. Live configuration NOT VERIFIED. |
| Monitoring/operations | Sentry/PostHog initialization and Runtime console output exist in source; live alerts, retention and export unknown. | Maintain independent incident/backup evidence. |
| Browser-local state | localStorage/sessionStorage holds preferences, histories and transient UI state (src/utils/userProfile.ts; LibraryPage.tsx:130–142). | Not centrally backed up; may be cleared. Do not promise central recovery. |
| Documentation | INCIDENT-001 and DREVAIA OS docs exist; DREVAIA_OPS.md and operations changelog are empty in this checkout. | Preserve approved standards/history in a separately recoverable system. This draft is unapproved. |

The local sales migration includes buyer_email and raw_event; the financial-event proposal also stores raw_event (20260928190000_create_sales.sql:17–36; 20261110120000_central_financial_event_core.sql:25–41). Apply sensitive-data controls. The latter says it requires live-schema reconciliation; no database was accessed.

## 4. Data Classification and Recovery Priority

Proposed pending inventory and privacy/legal approval:

| Category | Examples | Priority | Protection |
|---|---|---:|---|
| Critical business/transaction | sales/events, ownership/entitlement data | Tier 1 | Strict access, encryption, integrity/relationship checks, limited retention |
| User/editorial | ai_projects, knowledge_entries, reflections, generated content | Tier 1 | Confidentiality, ownership/RLS checks, consistency and deletion handling |
| Publication | ebook assets and catalog | Tier 2 | Content integrity and asset/catalog linkage |
| Application/configuration | source, migrations, function config, releases | Tier 1 for reconstruction | Provenance and version alignment; secrets separately protected |
| Operational evidence | incidents, backup catalog, restore records | Tier 1 for response | Restricted, tamper-evident access and retention |
| Logs/telemetry | Runtime logs, analytics | Tier 3 unless incident evidence | Minimize personal data; approve retention/export |
| Reproducible/temporary | build output, caches, transient browser state | Tier 4 | Rebuild/discard only after proving reproducibility |

## 5. Backup Architecture

| Layer | Proposed method | Verified capability | Required evidence/implementation |
|---|---|---|---|
| Database | Provider-native backup/PITR if suitable plus encrypted logical exports in independent access-controlled destination. | Supabase/PostgreSQL clients and local migrations exist; active backup/PITR unverified. | Confirm provider/plan, schedule, retention, encryption, export and isolated restore. |
| Objects/files | Inventory stores; version/replicate or export to separate failure domain; manifest metadata/checksums. | Static source assets exist; no bucket API/schema found in reviewed paths. | Determine whether buckets exist; test bytes and metadata recovery. |
| Source/releases | Protected remote source, immutable release artifacts, lockfiles/build metadata. | Local source/build scripts exist; remote protections unknown. | Verify access, MFA, retention, provenance, clean-room build. |
| Schema/config | Version migrations, function config, policies/IaC and approved non-secret settings. | Some migrations and supabase/config.toml exist; deployed state unknown. | Reconcile environments; local migration presence is not proof of application. |
| Secrets | Dedicated least-privilege secret manager; recovery/re-issuance, no plaintext in ordinary archives. | No secret-manager capability verified. | Assign owner, break-glass and audited recovery process. |
| Automation/AI | Export workflow definitions/schedules/non-secret settings; preserve authoritative user outputs and metadata. | Project/knowledge persistence and n8n reference exist; workflow exports/durable telemetry unverified. | Inventory; define export/import and reproducibility limits. |
| Docs/evidence | Versioned standards/inventory/evidence plus independent copy. | Repository docs exist; independent recovery unknown. | Assign owner, access/retention and retrieval test. |

Provider-native backup alone does not prove portability or resilience to account compromise. Independent copies must not share all destructive credentials/failure domains. No layer is a verified backup until readability and restoration are demonstrated.

## 6. Recovery Objectives

No approved RTO/RPO, maximum downtime or tolerable loss was found in reviewed materials. These proposals require Founder approval after impact, staffing, provider-plan and cost review.

| Tier | Candidate scope | Proposed RTO | Proposed RPO | Implication |
|---|---|---:|---:|---|
| Tier 1 — core records | Identity dependencies, projects, knowledge, transaction/entitlements, minimum safe API/database path | 4 hours | 15 minutes | Likely needs PITR/frequent replication and tested access; more cost. Daily exports alone cannot meet 15 minutes. |
| Tier 2 — publication/application | Web app, catalog, assets, reading/browsing | 8 hours | 24 hours | Needs artifact and asset/catalog consistency; republishing requires owner approval. |
| Tier 3 — analytics/non-critical telemetry | Dashboards, aggregates, non-essential logs | 72 hours | 24 hours or accepted loss | Lower priority; privacy and retention still apply. |

These are not service commitments. Approvers must define measurement boundaries and accepted degraded mode. A process unable to meet an approved RPO must be redesigned or have residual risk explicitly accepted.

## 7. Backup Frequency and Retention

Proposals only; approve after capacity, cost, provider, legal/privacy and business review.

| Data class | Proposed frequency | Proposed retention | Destination/evidence | Restore test |
|---|---|---|---|---|
| Tier 1 database | Native continuous/PITR if available; daily encrypted export; weekly independent full export | PITR 7 days; daily 35 days; weekly 12 weeks | Separate account/provider; manifest, checksum, schema/version, timestamp | Quarterly isolated restore |
| Tier 2 catalog/data | Included in database policy; daily export validation | Same database schedule unless approved | Independent destination/catalog mapping | Twice yearly |
| Objects/assets | Each release; daily changed-object copy if mutable; periodic full manifest | 35 daily points; 12 monthly release snapshots | Separate failure domain; checksums/count/metadata | Quarterly sample; annual inventory |
| Source/config/releases | Each approved change/release; daily remote protection where supported | 12 months of artifacts proposed; source per policy | Separate access boundary; artifact identity/build inputs | Quarterly clean build |
| Automation | Each workflow change and weekly snapshot | 12 months proposed | Versioned archive without secret values | Quarterly isolated import |
| Incident/backup evidence | Record every operation; daily protected copy | 12 months proposed, subject to law/holds | Restricted independent evidence store | Quarterly retrieval review |
| Secrets | No plaintext general backup; protected manager recovery or re-issuance | Per approved credential lifecycle | Separate administration, encryption and audit | Semiannual tabletop/rotation test |

Retention must respect law, commitments, minimization and deletion. Restore must not silently reinstate valid deletions; define suppression/reconciliation for recovery copies.

## 8. Backup Security

Require encryption in transit/at rest with key recovery separate; separate backup creation/deletion/restoration privileges; least privilege, MFA and audited break-glass access; a copy outside the primary failure domain where lawful/feasible; immutable or delayed-deletion copies for critical data where supported; checksum and restore validation; source-equivalent protection for personal/editorial/financial data; no plaintext credentials in dumps/logs/source archives; and audited expiry, legal hold and deletion across replicas.

RLS/application authorization does not protect backup stores. Backup staff do not receive routine readable user-data access without approved need and audit. Record operator, source, time, copy identity, checksum, encryption/key reference (never key material), destination, retention, verification and restore lineage.

## 9. Disaster Recovery Architecture

| Scenario | Proposed approach | Limits/dependencies | Human decision |
|---|---|---|---|
| Database corruption | Preserve evidence; identify last-good point; restore isolated; validate schema/relationships/ownership; approve cutover. | PITR/export and transaction consistency unknown; restore may reintroduce corruption/deletion. | DBA recommends; Founder accepts loss/cutover. |
| Accidental deletion | Restore narrow scope to separate target, validate and reconcile. | Selective restore may not exist; relationships can break. | Data owner and privacy/security review. |
| Storage loss | Restore bytes/metadata; compare manifest/checksum/catalog links. | Bucket inventory and backup unverified. | Content owner accepts completeness. |
| Provider outage | Use tested portable copy/alternate only if pre-engineered; communicate. | Alternate deployment/DNS/commitment unknown. | Founder accepts cost, consistency and impact. |
| Bad release | Identify artifact/config; rollback after schema compatibility review. | Release inventory and rollback unverified. | Incident/release owner. |
| Infrastructure error | Restore approved config; revalidate identity, access, network and data boundaries. | Deployed config/IaC unknown. | Platform Operations and Security. |
| Compromise | Follow INCIDENT-001; isolate credentials; choose clean point; rotate and validate. | Backups may contain compromise/secrets. | Security Lead and Founder. |
| Regional disruption | Use separately approved region/account copy and rebuild. | Cross-region copy, residency, DNS unknown. | Founder and privacy/legal owner. |
| AI provider outage/change | Pause/degrade generation; preserve outputs; alternate only after quality/security review. | Equivalent output not proven; regeneration differs. | Editorial owner. |
| Automation failure | Isolate workflow; preserve evidence; replay only after idempotency/duplicate review. | Export, queue and replay safety unknown. | Workflow owner. |
| External service loss | Approved manual fallback, alternate or pause; reconcile later. | Contract/support/manual process unknown. | Business owner. |

These are designs, not execution authority. Recovery/failover requires separately approved scope and verified target.

## 10. Restoration Procedures

### 10.1 Preconditions
Require incident/exercise record, scope, owner and explicit approval; source-copy provenance/time/checksum/encryption/retention evidence; isolated destination; qualified operator and independent reviewer; privacy/deletion/residency review; known schema/application/config versions. Do not assume local migrations equal deployed state.

### 10.2 Sequence
1. Preserve relevant evidence.
2. Select and justify recovery point.
3. Restore to isolated target; do not initially overwrite source/production.
4. Verify checksums, counts, schema, constraints, ownership, policies and invariants.
5. Run approved synthetic non-production compatibility checks.
6. Reconcile later events/deletions and external effects; never blindly replay.
7. Obtain cutover approval; record impact, residual loss, rollback and observation period.
8. Verify health, integrity, access and audit before declaring restoration.
9. Link results/actions to incident review.

### 10.3 Component requirements
- **Database:** recovery point/schema provenance, isolated restore, RLS/grants/functions/relationships/count checks.
- **Selective records:** preserve foreign keys, ownership and event order; use full isolated restore if selective recovery breaks invariants.
- **Storage:** restore bytes, metadata, paths, content type/access policy/catalog links; verify checksums.
- **Application:** reviewed source/lockfile/artifact, clean build and compatibility checks.
- **Functions/config:** restore non-secret settings; recover/rotate secrets separately; redeployment needs separate release approval.
- **AI Runtime:** preserve authoritative project/knowledge outputs and metadata; no deterministic regeneration claim.
- **Automation:** isolated import; triggers disabled until separately approved; verify idempotency.

Provider-specific executable instructions require environment identification and separate authorization. No executable recovery command is provided here.

## 11. Backup Validation and Recovery Testing

| Evidence level | Establishes | Does not establish |
|---|---|---|
| Documentary | Policy, schedule record, retention evidence, owner/procedure | Readability, completeness, isolation or restorability |
| Static | Source/config appears to support a method | Effective deployed settings, execution or recovery time |
| Controlled runtime | Authorized synthetic/non-production restore, integrity and measured time | Future production success or untested scenarios |

Future tests: discover/read copies, verify checksums, schema/object completeness, restore isolated, test relational consistency/application compatibility, measure RTO/RPO, review access and preserve evidence. Proposed cadence: monthly integrity/readability, quarterly Tier 1 restore, twice-yearly Tier 2, annual continuity/portability tabletop. All runtime/database/provider tests need separate authorization; none occurred here.

## 12. Business Continuity

Proposed priorities: protect identity/user/editorial/transaction integrity; retain safe read-only approved content; pause generation/automation when persistence or duplicate-effect safety is uncertain; keep people responsible for communication and authorization; reconcile deferred work before resumption.

Potential fallbacks: static status notice, manual publication from verified content, queued-not-sent work, approved support intake. None is confirmed operational. Each needs owner, data handling, duration, reconciliation and exit criteria. Do not promise service or recovery levels before demonstration and approval.

## 13. Roles and Responsibilities

Required functions, not claims of separately staffed roles:

| Role | Responsibility |
|---|---|
| Founder / Strategic Authority | Approves targets, accepted loss/downtime, provider/account change, high-impact restore and readiness. |
| Backup Administrator | Catalog, schedule, integrity, retention and evidence; not sole approver for destructive/high-impact action. |
| Database Administrator | Consistent backup/restore, schema/access/integrity and measurement. |
| Platform Operations | Environment, source/artifact/config recovery, access, deployment and service health. |
| Security Lead | Isolation, least privilege, compromise recovery point, credential rotation and evidence. |
| Application Engineering | Source/artifact/schema compatibility, function recovery and checks. |
| Editorial/Data Owner | Content completeness, publication quality and user impact. |
| Legal/Privacy owner | Retention, deletion, residency, holds and communication. |
| External providers | Documented capabilities only; verify actual account/plan commitments. |

Before adoption, assign primary/deputies, coverage, authority, contacts and unavailable-owner fallback.

## 14. Relationship with INCIDENT-001

BACKUP-001 complements, not replaces, INCIDENT-001. Data integrity, availability or recovery-point incidents trigger assessment. Incident command coordinates evidence; DBA/Platform recommends; Security reviews contamination/access; Founder or formally delegated authority approves high-impact restore/cutover.

Attach copy identity/time/checksum/destination/approver/actions/validation/residual loss to incident evidence under approved controls. Declare restoration only after integrity, authorization, critical workflows, monitoring and rollback criteria pass. Feed findings into targets, scope and exercises. INCIDENT-001 is itself a draft; neither is approved policy.

## 15. Metrics and Operational Indicators

Define after data sources/owners are approved:
- **Backup success/failure:** completed/failed scheduled jobs divided by scheduled/attempted jobs; include late, missing, partial.
- **Backup age:** age of newest verified recovery point, not newest job start.
- **Recovery Point Achievement:** gap between incident point and oldest consistent restored point.
- **Recovery Time Achievement:** approved recovery start to verified service restoration.
- **Restore test success:** tests passing all criteria / completed tests.
- **Integrity validation:** required checks passed / performed.
- **Recovery coverage:** critical components with tested paths / identified critical components.

Report period, denominator, exclusions, clock and evidence link. No historical metrics were measured.

## 16. Provider Independence and Portability

Portability is an objective, not a verified capability. Prefer documented PostgreSQL-compatible exports/schema migrations; export objects with stable IDs, metadata and checksums; preserve source/build inputs, deployment descriptors, function code, non-secret config and artifacts outside the primary account; keep secrets separate and support rotation; export workflow definitions and note provider-specific features; document domains, identity, APIs and manual steps. Evaluate residency, terms, costs, limits and migration time.

Claim portability only after a controlled import/rebuild elsewhere passes integrity and application criteria. No such exercise is verified.

## 17. Implementation Gap Register

Status refers only to reviewed local evidence; NOT VERIFIED does not prove absence in external accounts.

| ID | Component | Current evidence/status | Missing capability and action | Owner | Priority | Closure evidence |
|---|---|---|---|---|---|---|
| BG-01 | Data inventory | Repos reference ai_projects, knowledge_entries, books; migrations define sales/events. PARTIAL | Reconcile live environments/schema/buckets/owners/criticality. | DBA + Data Owner | P0 | Signed inventory with provenance |
| BG-02 | Database backup | Clients/migrations only. NOT VERIFIED | Verify plan, backup/PITR, schedule, retention and isolated copy. | Backup Admin | P0 | Effective settings and catalog |
| BG-03 | Database restore | No restore evidence. NOT VERIFIED | Approve isolated restore and integrity/time evidence. | DBA + Security | P0 | Authorized signed record |
| BG-04 | Object storage | Index mentions Storage; no bucket API/schema in reviewed paths. NOT VERIFIED | Inventory stores, copy data/metadata, test restore. | Platform + Data Owner | P0 | Manifest and sample restore |
| BG-05 | Editorial data | Repositories persist project/knowledge fields. PARTIAL | Define schema, ownership, relations, deletion and invariants. | Data Owner + DBA | P0 | Reconciled schema/checks |
| BG-06 | Source/artifacts | Local source/build scripts. PARTIAL | Verify remote protection, provenance, immutable releases, clean build. | Platform + Engineering | P1 | Clean-room build |
| BG-07 | Secrets/config | Local declarations; values not inspected. NOT VERIFIED | Establish owner, protected recovery/rotation and audit. | Security | P0 | Tabletop/access evidence without values |
| BG-08 | Edge Functions | Source/config exist. PARTIAL | Reconcile deployed inventory, settings, release and rollback. | Platform + Engineering | P1 | Isolated recovery test |
| BG-09 | AI Runtime | Project/knowledge persistence; telemetry console logs. PARTIAL | Define authoritative outputs, metadata, retention and restore. | Runtime Owner + Data Owner | P1 | Synthetic restore checks |
| BG-10 | Automation | n8n architecture reference only. NOT VERIFIED | Inventory workflows, export, separate credentials, test replay safety. | Automation Owner | P1 | Isolated import, triggers disabled |
| BG-11 | RTO/RPO | No approved targets found; §6 proposals. MISSING APPROVAL | Approve/revise targets, loss/downtime and cost. | Founder | P0 | Decision record |
| BG-12 | Privacy/retention | Financial definitions include buyer email/raw events; policy absent. PARTIAL | Approve retention, deletion, hold and residency. | Privacy + Security | P0 | Approved matrix and test |
| BG-13 | Backup security | No controls verified. NOT VERIFIED | Separate credentials, encryption, immutable copy and audit. | Security | P0 | Access/key recovery review |
| BG-14 | Release recovery | Local build scripts; deployment/rollback unverified. NOT VERIFIED | Record release path, approver, artifact and rollback. | Platform | P1 | Non-production rollback |
| BG-15 | Roles/evidence | INCIDENT-001 proposes functions; no roster/store verified. PARTIAL | Assign coverage, authority, evidence location. | Founder | P0 | Roster/tabletop |
| BG-16 | Portability | PostgreSQL references only; no alternate restore. NOT VERIFIED | Authorize export/import and measure time/cost. | Architecture + Platform | P2 | Passing portability evidence |

## 18. Approval and Operational Readiness

| Gate | Required evidence | Status |
|---|---|---|
| Document created | Traceable draft and open assumptions | DRAFT CREATED |
| Architecture reviewed | Database/object/source/automation/provider inventory | NOT COMPLETE |
| Targets approved | RTO/RPO, maximum downtime/loss and cost decision | NOT APPROVED |
| Backup configured | Effective settings, destination, owner, encryption and retention | NOT VERIFIED |
| Integrity validated | Readability/checksum/access evidence | NOT VERIFIED |
| Restoration tested | Isolated restore and application/data validation | NOT TESTED |
| Objectives demonstrated | Measured RTO/RPO | NOT DEMONSTRATED |
| Operational readiness | Named coverage, approved runbooks, exercise and formal approval | NOT APPROVED |

Document creation does not make DREVAIA recoverable, backed up, resilient or operationally ready. This remains a draft until evidence and formal approval satisfy the gates. Runtime restoration, provider configuration, database access, backup execution, deployment and production activity require separate explicit authorization.
