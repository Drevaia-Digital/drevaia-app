# RC1-CLOSURE-PLAN — Consolidated Remediation and Evidence Roadmap

## 1. Document Control

| Field | Value |
|---|---|
| ID / version | RC1-CLOSURE-PLAN / 0.1 |
| Status | Draft roadmap; no remediation or release authorization |
| Repository | DREVAIA app local checkout |
| Owner | Founder / Strategic Authority pending assignment |
| Scope | Closure planning for RC1 readiness evidence |
| Approval | Founder and designated functional owners; roles below are proposed only |
| Sources | INCIDENT-001, BACKUP-001, SMOKE-TEST-001, CHECKLIST-RC1, architecture references |
| Review point | Before any RC1 closure decision |

This plan does not implement remediation, authorize operational activity, or declare RC1 ready.

## 2. Executive Summary

CHECKLIST-RC1 contains 58 criteria. This plan preserves all 58 identifiers and maps each to a source, gap, action, evidence/closure condition, dependency, proposed role, approval, priority and current status.

Current evidence is insufficient for an RC1 decision: only two no-emit TypeScript checks are documented as passing; no end-to-end journey passed; effective authorization, deployed runtime, backup/restore, incident operations and release rollback remain unverified or unapproved. The overall status remains NOT APPROVED.

The two identified wording inconsistencies have been reconciled in the source documents and this checklist/roadmap; the remaining closure path is to identify the exact candidate and owners; establish an approved isolated synthetic test boundary; test essential journeys and authorization; verify recovery and approve RTO/RPO; approve and exercise incident/operational controls; establish artifact/rollback traceability; then collect approvals and make a separate go/no-go decision.

## 3. Purpose and Scope

Transform the operational standards, functional evidence report and readiness checklist into a dependency-aware closure roadmap. Scope is documentation and repository inspection only. No feature work, code/configuration changes, execution of remediation, security audit, database/provider access, payments, deployment or release operation is authorized.

Closure is evidence-based: the condition must be met, evidence must exist, dependencies must be satisfied, and required approval must be recorded. A proposed design or created document does not close an operational capability.

## 4. Source Documents and Traceability Rules

| Source | Reviewed content and use | Current limitation |
|---|---|---|
| docs/operations/INCIDENT-001-incident-management-and-response-standard.md | Actual current draft, including classifications, lifecycle, roles, evidence, response, gaps and readiness. | Its identified references now correctly describe BACKUP-001 as a draft; active backups, PITR, Storage backups, restoration and RTO/RPO remain unverified or unapproved. |
| docs/operations/BACKUP-001-backup-recovery-and-business-continuity-standard.md | Actual current draft, including data inventory, proposed backup/recovery design, targets, retention, controls, tests and 16 gaps. | No effective backup, restore or approved target is evidenced. |
| docs/operations/SMOKE-TEST-001-essential-functional-verification-and-evidence.md | Actual current draft, journey matrix, two typechecks, limitations, defect register and RC1 assessment. | The duplicate summary wording has been reconciled: §14 distinguishes zero BLOCKED matrix IDs from database/provider-dependent activity that was not attempted; no new test result was added. |
| docs/operations/CHECKLIST-RC1-release-readiness-and-exit-criteria.md | Actual current 18-section checklist and all 58 criterion rows, including entry/exit gates. | Draft assessment; not a release approval. |
| drevaia-os/docs/00_INDEX.md; drevaia-os/docs/foundation/DREVAIA_CORE.md | Architecture context: index ACTIVE; Core Draft. | Not proof of deployment or approved operational controls. |
| package.json and local configuration/source cited by the four reports | Static application/test/runtime dependency evidence. | Local source/config does not establish deployed state or effective permissions. |

Abbreviations in the traceability matrix: CK = CHECKLIST-RC1; SM = SMOKE-TEST-001; IN = INCIDENT-001; BK = BACKUP-001. These refer to the exact files above. Every original criterion ID is retained exactly; overlapping criteria remain separate and cross-reference shared actions rather than being merged or closed.

The previously identified source-document wording inconsistencies have been corrected and the corresponding checklist/roadmap references are reconciled in WS-02. INCIDENT-001 now identifies BACKUP-001 as a draft without claiming operational recovery. SMOKE-TEST-001 now has one summary that reports the recorded typecheck results, zero BLOCKED matrix IDs, and the fact that database/provider-dependent execution was not attempted. No tests were rerun and no technical evidence or criterion status changed.

## 5. Consolidated Current-State Assessment

| Dimension | Current status | Evidence-based position |
|---|---|---|
| Documentation | PARTIAL | The operational standards and evidence report remain Drafts. The two identified wording inconsistencies have been reconciled; document approval and operational evidence remain open. |
| Static validation | PARTIAL | SMOKE-TEST-001 records two TypeScript no-emit checks at exit 0; this is not functional proof. |
| Functional workflows | NOT VERIFIED | No critical end-to-end journey was executed. |
| Authentication/authorization | PARTIAL / NOT VERIFIED | Client and page-level source exists; effective RLS, ownership and cross-user behavior were not tested. |
| AI Runtime/integrations | NOT VERIFIED | Local code/config only; no provider/function execution or deployed-state evidence. |
| Incident operations | NOT APPROVED / NOT VERIFIED | Standard is Draft; staffed roles, alert path and exercise are not demonstrated. |
| Backup/recovery | NOT VERIFIED / NOT APPROVED | BACKUP-001 is a design draft; no configured copies, restore, or approved RTO/RPO demonstrated. |
| Release/rollback | NOT VERIFIED | Exact artifact, deployment correlation and rollback rehearsal are not evidenced. |
| Payment security | EXCLUDED / PENDING | Separate workstream remains pending; not reviewed or executed by this plan. |

## 6. Workstream 01 — Documentation Consistency

**Objective:** establish one controlled source of truth without altering source documents in this task.

- **A01:** the two source-document wording corrections and their checklist/roadmap references have been reconciled in WS-02. This closes only that documentary consistency task; it does not change criterion statuses or provide technical, runtime, database, or E2E evidence.
- Record owners, version/date, approval status and relationships among the four operational documents.
- Ensure statuses remain accurate: BACKUP-001 and INCIDENT-001 are Draft; the Smoke report is a Draft evidence report; CHECKLIST-RC1 is not release authorization.

**Closure evidence:** approved revised documents or a documented decision to retain an inconsistency with owner/rationale; one reconciled result summary tied to source execution records. **Dependency:** document-owner review. **Approval:** Founder/document owners.

## 7. Workstream 02 — Essential Functional Verification

**Objective:** obtain actual evidence for the smallest critical non-payment user journey set.

- **A06:** identify candidate and execute browser navigation/startup checks in an approved local/isolated setup.
- **A09:** verify project and knowledge save/retrieve, including partial failure and parent linkage.
- **A10:** verify catalog, library and non-payment-dependent ebook behavior; keep purchase/fulfillment outside this workstream.
- **A11:** exercise safe visible error states and confirm no silent data corruption.
- Capture expected behavior, method, actual output, candidate identity, limitations, defect link and reviewer for each journey.

**Closure evidence:** critical journeys pass on the exact identified candidate; failures are recorded, corrected only under later authorization, and retested. **Dependencies:** A03–A05, approved synthetic data and test boundary. **Approval:** test owner and relevant product/engineering owner.

## 8. Workstream 03 — Authentication and Authorization

- **A07:** verify sign-up/sign-in/session restore/callback/sign-out and failure behavior with synthetic identities.
- **A08:** verify effective authorization, ownership boundaries, access-denial outcomes and RLS using independent synthetic principals in an approved isolated environment.
- **A25:** obtain candidate-specific security/privacy review after evidence is available.

No production account, customer data, live database or secrets may be used. Static source checks do not close these criteria.

**Closure evidence:** repeatable synthetic results, redacted effective-policy evidence, denial results, and reviewer approval. **Dependencies:** A04–A05 and approved isolated auth/database setup. **Approval:** Security Lead, data owner and Founder as applicable.

## 9. Workstream 04 — AI Runtime and Integrations

- **A12–A13:** validate the candidate Runtime/workflow, failure state, output persistence, deployed function identity and auth configuration using mocks or approved non-production facilities.
- **A14–A16:** verify newsletter behavior without live side effects, inventory automation/workflow ownership and replay safety, and document external dependencies/degraded modes.
- **A22:** verify error/telemetry signals and alert ownership; do not treat console logging or client analytics source as deployed incident observability.

No external API calls are authorized by this plan. No real AI credits may be used without separate approval.

**Closure evidence:** controlled synthetic/mocked results, environment/version traceability, redacted configuration, failure behavior and owner review. **Dependencies:** A03–A05; external-call mocks or separately approved test provider. **Approval:** Runtime, Platform, Security and business owners as appropriate.

## 10. Workstream 05 — Backup and Recovery

- **A17:** inventory actual data stores and collect approved, redacted evidence of effective backup configuration, destinations, retention and access boundaries.
- **A19:** Founder decides proposed RTO/RPO and maximum tolerable downtime/data loss; proposals in BACKUP-001 remain unapproved until then.
- **A18:** only after separate authorization, conduct an isolated restore using synthetic/non-production scope, validate data/schema/object integrity, and measure recovery.
- **A20:** approve retention, deletion propagation, privacy, residency and legal-hold rules.
- Preserve unknowns for Storage buckets, provider plan, PITR, object coverage and portability.

No backup or restore command is authorized or executed by this plan. **Closure evidence:** verified effective settings, copy integrity and isolated restore report, approved targets and privacy controls. **Dependencies:** inventory, A04/A05 and target acceptance. **Approval:** Founder, DBA, Security and legal/privacy owner.

## 11. Workstream 06 — Incident and Operational Readiness

- **A21:** approve incident policy and conduct a tabletop for severity, escalation, containment and recovery coordination.
- **A22:** verify alert/evidence paths with controlled synthetic events and privacy controls.
- **A23:** assign primary/deputy owners, authority, communication channel, evidence repository and retention.
- Refresh INCIDENT-001 after BACKUP-001’s status is reconciled; do not represent roles or tools as active before evidence.

**Closure evidence:** approved policy version, named roster, tested escalation/alert evidence, controlled evidence-handling decision and assigned corrective actions. **Dependencies:** A01, A17–A20. **Approval:** Founder and Security Lead.

## 12. Workstream 07 — Release Artifact and Rollback

- **A03:** define exact candidate scope/build identity and verify provenance/reproducibility.
- **A24:** document release/deployment correlation and rehearse rollback in authorized non-production; no deploy or rollback is authorized here.
- Retain source, dependency/build identity, configuration version references, approver and rollback evidence without including secret values.

**Closure evidence:** immutable candidate identifier, reproducible build record, approved change, environment/version mapping and rollback exercise report. **Dependencies:** A02–A05. **Approval:** Release owner, Platform Operations and Founder.

## 13. Workstream 08 — Final RC1 Decision

- **A26:** assemble a criterion-by-criterion evidence bundle, verify all applicable exit gates, record unresolved risks and obtain named-owner acceptance only where authorized.
- Confirm that every closure condition is satisfied and that required evidence/dependencies/approvals exist.
- The Founder / Strategic Authority makes a separate go/no-go decision for the exact candidate. This plan does not grant it.

**Closure evidence:** completed exit checklist linked to candidate identity, residual-risk register, approvals and explicit decision. **Dependencies:** all P0/P1 actions, especially EXIT-01–09. **Approval:** Founder / Strategic Authority.

## 14. Workstream 09 — Deferred Mercado Pago Dependency

This workstream records dependency and exclusion only. No Mercado Pago code, audit evidence, security analysis, Docker, runtime, database, provider or payment operation was inspected or performed for this plan.

Preserve exactly:
- Security audit: **PENDING**.
- Phase A: **NOT APPROVED / NOT VERIFIED**.
- Phase B: **NOT AUTHORIZED**.
- Docker: **NOT AUTHORIZED**.
- Runtime validation: **NOT AUTHORIZED**.
- Production operations: **NOT AUTHORIZED**.

For an RC1 scope that excludes payment-dependent functionality, record the exclusion and ensure claims do not imply payment verification. Any future payment-dependent RC1 claim remains gated on its separate authorized audit and decision.



## 15. Consolidated 58-Criterion Traceability Matrix

Statuses below are copied from CHECKLIST-RC1 and are not updated by this roadmap. Payment rows are P0 gates for any payment-dependent release scope, but are authorization guardrails rather than executable actions. If payment-dependent behavior is excluded from RC1, preserve that exclusion; do not initiate the separate audit. Each evidence/closure cell requires the condition, evidence, dependencies and approval before closure.

Overlapping criteria remain distinct: FUN-02 and SEC-01 share authentication evidence but cover product journey behavior versus security verification; FUN-03/FUN-04 and SEC-02 share persistence/access evidence but retain separate data-workflow and authorization conditions; TST-03, FUN-07 and EXIT-01 share journey evidence but represent test execution, journey acceptance and release exit gates; BCK-01–05 feed EXIT-03 without replacing its release-level gate. Shared action IDs coordinate work; they do not merge or close criteria.

| Criterion ID | Area | Source / finding or gap | Required remediation | Required evidence / closure condition | Dependencies | Proposed role (unassigned) | Approval requirement | Priority | Current status |
|---|---|---|---|---|---|---|---|---|---|
| ARC-01 | Architecture | CK §5; SM §4. Architecture boundaries are documented but deployment topology is not. | Confirm candidate boundaries without redefining Canon. | Reviewed component/context map aligned to named Canon principles; architecture owner signs. | A02 | Architecture owner (proposed) | Founder/architecture review | P1 | PARTIAL |
| ARC-02 | Frontend/backend boundary | CK §5. Candidate dependencies/endpoints and deployed versions are unknown. | Inventory frontend/backend dependencies and correlate versions to candidate. | Candidate component/version/environment inventory reviewed. | A02,A03 | Release + Platform (proposed) | Release owner approval | P1 | PARTIAL |
| ARC-03 | Build identity | CK §5. No immutable candidate identity, provenance, checksum or clean build evidence. | Define candidate ID and produce build provenance/reproducibility evidence. | Exact version/artifact digest, source revision reference, build inputs and independent review recorded. | A02 | Release owner (proposed) | Founder/release approval | P0 | NOT VERIFIED |
| ARC-04 | Documentation consistency | CK §5; IN §§1,3.3,11,17; WS-02. Earlier source wording was stale. | Retain the corrected cross-references and review broader document consistency under control. | Current references agree on the two identified issues; no operational capability or technical gate is inferred. | A01 | Document owners (proposed) | Human document review | P1 | PARTIAL |
| FUN-01 | Startup/navigation | CK §6; SM §§5–6. No browser journey executed. | Run approved browser startup/navigation check on identified candidate. | Recorded route-by-route result, candidate ID and reviewer; critical routes render. | A03,A05,A06 | Test + Engineering (proposed) | Local test authorization | P0 | NOT VERIFIED |
| FUN-02 | Authentication | CK §6; SM §7. Source exists; no account/session/OAuth test. | Test lifecycle and failure states with synthetic identities. | Successful and denied flows, session transitions and callback results recorded. | A05,A07 | Auth owner (proposed) | Security/test approval | P0 | PARTIAL |
| FUN-03 | Projects | CK §6; SM §8. CRUD source only; no DB/RLS validation. | Verify create/read/update/favorite and ownership with synthetic data. | Assertions on persisted fields, owner isolation and retrieval pass; results recorded. | A05,A08,A09 | Engineering + Data owner (proposed) | DB/test authorization | P0 | PARTIAL |
| FUN-04 | Knowledge | CK §6; SM §8. Parent/knowledge writes are separate; partial failure unknown. | Verify linkage, retrieval and partial-failure recovery. | Synthetic project and related knowledge reconcile; failure leaves documented consistent outcome. | A05,A09,A11 | Engineering + Data owner (proposed) | Isolated DB/test approval | P0 | PARTIAL |
| FUN-05 | Library/ebook | CK §6; SM §§5,8. Catalog source/redirect exists; no UI/data/entitlement test. | Test public catalog, empty/error states and non-payment-dependent ebook path. | Browser evidence and expected catalog/error results; no payment claim. | A05,A10 | Product + Engineering (proposed) | Product/test approval | P1 | PARTIAL |
| FUN-06 | Error behavior | CK §6; SM §§6,8,13,15. No failure injection; no global boundary found in search. | Exercise controlled local UI/backend failures. | User-visible safe error state and unchanged/consistent synthetic data recorded. | A05,A11 | Engineering (proposed) | Test owner approval | P0 | PARTIAL |
| FUN-07 | Critical journey acceptance | CK §6; SM §5 J-01–J-09. No E2E journey passed. | Define and execute minimal critical suite. | Every in-scope critical journey has expected outcome, executed evidence, owner and review. | A04-A11 | Test owner (proposed) | Founder/test authorization | P0 | NOT VERIFIED |
| SEC-01 | Authentication | CK §7; SM §7. Supabase Auth source only. | Test identity/session behavior in isolation. | Synthetic auth cases, denied cases and expiry/callback outcomes reviewed. | A05,A07 | Auth owner (proposed) | Security approval | P0 | PARTIAL |
| SEC-02 | Authorization | CK §7; SM §§7,10. Effective RLS/ownership not tested. | Test least privilege and cross-principal access denial. | Redacted effective policy evidence and two-principal denial/isolation results pass. | A05,A08 | Security + DBA (proposed) | Security and DB authorization | P0 | NOT VERIFIED |
| SEC-03 | Secret/configuration | CK §7; IN §3; BK §§5,8,17; SM §10. Secret-management evidence absent; values uninspected. | Provide redacted config/secret custody and recovery evidence. | Approved inventory/owner/rotation path reviewed without exposing values. | A23,A25 | Security + Operations (proposed) | Security approval | P0 | NOT VERIFIED |
| SEC-04 | Privacy/data handling | CK §7; IN §8/IR-06; BK §§4,7–8; SM §13. Effective controls unverified. | Approve minimization/retention and test redacted synthetic events. | Privacy decision and evidence show approved fields, access, retention and deletion handling. | A20,A22 | Security + Privacy (proposed) | Privacy/security approval | P0 | PARTIAL |
| SEC-05 | Security sign-off | CK §7. Candidate-specific approval absent. | Complete scoped review and record decision. | Named reviewer signs against exact candidate and unresolved risks. | A25 | Security Lead (proposed) | Founder + Security approval | P0 | NOT APPROVED |
| INC-01 | Incident standard | CK §8; IN §§1,18. Draft; accountable owner/adoption pending. | Assign owner and formally approve policy. | Approved version, owner and adoption decision recorded. | A21,A23 | Incident policy owner (proposed) | Founder/Security approval | P1 | NOT APPROVED |
| INC-02 | Classification/lifecycle | CK §8; IN §§4–6. Process documented; staffing/channel/tabletop absent. | Assign responders and exercise intake/escalation lifecycle. | Tabletop record shows usable classification, transitions, escalation and actions. | A21,A23 | Incident Commander (proposed) | Founder approval | P1 | PARTIAL |
| INC-03 | Detection/response | CK §8; IN §§8–12, IR-01–11. Active alerts/retention/evidence handling unknown. | Verify deployed alert path and perform controlled tabletop/event validation. | Redacted alert receipt, owner response, evidence controls and retention decision recorded. | A22,A23 | Platform + Security (proposed) | Security/Operations authorization | P0 | NOT VERIFIED |
| INC-04 | Recovery coordination | CK §8; IN §§1,9.3,11,17; BK §§1,6,10–11,18. Reference wording is corrected; no restore test exists. | Tie incident response to a tested recovery procedure. | Correct cross-reference plus authorized restore evidence and incident scenario record. | A01,A18,A21 | Incident + Backup owners (proposed) | Document and runtime approvals | P1 | PARTIAL |
| BCK-01 | Backup coverage | CK §9; BK §§3,5,17 BG-01–10. Effective copies/inventory absent. | Inventory stores and verify effective protected copies/settings. | Redacted settings, coverage map, destination/isolation, retention and integrity evidence. | A05,A17 | Backup + DBA + Platform (proposed) | Operational access approval | P0 | NOT VERIFIED |
| BCK-02 | Restore | CK §9; BK §§10–11,18. No restore evidence. | Perform separately authorized isolated synthetic restore. | Restore report proves data/object integrity, app compatibility and measured time. | A17,A19 | DBA + Security (proposed) | Separate runtime/DB authorization | P0 | NOT VERIFIED |
| BCK-03 | RTO/RPO | CK §9; BK §6/BG-11. Targets are proposals only. | Founder approves/revises/rejects targets with impact/cost rationale. | Signed RTO/RPO, max downtime/loss and measurement definitions. | A19 | Founder (proposed decision owner) | Founder approval | P0 | NOT APPROVED |
| BCK-04 | Retention/privacy | CK §9; BK §§7–8/BG-12. Retention/deletion/residency not approved or tested. | Approve matrix and validate deletion suppression in isolation. | Approved schedules/legal hold/residency and synthetic deletion/restore test evidence. | A20,A17 | Privacy + Security (proposed) | Legal/privacy approval | P0 | NOT VERIFIED |
| BCK-05 | Business continuity | CK §9; BK §12; IN §10. Fallbacks are proposals; no exercise. | Select critical fallback, owner and exit rules; tabletop it. | Recorded scenario, communications, manual procedure, reconciliation and owner review. | A21,A23 | Business continuity owner (proposed) | Founder approval | P1 | PARTIAL |
| INT-01 | AI Runtime | CK §10; SM §9. No execution/provider call or deployed confirmation. | Validate workflow/status/output persistence with mocks or approved non-prod path. | Synthetic/mocked request, success/error state and output correlation reviewed. | A05,A12,A13 | Runtime owner (proposed) | Runtime/security approval | P0 | NOT VERIFIED |
| INT-02 | Supabase/Edge Functions | CK §10; SM §10. Local declarations only; live version/policy unknown. | Reconcile deployed inventory/config to candidate in approved non-prod. | Redacted function/version/JWT/backend evidence and successful controlled checks. | A03,A05,A13 | Platform + Security (proposed) | Platform/security authorization | P0 | NOT VERIFIED |
| INT-03 | Newsletter/email | CK §10; SM §11. Brevo path uncalled; no test tenant evidence. | Test with mock or approved tenant, including error/duplicate behavior. | Synthetic delivery/result and safe error evidence; no real user messages. | A05,A14 | Integration owner (proposed) | Provider/test approval | P1 | NOT VERIFIED |
| INT-04 | Automation | CK §10; IN IR-07; BK BG-10. n8n reference only; inventory/replay unknown. | Inventory workflows/owners; test isolated stop/retry/idempotency. | Versioned workflow inventory and no-duplicate replay evidence with triggers controlled. | A05,A15 | Automation owner (proposed) | Automation/platform approval | P1 | NOT VERIFIED |
| INT-05 | External dependencies | CK §10; IN §§3,9; BK §§9,12; SM §16. Contracts/health/fallback unknown. | Inventory critical services and approve degraded modes. | Dependency/owner/support/fallback map reviewed; status not overstated. | A02,A16 | Business + Platform (proposed) | Owner approval | P1 | PARTIAL |
| TST-01 | Static validation | CK §11; SM §14 lines 103–110. Two no-emit checks recorded exit 0. | Repeat on exact candidate and archive version/output. | Candidate-linked command/tool version/output and reviewer confirm no diagnostics. | A03,A26 | Engineering (proposed) | Release owner | P1 | VERIFIED |
| TST-02 | Unit/integration tests | CK §11; SM §14; package scripts. No package test script; contracts not journeys; payment test excluded. | Identify relevant safe tests, inspect effects, execute approved set. | Inventory, commands, results, isolation and limitations recorded. | A04,A05,A06 | Test owner (proposed) | Test approval | P1 | PARTIAL |
| TST-03 | Functional/E2E | CK §11; SM §§5–8,14–17. Zero E2E journeys executed. | Run critical journeys against exact candidate in isolation. | All applicable journey cases pass with traceable actual results and failures. | A05-A11 | Test owner (proposed) | Explicit test authorization | P0 | NOT VERIFIED |
| TST-04 | Evidence reproducibility | CK §11; SM §14. Summary wording is reconciled; candidate/build identity and a complete evidence bundle remain missing. | Link each result to candidate/method/date/output/limitations/reviewer. | One current summary plus a reproducible, candidate-linked evidence bundle. | A03,A26 | Evidence/document owner (proposed) | Document owner approval | P1 | PARTIAL |
| TST-05 | Failure-state testing | CK §11; SM §§6–13. No auth/database/runtime/integration failure injection. | Test controlled synthetic failures and state integrity. | Expected denial/error is visible; no unintended state change; evidence reviewed. | A05,A11,A12,A14 | Engineering + Security (proposed) | Test/security authorization | P0 | NOT VERIFIED |
| OPS-01 | Error reporting | CK §12; IN IR-01–06; SM §13. Sentry/PostHog source only. | Validate redacted synthetic event and accountable alert path. | Non-prod event receipt, alert owner response, privacy/access review. | A22,A23 | Platform + Security (proposed) | Non-prod authorization | P1 | NOT VERIFIED |
| OPS-02 | Runtime telemetry | CK §12; IN IR-05; SM §9. Console logs only; durable sink unknown. | Define/verify approved sanitized event and retention. | Synthetic execution identity/status/error evidence in approved sink. | A12,A22 | Runtime + Security (proposed) | Security approval | P1 | PARTIAL |
| OPS-03 | Incident staffing/evidence | CK §12; IN §§7,10,12,18, IR-10–11. Roles proposed; no roster/store. | Assign coverage/authority/evidence location and retention. | Approved roster and tabletop proves reachability and evidence handling. | A21,A23 | Founder + Security (proposed) | Founder approval | P0 | NOT APPROVED |
| OPS-04 | Release/rollback | CK §12; IN IR-09; BK BG-06/BG-14. Artifact/pipeline/rollback unverified. | Document release path and rehearse non-prod rollback separately. | Candidate-to-deployment trace and reviewed rollback exercise report. | A03,A24 | Release + Platform (proposed) | Separate rollback approval | P0 | NOT VERIFIED |
| PAY-01 | Payment security | CK §13; SM §12. Payment security is excluded; audit pending. | Retain dependency/exclusion; no audit activity in this plan. | Separate audit decision only; this plan never closes it. | Separate workstream | Payment workstream owner (unassigned) | Separate Founder authorization | P0 | EXCLUDED |
| PAY-02 | Phase A | CK §13 / explicit workstream state. NOT APPROVED / NOT VERIFIED. | Preserve state; do not provision or validate. | No status change; any future action requires separate decision. | Separate workstream | Owner unassigned | Separate authorization | P0 | NOT APPROVED |
| PAY-03 | Phase B | CK §13 / explicit workstream state. NOT AUTHORIZED. | Preserve prohibition; no Phase B action. | No Phase B execution or authorization from this plan. | PAY-01/02 | Owner unassigned | Founder authorization required | P0 | NOT APPROVED |
| PAY-04 | Docker | CK §13. Docker NOT AUTHORIZED. | Do not run Docker or inspect resources. | Restriction preserved; no Docker evidence claimed. | PAY-01/02 | Owner unassigned | Separate authorization required | P0 | EXCLUDED |
| PAY-05 | Runtime validation | CK §13. Payment runtime validation NOT AUTHORIZED. | Do not perform RPC/provider/container validation. | Restriction preserved; no runtime result claimed. | PAY-01/02 | Owner unassigned | Separate authorization required | P0 | EXCLUDED |
| PAY-06 | Production operations | CK §13. Production operations NOT AUTHORIZED. | Do not access/modify production. | Restriction preserved; no production state claimed. | Separate release/payment workstreams | Owner unassigned | Founder authorization required | P0 | EXCLUDED |
| ENT-01 | RC1 entry | CK §15. No candidate/build/test owner recorded. | Record scope, identity and proposed test owner. | Candidate ID/build reference and owner approval recorded. | A03,A04 | Release owner (proposed) | Founder/release approval | P0 | NOT VERIFIED |
| ENT-02 | RC1 entry | CK §15; SM §16. Isolated synthetic environment not established. | Establish safe environment and side-effect controls. | Provenance/isolation checklist reviewed and authorization recorded. | A04,A05 | Security + Test owner (proposed) | Explicit environment/test approval | P0 | BLOCKED |
| ENT-03 | RC1 entry | CK §15. INCIDENT/BACKUP policies Draft; owners pending. | Approve required policies/roles or record authorized exception. | Signed decision and named responsibilities. | A21,A23 | Founder (proposed) | Founder approval | P0 | NOT APPROVED |
| ENT-04 | RC1 entry | CK §15; RC1-R01–R05. Critical blockers unresolved. | Resolve or formally scope-exclude with rationale. | Approved blocker disposition and candidate scope. | A06-A25 | Founder + domain owners (proposed) | Founder approval | P0 | NOT APPROVED |
| EXIT-01 | RC1 exit | CK §16. No E2E evidence. | Pass critical journeys incl. failures. | Candidate-linked suite report with all required outcomes. | ENT-02,A06-A11 | Test owner (proposed) | Engineering/test approval | P0 | NOT VERIFIED |
| EXIT-02 | RC1 exit | CK §16. Auth/ownership/data integrity only static. | Pass synthetic auth, access and consistency checks. | Reviewed denial, persistence and cross-user evidence. | SEC-01/02,FUN-02/04 | Security + Data (proposed) | Security approval | P0 | NOT VERIFIED |
| EXIT-03 | RC1 exit | CK §16. Backups/restore/RTO/RPO unproven. | Verify copies/restore and approve targets. | Authorized isolated restore evidence plus signed objectives. | BCK-01–05 | Founder + DBA + Security (proposed) | Separate runtime/DB and Founder approval | P0 | NOT VERIFIED |
| EXIT-04 | RC1 exit | CK §16. Incident roles/alerts not exercised. | Approve roles and pass escalation/tabletop. | Approved standard, roster and exercise findings/actions. | INC-01–03,OPS-01/03 | Founder + Security (proposed) | Founder/Security approval | P0 | NOT APPROVED |
| EXIT-05 | RC1 exit | CK §16. Deployed integrations/error visibility unknown. | Reconcile deployed versions and verify approved non-prod paths. | Redacted environment evidence and integration/alert results. | INT-01–05,OPS-01/02 | Platform + Runtime (proposed) | Separate non-prod authorization | P0 | NOT VERIFIED |
| EXIT-06 | RC1 exit | CK §16. Artifact and rollback unverified. | Identify artifact/change and pass rollback rehearsal. | Provenance, deployment mapping, rollback result. | ARC-03,OPS-04 | Release owner (proposed) | Release/rollback approval | P1 | NOT VERIFIED |
| EXIT-07 | RC1 exit | CK §16. Security/privacy approval absent; payment audit pending. | Obtain candidate security/privacy decisions; formally scope payment. | Signed approvals and explicit payment inclusion/exclusion decision. | SEC-03–05,PAY-01 | Founder + Security + Privacy (proposed) | Separate payment approval if included | P0 | NOT APPROVED |
| EXIT-08 | RC1 exit | CK §16. P0/P1 register unresolved. | Close actions or record authorized residual-risk acceptance. | Owner/date/evidence/acceptance for every residual risk. | All P0/P1 actions | Founder + risk owners (proposed) | Authorized risk acceptance | P0 | NOT APPROVED |
| EXIT-09 | RC1 exit | CK §16. No decision linked to candidate. | Make separate documented go/no-go on exact artifact. | Signed decision references candidate, evidence and residual risks. | EXIT-01–08,A26 | Founder / Strategic Authority (proposed) | Explicit release authorization | P0 | NOT APPROVED |


## 16. Priorities, Dependencies and Approval Gates

Priority definitions:
- **P0:** mandatory blocker for any defensible RC1 authorization.
- **P1:** required before final release approval.
- **P2:** important improvement that does not independently block RC1 only if an authorized owner accepts risk.
- **P3:** post-RC1 improvement.

The 26 proposed closure actions comprise **17 P0**, **9 P1**, **0 P2**, and **0 P3**. No risk was downgraded to accelerate release. P0* payment rows are protected/excluded states, not operational tasks authorized here.

### Consolidated action register

| Action | Priority | Criteria covered | Deliverable / completion condition | Required evidence | Dependencies | Proposed role (unassigned) | Approval gate |
|---|---|---|---|---|---|---|---|
| A01 | P1 | INC-01/02; ARC-04, INC-04, TST-04 | Record the completed WS-02 reconciliation of the two identified source-document wording issues and their checklist/roadmap references. | Current source and cross-reference wording agrees; 58 criterion IDs/statuses are unchanged; historical results remain distinct from current verification. | Corrected source docs and the recorded verification matrix; no new test run | Document owners (proposed) | Document-owner review; no technical approval implied |
| A02 | P1 | ARC-01/02, INT-05 | Inventory candidate architecture, boundaries, dependencies and environments. | Reviewed candidate component/version/environment map; no assumptions from local files. | Candidate scope; owner assignment | Architecture + Platform (proposed) | Founder/architecture approval |
| A03 | P0 | ARC-03, TST-01/04, ENT-01, EXIT-06 | Identify exact candidate artifact and establish reproducible provenance. | Candidate ID, source revision reference, build input/tool version and artifact identity; reviewer signs. | A02; build process | Release owner (proposed) | Release/Founder approval |
| A04 | P0 | FUN-07, ENT-01/02 | Assign proposed test/release/domain owners and define synthetic test boundary. | Approved owner roster, test scope and environment entry record. | Founder decision; A02 | Founder + Test/Security leads (proposed) | Explicit environment/test approval |
| A05 | P0 | FUN-01–07, SEC-01/02, INT-01–04, TST-03/05, ENT-02 | Establish and verify isolated non-production environment; mock external side effects. | Isolation/provenance evidence; synthetic identities/data; reset boundary; external requests disabled or approved. | A04; no production/provider data | Security + Test + Platform (proposed) | Separate explicit authorization |
| A06 | P0 | FUN-01, FUN-07, TST-02/03, EXIT-01 | Execute startup/navigation and minimal browser journey suite. | Candidate-linked route and user journey results, expected/actual states, logs/screenshots free of personal data. | A03–A05 | Test + Engineering (proposed) | Local browser/test approval |
| A07 | P0 | FUN-02, SEC-01 | Test synthetic authentication, session, callback and denied/failure cases. | Repeatable success/failure results; no real account; reviewer sign-off. | A05 | Auth + Test owner (proposed) | Security/test approval |
| A08 | P0 | SEC-02, FUN-03, EXIT-02 | Verify effective authorization, ownership, RLS and least privilege across synthetic principals. | Redacted policy evidence and cross-principal allow/deny results pass. | A05,A07 | Security + DBA (proposed) | Separate security/database authorization |
| A09 | P0 | FUN-03/04, EXIT-02 | Verify project and knowledge create/retrieve/update, linkage and partial failure. | Synthetic persistence assertions, ownership and consistency evidence; documented recovery outcome. | A05,A08 | Engineering + Data owner (proposed) | Isolated DB/test approval |
| A10 | P1 | FUN-05 | Verify library/catalog and non-payment-dependent ebook path, including empty/error states. | Browser evidence with expected display/error; no entitlement or payment claim. | A05,A06 | Product + Engineering (proposed) | Product/test approval |
| A11 | P0 | FUN-06, TST-05, EXIT-01 | Exercise controlled failures and verify visible handling/data integrity. | Failure matrix, UI/API outcomes, no unintended persisted mutation, review record. | A05; relevant functional path | Engineering + Security (proposed) | Test/security approval |
| A12 | P0 | INT-01, OPS-02, TST-05 | Verify AI Runtime workflows with mocks/approved non-production input; no real credits without approval. | Synthetic success/error execution, output status/persistence, correlation and failure evidence. | A03–A05 | Runtime + Test owner (proposed) | Runtime authorization |
| A13 | P0 | INT-02, SEC-03 | Reconcile Supabase/Edge Function deployed versions/auth/config to candidate using redacted evidence. | Approved environment/version/config inventory; function auth/backend checks recorded. | A02,A05 | Platform + Security (proposed) | Separate non-production authorization |
| A14 | P1 | INT-03 | Verify newsletter path using mock or explicitly approved test tenant. | Synthetic request/result/error/dedupe evidence; no real customer message. | A05 | Integration owner (proposed) | Provider/mock approval |
| A15 | P1 | INT-04 | Inventory automation workflows and test isolated stop/retry/idempotency/recovery. | Versioned workflow inventory and no-duplicate replay evidence; triggers controlled. | A05,A16 | Automation owner (proposed) | Automation/test approval |
| A16 | P1 | INT-05 | Document critical external dependencies, owners, support and degraded mode. | Reviewed dependency/fallback map with explicit unknowns. | A02 | Business + Platform (proposed) | Business owner approval |
| A17 | P0 | BCK-01, EXIT-03 | Verify real data-store inventory and effective backup coverage/settings. | Redacted settings, scope, schedule, retention, isolation and integrity/catalog evidence. | A02; authorized operational read-only evidence | Backup + DBA + Platform (proposed) | Separate operational access approval |
| A18 | P0 | BCK-02, INC-04, EXIT-03 | Perform isolated restore and integrity/application checks only after separate authorization. | Signed restore record, source point/checksum, integrity, measured RTO/RPO and findings. | A17,A19; isolated target | DBA + Security (proposed) | Separate explicit runtime/database approval |
| A19 | P0 | BCK-03, EXIT-03 | Approve or revise proposed RTO/RPO and tolerable loss/downtime. | Founder decision record with impact, cost, measurement boundaries. | Business impact/provider plan | Founder (proposed decision owner) | Founder approval |
| A20 | P1 | BCK-04, SEC-04 | Approve privacy, retention, deletion, residency and legal-hold matrix. | Signed retention/data deletion decisions; synthetic suppression test evidence when separately approved. | Data inventory; legal review | Privacy + Security (proposed) | Legal/privacy approval |
| A21 | P1 | INC-01/02/04, BCK-05 | Approve INCIDENT-001 and exercise severity, escalation, recovery coordination and continuity fallback. | Approved standard, tabletop scenario, decisions, owners and corrective actions. | A01,A19 | Incident owner (proposed) | Founder/Security approval |
| A22 | P1 | INC-03, OPS-01/02, EXIT-05 | Verify controlled telemetry/error event and accountable alert path with redaction. | Synthetic event receipt, alert owner response, retention/privacy review. | A05,A13 | Platform + Runtime + Security (proposed) | Non-production authorization |
| A23 | P0 | SEC-03, INC-01/03, OPS-03, ENT-03 | Assign primary/deputies, authority, communication channel and evidence repository/access. | Approved roster, authority matrix, evidence retention/access and tabletop reachability. | Founder availability; A20/A21 | Founder + Security (proposed) | Founder approval |
| A24 | P0 | ARC-03, OPS-04, EXIT-06 | Document release path and rehearse rollback in non-production. | Candidate-to-environment trace, approver, rollback exercise evidence and schema compatibility review. | A02,A03; non-prod environment | Release + Platform (proposed) | Separate rollback approval |
| A25 | P0 | SEC-03–05, EXIT-07 | Complete candidate-scoped security/privacy review and record residual risks. | Signed, scoped review and approvals; payment security remains separate/pending. | A07–A13,A20; exact candidate | Security + Privacy (proposed) | Founder and designated reviewers |
| A26 | P0 | ENT-04, EXIT-01–09 | Assemble evidence bundle; validate all criteria; record residual-risk decisions and exact candidate go/no-go request. | Traceable checklist, closure evidence, dependencies, approvals and explicit decision record. | All applicable P0/P1; candidate ID | Founder + release owner (proposed) | Separate explicit release decision |


### Dependency map

1. **Governance/document parallel start:** A01 records the completed targeted documentation reconciliation. A02 (architecture/version inventory), A19 (proposed RTO/RPO decision preparation), and A23 (role assignment) remain open and can proceed in parallel; each still needs its named human approval.
2. **Candidate and test gate:** A02 → A03 and A04 → A05. No browser/backend test action begins until exact candidate, owner, isolation, synthetic data and side-effect controls are approved.
3. **Functional/auth work after isolation:** A05 → A06, A07, A08, A09, A10 and A11. Auth denial testing A08 depends on synthetic identities A07. Project/knowledge A09 depends on database authorization A08.
4. **Runtime/integrations after isolation:** A05 and candidate/config mapping A13 precede A12, A14 and A15. A16 dependency inventory can run in parallel with A02; A15 needs A16.
5. **Recovery gate:** A17 and A19 may be planned in parallel, but A18 requires verified scope/copy (A17), approved acceptance targets (A19), isolated destination and separate explicit runtime/database authorization.
6. **Operations/security:** A20 privacy decisions, A21 incident/tabletop, A22 telemetry checks and A23 owners have parallel documentary preparation; execution depends on test/operational authorization. A25 security/privacy sign-off depends on relevant functional, auth, configuration, telemetry and privacy evidence.
7. **Release/final gate:** A03 → A24. A26 requires every applicable P0/P1 criterion to be closed or expressly accepted by an authorized owner; EXIT-09 and any release decision remain a separate Founder action.

### Approval gates

- **G0 — Scope/owner:** Founder confirms candidate scope, owners and explicit exclusions.
- **G1 — Environment:** Security/test owner approves isolation, synthetic identities/data and no-side-effect design.
- **G2 — Data/security:** DBA/Security approve any isolated database/auth validation.
- **G3 — Recovery:** Founder approves objectives; any restore requires separate explicit authorization.
- **G4 — Operations:** Founder/Security approve roster, channels, evidence retention and tabletop findings.
- **G5 — Release:** Founder reviews exact candidate and evidence and records go/no-go. No gate is granted by this roadmap.

## 17. RC1 Closure Sequence and Exit Conditions

Recommended sequence:
1. Preserve the reconciled source/checklist/roadmap wording (A01) and define scope/owners/environment inputs (A02, A04).
2. Establish candidate identity (A03), then obtain isolation approval (A05).
3. Execute the minimal in-scope browser, auth, project/knowledge, library and failure suite (A06–A11).
4. Validate Runtime, backend and non-payment integrations with approved mocks/non-production (A12–A16).
5. Verify backup coverage (A17), decide recovery targets (A19), approve and conduct isolated restoration only under separate authorization (A18), and decide retention/privacy (A20).
6. Approve and exercise incident/continuity process (A21–A23); establish artifact/rollback evidence (A24).
7. Obtain candidate security/privacy sign-off (A25), complete the 58-row matrix without silently closing any row, and present A26 for an explicit decision.

Closure rules: a criterion closes only when its stated condition is met, required evidence exists and is reviewable, dependencies are complete, and required approval is recorded. Criteria marked PARTIAL, NOT VERIFIED, BLOCKED, NOT APPROVED or EXCLUDED remain open or excluded; they are never converted to VERIFIED by document creation. Overlaps remain separately traceable.

**Exit is not met today.** The current checklist’s EXIT-01 through EXIT-09 remain in their documented statuses until new evidence is reviewed. RC1 remains NOT APPROVED; no production-readiness claim follows from this plan.

## 18. Risks, Limitations and Human Decisions

- **Technical remediation remains unperformed:** WS-02 completed only the targeted documentary consistency correction (A01); no technical control, test, or operational action was closed. No individual role is assigned; roles are suggestions pending human appointment.
- **Document consistency:** the two previously identified wording inconsistencies and their checklist/roadmap references were reconciled in WS-02. This documentary correction does not close technical criteria or supply missing candidate-linked, database, or runtime evidence.
- **Functional uncertainty:** no end-to-end journey has passed. Typechecks remain narrow static evidence.
- **Security and data:** effective RLS, ownership and secret custody remain unverified; no new security audit was performed.
- **Recovery:** no active backup/PITR/object-copy setting or successful restoration is evidenced. Proposed targets and schedules require approval.
- **External/runtime:** no provider call, runtime execution, deployed config review or operational alert was performed for this plan.
- **Release:** candidate build identity, deploy mapping and rollback test remain absent.
- **Payment:** preserve the separate pending/unapproved states in §14; this roadmap neither advances nor resolves them.
- **Authorization:** creating this roadmap authorizes no code change, test, database/backup/restore, Docker, API, payment, deployment, production operation, or Phase A/B work.

**Decision boundary:** RC1 release authorization is NOT ESTABLISHED. Only the Founder / Strategic Authority, after review of exact-candidate evidence and required domain approvals, may issue a separate go/no-go decision.
