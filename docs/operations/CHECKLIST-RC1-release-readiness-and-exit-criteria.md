# CHECKLIST-RC1 — Release Candidate 1 Readiness and Exit Criteria

## 1. Document Control

| Field | Value |
|---|---|
| Document ID / version | CHECKLIST-RC1 / 0.1 |
| Status | Draft — consolidated evidence assessment; RC1 not approved |
| Repository | D:\drevaia-app\app |
| Owner | Founder / Strategic Authority until a release owner is assigned |
| Scope | Readiness evidence for Release Candidate 1 only |
| Approval required | Founder / Strategic Authority plus assigned Engineering, Security, Operations and business owners |
| Sources | INCIDENT-001; BACKUP-001; SMOKE-TEST-001; DREVAIA OS architecture references and local project configuration |
| Review | Before any RC1 decision and after material changes to evidence or scope |

This checklist consolidates repository and document evidence. It does not authorize implementation, security testing, service startup, database access, provider activity or release operations.

## 2. Purpose and RC1 Definition

RC1 is a controlled release candidate for a defined, versioned build and environment, with the critical user journeys, security boundaries, operational responsibilities and rollback/recovery criteria evidenced and reviewed. RC1 is not a production launch approval.

The decision must separately consider documentation readiness, static verification, functional verification, operational readiness, security approval and final release authorization. Completion of this document is not equivalent to completion of any other gate.

## 3. Scope and Explicit Exclusions

In scope: application and architecture evidence; core user journeys; authentication/authorization; project/knowledge/library workflows; AI Runtime and integrations; testing evidence; observability; incident and recovery readiness; release entry/exit criteria.

Explicitly excluded: payment execution or testing, Mercado Pago security review, production access, database access, Docker, SQL/migrations, deployment, external API calls, and runtime testing. No code or configuration is changed by this assessment.

Required security-workstream states are preserved: Mercado Pago security audit PENDING; Phase A NOT APPROVED / NOT VERIFIED; Phase B NOT AUTHORIZED; Docker NOT AUTHORIZED; runtime validation NOT AUTHORIZED; production operations NOT AUTHORIZED.

## 4. Governing Standards and Source Documents

| Source | Current evidence and relevance | Limitation / inconsistency |
|---|---|---|
| docs/operations/INCIDENT-001-incident-management-and-response-standard.md | Draft standard defines severity, lifecycle, roles, communications, evidence, incident response, gaps and readiness (sections 1–18). | The previously identified BACKUP-001 references are corrected: INCIDENT-001 now identifies BACKUP-001 as a draft and states that active backups, PITR, Storage backups and successful restorations remain unverified (§§1, 3.3, 11, 17). The wording correction is not evidence of backup capability. |
| docs/operations/BACKUP-001-backup-recovery-and-business-continuity-standard.md | Draft defines proposed backup layers, objectives, retention, security, restoration sequence, roles, tests and 16 gaps (sections 1–18). | It explicitly says current backups, PITR, Storage coverage, restoration and RTO/RPO are unverified or unapproved (sections 5–7, 17–18). |
| docs/operations/SMOKE-TEST-001-essential-functional-verification-and-evidence.md | Draft records two local no-emit typechecks as exit 0 and functional journeys as partial/unverified; no E2E tests (sections 5–18). | The duplicate summary wording previously identified has been reconciled. The current §14 summary reports two static-check PASS results, zero E2E PASS, and zero BLOCKED verification IDs in the §15 matrix; database/provider-dependent execution was not attempted. No test result was added or changed. |
| drevaia-os/docs/00_INDEX.md | Status ACTIVE; identifies DREVAIA OS layers and names Supabase, Storage, n8n and OpenAI. | Architecture index does not establish deployed services or controls. |
| drevaia-os/docs/foundation/DREVAIA_CORE.md | Status Draft; states AI is a tool and purpose should survive technology change. | Draft status means it is not an approved release control. |
| package.json and local source/config | Defines local scripts, frontend routes, repositories, Edge Function source and local Supabase declarations. | Local files do not prove deployment, provider state, effective authorization or runtime behavior. |

Preserve, without simplifying or redefining, the Canon principles: Technology Agnostic, Provider Agnostic, AI Agnostic, Framework Independent, Enterprise Scalability, DDD, Clean Architecture, Hexagonal Architecture, Event-Driven Architecture, CQRS compatibility, AI Runtime compatibility, security, privacy, observability, auditability and resilience. This checklist does not approve or amend the Canon.

## 5. Architecture Readiness

| Criterion ID | Area | Required condition | Evidence source | Status | Remaining gap | Required action | Dependency / approval |
|---|---|---|---|---|---|---|---|
| ARC-01 | Architecture | RC1 architecture and boundaries are documented and consistent with the Canon. | DREVAIA OS index; DREVAIA Core (Draft); SMOKE-TEST-001 §4 | PARTIAL | Index is architectural context; Core is Draft; no deployment/topology inventory. | Have architecture owner confirm RC1 scope and actual component boundaries without redefining Canon. | Founder/architecture review |
| ARC-02 | Frontend/backend boundary | Release build and backend dependencies are identified for the exact candidate. | src/main.tsx, src/App.tsx, router, Supabase and Edge Function source; package.json | PARTIAL | Runtime endpoints, deployed versions and environment mapping not verified. | Create an RC1 component/version inventory and correlate each dependency to the candidate. | Release owner; configuration evidence |
| ARC-03 | Build identity | Candidate artifact is reproducible and uniquely identified. | package.json:6–10; SMOKE-TEST-001 §14 records typechecks only | NOT VERIFIED | No release artifact, provenance, build checksum or clean build evidence in these sources. | Define candidate commit/build identity and produce approved build provenance. | Build/release process; separate build authorization if needed |
| ARC-04 | Architecture/document consistency | Referenced standards reflect current document state. | INCIDENT-001:14, 58, 188, 246, 342; SMOKE-TEST-001 §14; WS-02 reconciliation | PARTIAL | The two previously identified source-text discrepancies have been corrected and the checklist/roadmap references reconciled in this revision; broader document consistency and approval remain outside this targeted correction. | Record the controlled reference correction; keep operational and technical criteria open absent their own evidence. | Document-owner review; no operational approval implied |

## 6. Essential Functional Readiness

| Criterion ID | Area | Required condition | Evidence source | Status | Remaining gap | Required action | Dependency / approval |
|---|---|---|---|---|---|---|---|
| FUN-01 | Startup/navigation | Exact RC1 candidate starts and essential routes render and navigate correctly. | SMOKE-TEST-001 §§5–6; routes.tsx | NOT VERIFIED | No browser/server journey was run. | Execute approved local browser smoke on identified candidate and preserve screenshots/logs without user data. | Safe local configuration and test-owner authorization |
| FUN-02 | Authentication | Sign-up/sign-in/session restore/callback/sign-out and failure states behave as expected. | SMOKE-TEST-001 §7; useAuth.tsx and auth service | PARTIAL | Source exists; no account/session/OAuth/policy test. | Use synthetic identities in an approved isolated auth environment; verify access and failure states. | Isolated Supabase/auth environment; authorization |
| FUN-03 | Projects | Create, retrieve, update and favorite project flows persist consistent owner-linked data. | SMOKE-TEST-001 §8; AIProjectsRepository | PARTIAL | Static repository methods only; no database/RLS/consistency check. | Test CRUD and ownership boundaries with synthetic records and cleanup/reset plan. | Isolated DB; separate approval |
| FUN-04 | Knowledge | Knowledge records persist and retrieve against the intended parent project. | SMOKE-TEST-001 §8; KnowledgeRepository; AIStudioService | PARTIAL | Project save and knowledge save are separate calls; transaction/partial-failure behavior unverified. | Verify successful association and failure recovery without production data. | Isolated DB; approved test design |
| FUN-05 | Library/ebook | Catalog loads, empty/error states are visible, and ebook access matches approved product behavior. | SMOKE-TEST-001 §§5, 8; LibraryPage; functions/ebook.ts | PARTIAL | Query and redirect source exist; no browser, database, entitlement or delivery verification. | Test public catalog and non-payment-dependent access paths; retain payment boundary. | Isolated backend; product owner |
| FUN-06 | Error behavior | Essential failures produce safe, user-visible states and do not silently corrupt work. | SMOKE-TEST-001 §§6, 8, 13, 15 | PARTIAL | No failure injection; no global ErrorBoundary found by source search. | Exercise controlled local failures and record UI/data outcome. | Local test harness; Engineering approval |
| FUN-07 | Critical journey acceptance | Each RC1-critical user journey has an expected result, executed evidence and owner. | SMOKE-TEST-001 §5, J-01–J-09 | NOT VERIFIED | No end-to-end journey passed. | Establish and execute the minimal critical journey suite; do not infer from typecheck. | Test owner and isolated services |

## 7. Authentication and Security Readiness

| Criterion ID | Area | Required condition | Evidence source | Status | Remaining gap | Required action | Dependency / approval |
|---|---|---|---|---|---|---|---|
| SEC-01 | Authentication | Session and identity behavior is verified for approved test cases. | SMOKE-TEST-001 §7 | PARTIAL | Source-level Supabase Auth integration only. | Run synthetic auth tests in isolated environment and retain results. | Auth environment; explicit authorization |
| SEC-02 | Authorization | Protected operations enforce server-side ownership, RLS and least privilege. | SMOKE-TEST-001 §7, §10; local repositories/config | NOT VERIFIED | No live schema/policy or cross-user test; local settings are not deployed evidence. | Review effective policies and test two synthetic principals in an approved environment. | Security approval and isolated database |
| SEC-03 | Secret/configuration handling | Runtime secrets are protected, correctly configured and recoverable by approved procedure. | INCIDENT-001 §3; BACKUP-001 §§5, 8, 17; SMOKE-TEST-001 §10 | NOT VERIFIED | No secret-manager/config evidence was reviewed; values were intentionally not inspected. | Provide redacted configuration inventory and secret custody/recovery evidence, never secret values. | Security/Operations owner |
| SEC-04 | Privacy/data handling | Logs, analytics and stored records have approved minimization, retention and access controls. | INCIDENT-001 §8, IR-06; BACKUP-001 §§4, 7–8; SMOKE-TEST-001 §13 | PARTIAL | Policies and effective retention/access are not verified. | Obtain privacy/security review and verify redacted synthetic event behavior. | Security and privacy approval |
| SEC-05 | Security sign-off | Required application/security review is complete for the exact candidate. | No RC1 security approval evidence in three mandatory documents | NOT APPROVED | No sign-off record or candidate-specific security acceptance. | Obtain explicit security approval; do not treat this checklist as an audit. | Designated Security Lead and Founder |

## 8. Incident Management Readiness

| Criterion ID | Area | Required condition | Evidence source | Status | Remaining gap | Required action | Dependency / approval |
|---|---|---|---|---|---|---|---|
| INC-01 | Standard | Incident policy has an approved owner/version and adoption record. | INCIDENT-001 §1 and §18 | NOT APPROVED | Document remains Draft; operational owner pending. | Assign owner and obtain formal approval. | Founder / Strategic Authority |
| INC-02 | Classification/lifecycle | Severity levels, intake, containment, escalation and closure are usable by assigned responders. | INCIDENT-001 §§4–6 | PARTIAL | Lifecycle is documented, but actual channels, rota and exercises are not evidenced. | Name responders and run a tabletop with recorded actions. | Staff/coverage and Founder approval |
| INC-03 | Detection/response | Deployed monitoring, alert ownership, response channels and evidence collection are verified. | INCIDENT-001 §§8–12 and IR-01–IR-11 | NOT VERIFIED | Source instrumentation does not prove active alerts, retention or response. | Verify operational configuration and perform an approved synthetic alert/tabletop. | Platform/Security access; authorization |
| INC-04 | Recovery coordination | Incident response references current recovery standard and tested procedure. | INCIDENT-001 §§1, 9.3, 11, 17; BACKUP-001 §§1, 6, 10–11, 18 | PARTIAL | INCIDENT-001 now correctly identifies BACKUP-001 as a draft; no restore has been tested and operational recovery remains unverified. | Retain the corrected reference; verify the recovery path before operational adoption. | Document-owner review; separately authorized restore test |

## 9. Backup, Recovery and Continuity Readiness

| Criterion ID | Area | Required condition | Evidence source | Status | Remaining gap | Required action | Dependency / approval |
|---|---|---|---|---|---|---|---|
| BCK-01 | Backup coverage | Critical database, object, source, config and automation data have effective protected copies. | BACKUP-001 §§3, 5, 17 (BG-01–BG-10) | NOT VERIFIED | No active backup configuration or complete inventory demonstrated. | Reconcile real environment inventory and collect approved, redacted evidence of effective settings. | Backup/DB/Platform owners; operational access approval |
| BCK-02 | Restore | Critical data and service can be restored to isolated target with integrity evidence. | BACKUP-001 §§10–11, 18 | NOT VERIFIED | No restore executed or demonstrated. | Approve and perform an isolated synthetic/non-production restore; record measurements. | Separate explicit runtime/database authorization |
| BCK-03 | RTO/RPO | Business-approved objectives and maximum tolerable downtime/data loss are set per tier. | BACKUP-001 §6, BG-11, §18 | NOT APPROVED | 4h/15m, 8h/24h, and 72h/24h are proposals only. | Approve, revise or reject targets with cost/impact rationale. | Founder / Strategic Authority |
| BCK-04 | Retention/privacy | Backup retention, deletion propagation, legal hold and residency are approved. | BACKUP-001 §§7–8, BG-12 | NOT VERIFIED | Proposed periods only; no legal/privacy approval or deletion test. | Approve retention matrix and test deletion suppression in isolated environment. | Legal/privacy and Security approval |
| BCK-05 | Business continuity | Degraded-mode options, owners, communications and exit criteria are workable. | BACKUP-001 §12; INCIDENT-001 §10 | PARTIAL | Fallbacks are proposals; no staffed process or exercise. | Select critical fallback and validate through a tabletop. | Business owner and Founder |

## 10. AI Runtime and Integration Readiness

| Criterion ID | Area | Required condition | Evidence source | Status | Remaining gap | Required action | Dependency / approval |
|---|---|---|---|---|---|---|---|
| INT-01 | AI Runtime | Exact deployed Runtime and workflow produce expected result, status and safe failure behavior. | SMOKE-TEST-001 §9; local AI Runtime and supabase/config.toml | NOT VERIFIED | No function execution/provider call; deployment unknown. | Validate with mocks or approved non-production path, including failure states and output persistence. | Isolated runtime; no real credits absent separate approval |
| INT-02 | Supabase/Edge Functions | Deployed function versions, auth settings, backend access and dependencies match candidate. | SMOKE-TEST-001 §10; supabase/config.toml | NOT VERIFIED | Local declarations only; no deployed inventory/schema or effective policy. | Reconcile candidate to approved non-production environment evidence. | Platform/Security authorization |
| INT-03 | Newsletter/email | Subscription flow and delivery/error path meet expected behavior without data leakage. | SMOKE-TEST-001 §11; subscribe and newsletter source | NOT VERIFIED | Brevo path not called; credentials/provider status unknown. | Mock provider or use separately approved test tenant; inspect redacted outcomes. | Provider sandbox or mock; approval |
| INT-04 | Automation | Active workflows, ownership, stop/retry/idempotency and recovery are documented and tested. | INCIDENT-001 IR-07; BACKUP-001 BG-10; DREVAIA OS index | NOT VERIFIED | n8n reference is not proof of deployment or workflow export. | Inventory workflows and verify one safe isolated failure/replay path. | Automation owner; isolated environment approval |
| INT-05 | External dependency policy | RC1 has an approved dependency inventory and degraded-mode behavior. | INCIDENT-001 §§3, 9; BACKUP-001 §§9, 12; SMOKE-TEST-001 §16 | PARTIAL | Provider contracts, support, health and fallback are unknown. | Record critical dependencies and approved user-safe fallback per service. | Business/Platform owner |

## 11. Testing and Evidence Readiness

| Criterion ID | Area | Required condition | Evidence source | Status | Remaining gap | Required action | Dependency / approval |
|---|---|---|---|---|---|---|---|
| TST-01 | Static validation | Candidate source passes reproducible no-emit checks. | SMOKE-TEST-001 §14, lines 103–110 | VERIFIED | Evidence is limited to app/Vite TypeScript projects. | Repeat for final candidate and archive exact command/version/output. | Release candidate identity |
| TST-02 | Unit/integration tests | Relevant test suites are identified, safe and executed with recorded results. | package.json:6–10; SMOKE-TEST-001 §14 | PARTIAL | No package test script; contract suite not a workflow suite; payment test excluded. | Identify applicable tests; review effects before execution; run only separately authorized safe tests. | Test owner; dependency review |
| TST-03 | Functional/E2E | Critical journeys pass on the exact RC1 candidate. | SMOKE-TEST-001 §§5–8, 14–17 | NOT VERIFIED | Zero end-to-end journeys executed. | Execute approved isolated journey suite with expected outcomes and failure cases. | Browser/backend test environment and authorization |
| TST-04 | Evidence reproducibility | Each result is linked to candidate identity, command/method, date, output, limitations and reviewer. | SMOKE-TEST-001 §14; this checklist | PARTIAL | The summary wording is reconciled, but the typecheck record still lacks candidate/build identity, runtime environment, reviewer, and a complete candidate-linked evidence bundle. | Capture a complete evidence bundle for the identified candidate. | Document owner; candidate/build ID |
| TST-05 | Failure-state testing | Auth, database, Runtime and integration failures are safely surfaced and do not corrupt state. | SMOKE-TEST-001 §§6–13, ST-02–ST-07 | NOT VERIFIED | No failure injection or recovery behavior exercised. | Test controlled failures with synthetic data and capture user-visible/recorded outcomes. | Isolated services, explicit authorization |

## 12. Observability and Operational Readiness

| Criterion ID | Area | Required condition | Evidence source | Status | Remaining gap | Required action | Dependency / approval |
|---|---|---|---|---|---|---|---|
| OPS-01 | Error reporting | Deployed error reporting receives a controlled event and has an accountable alert recipient. | INCIDENT-001 IR-01–IR-06; SMOKE-TEST-001 §13 | NOT VERIFIED | Sentry/PostHog source code only; live event, alert, privacy and access unknown. | Verify redacted event/alert path in authorized non-production environment. | Platform/Security authorization |
| OPS-02 | Runtime telemetry | Execution identity/status/errors are durably recorded with approved retention/redaction. | RuntimeTelemetry source; INCIDENT-001 IR-05; SMOKE-TEST-001 §9 | PARTIAL | Current implementation logs to console; durable sink/retention unverified. | Approve event schema and validate a synthetic execution record. | Runtime and Security owners |
| OPS-03 | Incident staffing/evidence | Named primary/deputy, communication channel, evidence location and authority exist. | INCIDENT-001 §§7, 10, 12, 18; IR-10–IR-11 | NOT APPROVED | Roles are proposed; roster, rota and evidence repository unverified. | Assign owners and approve access/retention. | Founder and Security Lead |
| OPS-04 | Release/rollback | Candidate artifact, deployed version, approver and rollback route are traceable and rehearsed. | INCIDENT-001 IR-09; BACKUP-001 BG-06/BG-14 | NOT VERIFIED | No deployment inventory, rollback proof or pipeline evidence. | Document current release mechanism and conduct separately approved non-production rollback. | Release owner; approval |

## 13. Payment Security Dependency and Exclusion

| Criterion ID | Area | Required condition | Evidence source | Status | Remaining gap | Required action | Dependency / approval |
|---|---|---|---|---|---|---|---|
| PAY-01 | Payment security | Separate payment security audit is complete and approved before payment-dependent RC1 claims. | SMOKE-TEST-001 §12; task authorization boundary | EXCLUDED | Mercado Pago security audit remains PENDING; no payment conclusions are made here. | Complete only through its independent authorization/workstream. | Separate founder authorization |
| PAY-02 | Phase A | Phase A status is explicitly retained as NOT APPROVED / NOT VERIFIED. | Current payment workstream status supplied in governing task | NOT APPROVED | No change authorized by this checklist. | Keep blocked until separate independent approval. | Separate authorization |
| PAY-03 | Phase B | Phase B remains NOT AUTHORIZED. | Governing payment-workstream boundary | NOT APPROVED | No Phase B activity permitted here. | Obtain separate explicit authorization before any future Phase B. | Founder authorization |
| PAY-04 | Docker | Docker execution remains NOT AUTHORIZED. | Governing payment-workstream boundary | EXCLUDED | No runtime sandbox activity within RC1 checklist. | Do not execute Docker under this document. | Separate authorization |
| PAY-05 | Runtime validation | Payment-security runtime validation remains NOT AUTHORIZED. | Governing payment-workstream boundary | EXCLUDED | No payment RPC, provider or container validation here. | Maintain the separate gate. | Separate authorization |
| PAY-06 | Production operations | Production access/operations remain NOT AUTHORIZED. | This task’s restrictions | EXCLUDED | No live configuration or release state established. | Preserve restriction; only separately approved release process may change it. | Founder authorization |

## 14. Consolidated Findings and Risk Register

| Risk ID | Finding | Severity to RC1 | Evidence/status | Required disposition |
|---|---|---|---|---|
| RC1-R01 | No critical end-to-end user journey executed | Critical | SMOKE-TEST-001 §§5–8, 14–17 | Block functional readiness until minimum approved journey set passes |
| RC1-R02 | No effective auth/RLS/ownership validation | Critical | SMOKE-TEST-001 §7; local source only | Block protected-data acceptance pending isolated synthetic tests |
| RC1-R03 | Backup and restore capability not demonstrated | Critical | BACKUP-001 §§5–7, 10–11, 18 | Block operational readiness pending verified copy and isolated restore |
| RC1-R04 | Proposed RTO/RPO lack approval | High | BACKUP-001 §6 and BG-11 | Founder decision before service-level claims |
| RC1-R05 | Incident standard is Draft and has no staffed operating model | High | INCIDENT-001 §§1, 7, 18 | Assign roles/coverage and approve a tabletop-tested process |
| RC1-R06 | Historical finding: INCIDENT-001 BACKUP-001 references were stale — corrected | Medium | INCIDENT-001 §§1, 3.3, 11, 17 now identify BACKUP-001 as a draft; this checklist and the closure plan now reflect that wording. | Documentary discrepancy reconciled in WS-02; active backup and restore capability remain unverified. |
| RC1-R07 | Historical finding: SMOKE-TEST-001 summary wording differed — reconciled | Medium | SMOKE-TEST-001 §14 now has one summary; the §15 matrix contains no BLOCKED result IDs and database/provider-dependent execution was not attempted. | Documentary discrepancy reconciled in WS-02; test execution evidence and E2E coverage remain limited as recorded. |
| RC1-R08 | Runtime telemetry/deployed integrations unverified | High | SMOKE-TEST-001 §§9–13; INCIDENT-001 IR-01–IR-07 | Verify safe failure visibility, retention and alert ownership |
| RC1-R09 | Release artifact/rollback identity not established | High | INCIDENT-001 IR-09; BACKUP-001 BG-06/BG-14 | Define candidate artifact and prove non-production rollback |
| RC1-R10 | Payment security remains a separate unresolved dependency | Critical for payment-dependent release scope | PAY-01 EXCLUDED; audit PENDING | Do not include payment-dependent release claims until separately approved |

No new feature or product scope is proposed. Findings are prioritization of existing gaps.

## 15. RC1 Entry Criteria

Entry to a controlled RC1 test cycle requires each gate below. Entry is not a release authorization.

| Criterion ID | Area | Required condition | Evidence | Status | Gap/action | Dependency | Approval |
|---|---|---|---|---|---|---|---|
| ENT-01 | RC1 entry | Candidate scope, version/build identity and test owner are recorded. | No candidate identity/owner in mandatory reports. | NOT VERIFIED | Record exact candidate and accountable owners. | Release inventory | Founder/release owner |
| ENT-02 | RC1 entry | Test environment is isolated, synthetic and approved; external side effects are disabled or mocked. | SMOKE-TEST-001 §16 says such boundary remains future work. | BLOCKED | Establish and validate environment before execution. | Environment and explicit authorization | Security/test owner |
| ENT-03 | RC1 entry | Required policies and decision owners are approved or explicitly accepted. | INCIDENT-001/BACKUP-001 are Draft. | NOT APPROVED | Approve standards and assign roles or record accepted exception. | Founder/Security/Operations | Founder |
| ENT-04 | RC1 entry | Known critical blockers are resolved or formally excluded from candidate scope with approved rationale. | RC1-R01–R05 and PAY-01. | NOT APPROVED | Resolve core functional, security and recovery evidence; keep payments excluded unless separate approval. | Dependencies in risk register | Founder and domain owners |

## 16. RC1 Exit Criteria

RC1 may be recommended for a release decision only when all applicable critical gates are VERIFIED and every residual risk has a named owner, rationale and explicit acceptance. “Not applicable” requires justification. This table is not permission to execute the work.

| Criterion ID | Area | Required condition | Evidence | Current status | Remaining gap / action | Dependency | Approval |
|---|---|---|---|---|---|---|---|
| EXIT-01 | RC1 exit | Exact candidate passes approved critical user journeys, including failure states. | SMOKE-TEST-001 has no E2E evidence. | NOT VERIFIED | Execute isolated suite and preserve outputs. | ENT-02, TST-03/TST-05 | Engineering/test owner |
| EXIT-02 | RC1 exit | Authentication, authorization, ownership and data integrity meet approved criteria. | Static auth/repository evidence only. | NOT VERIFIED | Synthetic cross-user and persistence validation. | SEC-01/02; isolated backend | Security and Data owner |
| EXIT-03 | RC1 exit | Backup coverage, restore integrity and approved RTO/RPO are demonstrated. | BACKUP-001 proposals; no restore proof. | NOT VERIFIED | Configure/verify copies and perform authorized isolated restore; approve targets. | BCK-01–05 | Founder, DBA, Security |
| EXIT-04 | RC1 exit | Incident roles, detection, evidence and escalation have been approved and exercised. | INCIDENT-001 Draft, no roster/test. | NOT APPROVED | Assign owners and complete tabletop/alert exercise. | INC-01–03; OPS-01/03 | Founder/Security |
| EXIT-05 | RC1 exit | Deployed integration/runtime configuration and failure visibility are verified for RC1. | Local code/config only. | NOT VERIFIED | Reconcile deployed versions and test approved non-production path. | INT-01–05, OPS-01/02 | Platform/Runtime owners |
| EXIT-06 | RC1 exit | Release artifact, change approval and rollback are traceable. | No artifact/deployment evidence. | NOT VERIFIED | Establish identity and prove rollback in non-production. | ARC-03, OPS-04 | Release owner |
| EXIT-07 | RC1 exit | Security and privacy approvals are recorded for candidate scope. | No candidate-specific sign-off; payment audit pending/excluded. | NOT APPROVED | Obtain approvals; explicitly exclude or separately clear payment-dependent journeys. | SEC-03–05; PAY-01 | Founder/Security/Privacy |
| EXIT-08 | RC1 exit | All P0/P1 risks are closed or explicitly accepted by authorized owner. | Risk register RC1-R01–R10. | NOT APPROVED | Resolve or record risk acceptance with owner/date/evidence. | Risk register | Founder and affected owner |
| EXIT-09 | RC1 exit | Final release authorization is explicit and linked to exact candidate. | No release decision supplied. | NOT APPROVED | Obtain a separate documented release decision after evidence review. | EXIT-01–08 | Founder / Strategic Authority |

## 17. Final Readiness Assessment

### Decision matrix

| Readiness dimension | Status | Basis |
|---|---|---|
| Documentation readiness | PARTIAL | Operational standards remain Draft. The two identified wording inconsistencies have been reconciled; this does not approve the standards or establish operational controls. |
| Static technical verification | PARTIAL | Two TypeScript no-emit checks are recorded PASS in SMOKE-TEST-001; this is narrow source validation. |
| Functional verification | NOT VERIFIED | No end-to-end user journey was executed; no functional PASS is claimed. |
| Operational readiness | NOT VERIFIED | No staffed incident process, live alert evidence, backup configuration or restoration demonstration. |
| Security approval | NOT APPROVED | Auth/RLS/runtime not tested; required approvals absent; payment audit remains pending and excluded. |
| Final release authorization | NOT APPROVED | No evidence-based release decision exists for an identified candidate. |

**Overall: NOT READY FOR RC1 RELEASE AUTHORIZATION.** Static typechecks are not workflow verification. Proposed RTO/RPO are not approved objectives. Backup/restore is not demonstrated. A pending security audit is not a passed control. No production-readiness claim is made.

Minimum priority actions: (1) assign owners; (2) identify the exact candidate and safe isolated synthetic test environment; (3) execute the smallest critical user journey/auth/data-integrity suite; (4) demonstrate an authorized isolated restore and obtain RTO/RPO decisions; (5) approve and exercise incident/alert roles; (6) complete candidate security/privacy sign-off and separately resolve or exclude payment scope; (7) obtain explicit final release decision.

## 18. Approval, Ownership and Next Actions

| Action ID | Action | Owner | Required evidence | Approval/dependency |
|---|---|---|---|---|
| ACT-01 | Record the WS-02 reconciliation of checklist/roadmap references to the corrected INCIDENT-001 and SMOKE-TEST-001 text. | Document owners | Current references align on the two identified issues; all 58 criterion IDs/statuses and historical-versus-current evidence distinctions are preserved. | Document-owner review; this action does not waive technical gates |
| ACT-02 | Name release/test, security, database, platform, incident and backup owners/deputies. | Founder | Approved role/authority roster | Founder approval |
| ACT-03 | Identify candidate artifact and isolated synthetic test boundary. | Release + Security | Candidate identity, environment provenance and safe side-effect controls | Separate test authorization |
| ACT-04 | Run approved essential user journeys and capture objective results. | Test + Engineering | Traceable run evidence with failures and limitations | Isolated setup; service/network authorization as required |
| ACT-05 | Verify effective auth/RLS/data integrity and backend/runtime dependencies in approved isolation. | Security + DBA + Runtime owner | Synthetic tests and redacted configuration evidence | Separate explicit authorization |
| ACT-06 | Approve recovery targets and perform isolated backup/restore exercise. | Founder + DBA + Backup owner | Decision record and measured restore evidence | Separate runtime/database authorization |
| ACT-07 | Close or formally accept P0/P1 risks, including separate payment dependency. | Founder + domain owners | Risk disposition and required audit approvals | Payment workstream remains separately controlled |
| ACT-08 | Make final RC1 decision for exact candidate. | Founder / Strategic Authority | Review of all EXIT criteria and residual risk | Separate explicit release authorization |

No criterion in this checklist authorizes code changes, database or Docker operations, security testing, provider calls, runtime testing, production activity, payment activity or deployment. Status changes require new evidence and approval; this document alone cannot change them.
