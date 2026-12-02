# INCIDENT-001 — Incident Management and Response Standard

## 1. Document Control

| Field | Value |
|---|---|
| Document ID | INCIDENT-001 |
| Version | 0.1 |
| Status | Draft — for architecture, security, and founder review |
| Accountable owner | Founder / Strategic Authority; operational owner assignment is pending |
| Scope | DREVAIA application, services, infrastructure dependencies, integrations, and operational response described in this standard |
| Approval | Founder / Strategic Authority and designated Security Lead; additional legal or financial approval where applicable |
| Review frequency | Proposed: annually, after a SEV-1, and after material architecture or control changes; owner approval required |
| Related documents | DREVAIA OS index; DREVAIA Core (Draft); DREVAIA Operations document (currently empty); BACKUP-001 (Draft, available for architectural review; not approved as an operational standard); repository deployment and security records |

This document defines a proposed standard. It has not been formally approved or operationally adopted. Role names are responsibilities, not evidence that dedicated staff, an on-call rota, incident tooling, or escalation contracts exist.

## 2. Purpose and Objectives

This standard establishes a consistent, evidence-based way to detect, report, assess, contain, investigate, recover from, and learn from incidents affecting DREVAIA.

The objectives are to:

- Protect users, their accounts, content, and personal information.
- Preserve data integrity and prevent unsafe or duplicate actions.
- Maintain or restore service safely, with priority based on user and business impact.
- Contain security and privacy exposure without destroying evidence.
- Coordinate technical, strategic, legal, financial, and provider decisions.
- Maintain an auditable chronology of decisions and actions.
- Communicate verified facts and uncertainty clearly.
- Convert lessons into tracked, owned, and verified corrective actions.

The DREVAIA repository describes an editorial and AI-enabled platform. Its stated Canon values emphasize human judgment and preserving the platform's identity as technologies change; DREVAIA Core is marked Draft, so this standard treats those statements as architectural context, not as an approved incident policy (drevaia-os/docs/foundation/DREVAIA_CORE.md, lines 5–8, 84–92).

## 3. Scope and Boundaries

### 3.1 In-scope systems

| Boundary | Repository evidence | Operational status |
|---|---|---|
| Web application | React/Vite entry point and application routes under src/; package scripts provide dev/build/preview. | Source is present. Production deployment, availability, and support ownership are not verified. |
| Cloudflare Pages-style functions | functions/api/subscribe.ts and functions/ebook.ts exist. | Source is present; Cloudflare account, deployment, logs, alerts, and rollback controls are not verified. |
| Supabase Edge Functions | supabase/functions includes AI Runtime, AI recommendations, content, newsletter, checkout and webhook handlers; supabase/config.toml lists local function settings. | Local source/config are present; deployed configuration, service health, log retention, and alerting are not verified. |
| Supabase database and storage | Supabase client, functions, and repository/migration structures exist. | Production schema, backups, restore capability, RLS behavior, and recovery objectives are outside this repository-only verification. |
| AI Runtime | supabase/functions/ai-runtime and a separate ai-runtime source tree exist; runtime workflow and metrics/telemetry classes are present. | Code is present. Provider availability, runtime persistence, alerting, and operational recovery are not verified. |
| Automation | src/services/automation.ts contains optional external integrations and a generic webhook path. DREVAIA OS index describes n8n workflows. | Optional source paths are present; n8n deployment/configuration and execution monitoring are not verified. |
| Observability | src/sentry.ts and src/posthog.ts are imported by src/main.tsx; RuntimeTelemetry logs to console. | Client-side initialization code exists; live project configuration, alerts, retention, and operator access are not verified. |
| Build and deployment | package.json exposes local Vite scripts; no deployment command was found in that manifest. | CI/CD pipeline, Cloudflare release controls, rollback path, and deployment approvals are not verified. |

### 3.2 External dependencies

The code and project context reference Supabase, OpenAI, Sentry, PostHog, Google Analytics, Brevo, and optional webhook/notification integrations. External payment providers are in scope only as a general incident category. This standard does not investigate or reopen any payment security audit.

Providers operate outside DREVAIA's direct infrastructure control. DREVAIA remains responsible for decisions about its own data, configuration, credentials, integrations, user communications, and fallback behavior. Provider status, contracts, support contacts, recovery commitments, and data location must be verified by the accountable owner; this standard does not invent them.

### 3.3 Unverified capabilities and boundaries

Source code and local configuration do not prove that a service is deployed, monitored, staffed, recoverable, or covered by a provider commitment. No production systems, provider accounts, secrets, or environment files were inspected. No approved incident or backup/restore standard, response rota, or approved retention period was found in the inspected documentation. BACKUP-001 exists as a draft available for architectural review, but it is not approved as an operational standard and does not demonstrate active backups, PITR, Storage backups, or successful restorations. These remain readiness gaps, not presumed capabilities.

## 4. Incident Classification

Severity is based on actual or reasonably suspected impact, scope, urgency, data sensitivity, and reversibility. Classify initially on the best available evidence and raise severity when uncertainty itself creates material risk. Reclassification must be recorded with its rationale.

No contractual response-time or service-level commitments are established by this document. Any numeric acknowledgement or recovery target is a proposed operational target and requires formal approval.

| Severity | Impact and urgency | Examples | Escalation and communication | Recovery priority |
|---|---|---|---|---|
| SEV-1 — Critical | Widespread or severe user harm; confirmed or credible compromise of privileged access or sensitive data; material integrity loss; core service unavailable with no safe workaround. Immediate coordinated response. | Active unauthorized access; broad data exposure; destructive corruption; critical production outage; repeated unsafe automated actions. | Notify Founder/Strategic Authority and Incident Commander immediately through the approved internal channel; involve Security Lead and legal/privacy/financial authority as applicable. Provide verified status updates through approved channels. | Protect people and data first; contain exposure; preserve evidence; restore only after integrity and authorization checks. |
| SEV-2 — High | Significant cohort, key workflow, or sensitive operation affected; contained compromise or serious degradation; recovery is urgent but impact is narrower than SEV-1. | One major Edge Function unavailable; suspected account compromise with bounded scope; failed recovery with a safe containment path. | Escalate promptly to Incident Commander and relevant Technical/Security Leads; notify strategic authority if scope, risk, or duration grows. | Contain affected boundary; restore critical workflows after checks; monitor for recurrence. |
| SEV-3 — Medium | Limited user group or non-critical function affected; no evidence of broad compromise or irreversible loss; workaround may exist. | Intermittent feature failure; isolated automation errors; degraded AI provider with a safe alternate workflow. | Assign an owner and communicate to affected internal stakeholders; escalate if impact expands or data/security uncertainty increases. | Restore the affected function without bypassing controls; track corrective action. |
| SEV-4 — Low | Minor or cosmetic issue with negligible user/data/security impact and no urgent risk. | Non-blocking display issue; isolated analytics or documentation defect. | Record in the operational backlog; escalate if recurrence, scope, or risk changes. | Correct through normal change control; no emergency action unless reassessed. |

If impact cannot yet be bounded and sensitive data or privileged access may be involved, treat the incident as at least SEV-2 pending Security Lead review. Do not lower severity solely because evidence is incomplete.

## 5. Incident Categories

Classify one primary category and any secondary categories:

1. Security compromise, malware, credential misuse, or suspected unauthorized change.
2. Data exposure, privacy incident, unauthorized access, or data loss.
3. Authentication, authorization, session, or account recovery failure.
4. Database availability, corruption, integrity, migration, or storage failure.
5. API, Supabase Edge Function, or Cloudflare Pages Function failure.
6. AI Runtime, model/provider, prompt/data handling, output quality, or cost-control failure.
7. Automation, webhook, scheduled workflow, duplicate execution, or runaway-loop failure.
8. Payment integration or purchase-state incident (general category only; handled under separately approved payment procedures).
9. Deployment, build, configuration, DNS, CDN, or infrastructure failure.
10. Performance, capacity, latency, or resource exhaustion.
11. Monitoring, logging, alerting, telemetry, or incident-evidence failure.
12. Backup, restore, retention, or recovery incident.
13. Third-party provider outage, degradation, security notice, or contract-related event.

A symptom may have multiple causes. Do not force a security or data-integrity concern into a generic availability category simply because the initial alert is technical.
## 6. Incident Lifecycle

Every incident record moves through the lifecycle below. Stages may overlap when containment is urgent, but the chronology and transitions must be recorded. A stage can remain open when required evidence or authority is unavailable; uncertainty is not a successful exit condition.

| Stage | Entry condition | Required work | Exit condition |
|---|---|---|---|
| 1. Detection | Alert, user report, provider notice, anomaly, or staff observation indicates possible impact. | Preserve the original signal and note when/how it was observed. | Signal is registered for triage, including if later determined not to be an incident. |
| 2. Reporting | A person or system routes the signal to the designated intake path. | Record reporter/source, environment if known, and safe contact path. | Incident Commander or delegate receives the report; intake failure is escalated through the approved fallback. |
| 3. Registration | A report is accepted for tracking. | Assign a unique incident ID; start a chronology; record owner, timestamp/time zone, component, and known impact. | A durable record exists with an accountable incident owner. |
| 4. Initial assessment | Initial record exists. | Establish known facts, unknowns, possible users/data affected, security/privacy/financial implications, and immediate hazards. | Initial scope and safe first action are recorded, or uncertainty is explicitly escalated. |
| 5. Classification | Initial impact is assessed. | Assign severity/category; record rationale and confidence; identify escalation roles. | Severity and escalation path are assigned; reclassification remains possible. |
| 6. Containment | Active or imminent harm may continue. | Select the least disruptive effective containment. Confirm authority before destructive, irreversible, financial, legal, or production-impacting action unless a pre-approved policy explicitly covers it. Preserve evidence. | Immediate spread or harm is controlled to an agreed boundary, or the record states why containment is blocked. |
| 7. Investigation | Harm is contained or investigation can safely proceed in parallel. | Build a timestamped evidence-based timeline; test hypotheses without altering evidence; track scope and uncertainty. | Root cause is identified or explicitly remains unknown; affected boundaries are bounded as far as evidence allows. |
| 8. Eradication or correction | Cause or unsafe condition is sufficiently understood. | Remove malicious access/artifacts or correct the defect using approved change control. Preserve before/after evidence. | Corrective change is reviewed and deployed/activated only with required authorization; residual risk is recorded. |
| 9. Recovery | Corrective action is ready and dependencies are understood. | Restore in controlled steps; verify dependencies, data integrity, access controls, and rollback/stop conditions. | A service owner confirms recovery criteria; otherwise remain in recovery or degraded mode. |
| 10. Validation | Recovery is claimed. | Validate representative user journeys, security boundaries, data integrity, error rates, and dependent services; monitor for recurrence. | Evidence meets pre-agreed acceptance criteria for a defined observation period, or the incident is reopened/escalated. |
| 11. Closure | Impact is stable and active response can end. | Confirm scope, impact, actions, evidence, open risks, owners, communications, and required approvals. | Incident Commander and required Security/Strategic authority approve closure; open corrective actions remain tracked separately. |
| 12. Post-incident review | Incident is closed or sufficiently stable for review. | Conduct blameless review, reconstruct timeline, assess impact/root and contributing causes, assign corrective/preventive work and verification. | Review record is approved; action owners and due dates are accepted. Unfinished actions remain visible and are not treated as complete. |

## 7. Roles and Responsibilities

These are functional responsibilities. One person may hold multiple roles in a small organization, but the record must name who is acting in each capacity. A conflicted decision should be escalated to the Founder / Strategic Authority.

| Role | Responsibilities |
|---|---|
| Founder / Strategic Authority | Approves strategic risk acceptance, external or user-facing commitments, material service changes, and decisions with legal, financial, reputational, or irreversible consequences. Appoints the Incident Commander and approves this standard. |
| Incident Commander (IC) | Owns the incident record, severity, objectives, action coordination, chronology, status communication, and closure proposal. Ensures each action has an owner and authorization. |
| Technical Lead | Directs technical diagnosis and recovery; records evidence and dependencies; proposes safe technical actions and rollback conditions. Does not exceed granted authority. |
| Security Lead | Leads compromise/data exposure assessment, evidence preservation, access containment, scope assessment, and security validation. Advises on notification duties; does not make legal determinations unless authorized and qualified. |
| Platform Operations | Handles approved hosting, DNS, deployment, Supabase, Cloudflare, observability, backup, and restore actions. This responsibility is not evidence that a staffed operations function currently exists. |
| Application Engineering | Diagnoses and corrects application, Edge Function, Runtime, API, and automation defects under change control; prepares and verifies code/configuration changes. |
| External Providers | Provide provider-side status, support, evidence, and actions only within their actual contracts and channels. Provider response obligations and contacts must be verified; no provider is assumed to be available. |

### 7.1 Human and intelligent-system coordination

Automated or AI systems may organize authorized evidence, summarize records, identify anomalies, draft communications, or coordinate explicitly permitted tasks. They must not independently accept strategic/legal/financial risk, disclose incident details externally, delete evidence, restore production data, disable security controls, issue refunds, or perform irreversible or production-impacting actions unless a previously approved policy explicitly authorizes that exact action. Human authority remains accountable for strategic, legal, financial, and irreversible decisions.

## 8. Detection and Observability

### 8.1 Evidence found in the repository

| Source | Verified in source | Not established by source inspection |
|---|---|---|
| Sentry | @sentry/react is a dependency; src/sentry.ts initializes Sentry with a DSN read from VITE_SENTRY_DSN and browser tracing; src/main.tsx imports it. | Whether a DSN is configured in any environment, whether events arrive, access/retention, alert rules, owners, sampling policy, and escalation are unverified. No explicit Sentry capture call or React ErrorBoundary was found in the inspected application entry points. |
| PostHog | src/posthog.ts is imported from src/main.tsx and loads a browser analytics script; pageview/pageleave capture and session recording options are configured in source. | Live collection, project access, retention, alerting, consent/privacy review, and whether session recording settings are approved are unverified. PostHog is analytics in this code, not an established incident-response alert channel. |
| Supabase / Edge Functions | supabase/config.toml lists local function configuration; handlers and AI Runtime use console logging/error logging. | Deployed function settings, log access, retention, alert thresholds, delivery, and staffed response are unverified. Local verify_jwt values do not prove deployed settings. |
| AI Runtime telemetry | RuntimeTelemetry.record currently writes RuntimeExecution and RuntimeMetrics to console; comments list Sentry, PostHog, OpenTelemetry, and Supabase as future integrations. | No durable telemetry sink, alert route, retention, or cross-request incident correlation is established by this class. |
| Cloudflare Pages | Repository contains functions/api/subscribe.ts and functions/ebook.ts. | No Wrangler/deployment manifest or verified dashboards, alert rules, or release rollback evidence was found in the inspected root configuration. |
| Automation | src/services/automation.ts logs outcomes and offers optional integrations; source comments mention a generic Zapier/Make/n8n webhook path. | A deployed n8n instance, durable execution ledger, alerting, retry/loop controls, or provider-side monitoring is not verified. |

Source inspection also found client/service logs that include an email identifier in src/services/automation.ts and a third-party response body in functions/api/subscribe.ts. AI Runtime telemetry logs execution objects, while the Edge Function logs caught errors. These are risk indicators for data minimization; do not copy raw logs into an incident record until reviewed and redacted.

### 8.2 Minimum incident evidence

Record, when available and safe:

- Incident ID and event timestamp in UTC plus original timezone if relevant.
- Environment and deployment/build identifier; mark unknown if unavailable.
- Affected component and operation.
- Correlation, request, trace, or provider event identifier, if available.
- Error class/code and observed result; avoid raw untrusted payloads.
- User/service impact and evidence basis.
- Relevant sanitized logs, alert reference, screenshots, and configuration/version facts.
- Actions, actor/role, authorization basis, outcome, and timestamp.
- Confidence, gaps, and next verification step.

Never place passwords, access tokens, secret keys, full environment dumps, payment credentials, unnecessary personal data, or raw sensitive payloads in incident records. Redact or pseudonymize identifiers unless their full value is essential, access-controlled, and approved. Preserve original evidence separately under restricted access when its integrity or legal value matters.

## 9. Containment and Response Procedures

For every response: establish authority, preserve evidence, limit scope, record actions, and reassess severity. A human may stop any action whose target, effect, or ownership is uncertain.

### 9.1 Application or API failure

1. Confirm environment/component and scope from approved telemetry or reports.
2. Check recent authorized changes and dependency health; do not infer causality from timing alone.
3. Use a tested rollback or disablement procedure only if one exists and is authorized.
4. If no validated rollback exists, isolate the affected capability or provide a controlled degraded mode only with owner approval.
5. Validate user-facing paths and data integrity before declaring recovery.

### 9.2 Suspected security compromise or unauthorized access

1. Escalate to Security Lead and Founder/Strategic Authority; classify at least SEV-2 while scope is unknown.
2. Preserve logs, access events, build/configuration facts, and relevant evidence with chain-of-custody notes.
3. Revoke or rotate only specifically identified credentials under approved ownership and recovery procedures; do not paste credentials into tickets or chat.
4. Contain affected identities, sessions, endpoints, or integrations using the narrowest approved action.
5. Determine affected data/users and notification obligations with authorized legal/privacy advice.
6. Do not delete suspected evidence, wipe systems, or announce attribution before evidence review.

### 9.3 Data integrity, database, or storage problem

1. Stop writes or downstream workflows only under approved authority and where continued writes could worsen harm.
2. Preserve database/provider status, operation IDs, timestamps, migration/version information, and affected-record scope without exporting unnecessary data.
3. Do not run repair SQL, migrations, replay, restore, or cleanup as an incident improvisation.
4. Use BACKUP-001 only after that draft is approved and its actual backup/restore prerequisites are verified. Until then, backup/restore capability is unverified.
5. Reconcile restored or corrected data against an approved integrity criterion before reopening writes.

### 9.4 AI Runtime or AI provider failure

1. Determine whether failure is local workflow, Supabase Edge Function, provider availability, credentials/configuration, safety, latency, or output-quality related.
2. Stop repeated or unsafe generation where execution scope is unclear; preserve execution identifiers and sanitized metrics.
3. Do not switch provider, model, prompt, or data-routing policy unless an approved fallback exists.
4. Validate output integrity and downstream side effects before retrying. Do not assume an AI generation or external call is idempotent.
5. Escalate suspected exposure of prompts, user content, or provider credentials as a security/privacy incident.

### 9.5 Automation loop or repeated execution

1. Halt or disable the specific workflow only through an authorized, exact control path.
2. Record workflow/trigger identifiers, counts, timing, idempotency keys, and resulting side effects.
3. Prevent retries/replays until the cause and duplicate-effect risk are understood.
4. Reconcile downstream changes before resuming; require an explicit test and owner approval.
5. If no stop control or execution ledger is verified, escalate and do not claim the loop is contained.

### 9.6 External provider or infrastructure failure

1. Confirm provider status using an approved source; record observation time and affected service.
2. Apply only documented fallback/degraded behavior; do not invent contacts, contractual response expectations, or alternative routes.
3. Preserve local request/response identifiers and sanitized errors.
4. Escalate if user data, security, payments, or legal obligations may be affected.
5. Restore normal routing only after dependency checks and validation.

### 9.7 Approval boundary

Human authorization is required before destructive, irreversible, financial, legal, customer-notifying, security-control-weakening, or production-impacting actions unless an approved policy explicitly delegates that action with scope, safeguards, and audit requirements. An incident severity does not itself grant permissions.

## 10. Communication and Escalation

The Incident Commander maintains one source-of-truth incident record and identifies the approved internal channel. Channel names, distribution lists, customer status pages, provider contacts, and notification obligations are not established by the inspected repository and must be formally assigned.

- **Internal:** communicate incident ID, severity, affected boundary, known impact, current action, owner, uncertainty, and next update condition. Share sensitive details only with authorized responders.
- **Technical escalation:** IC → Technical Lead / Platform Operations / Application Engineering; add Security Lead for access, confidentiality, integrity, or evidence concerns.
- **Strategic escalation:** Founder / Strategic Authority for material user impact, risk acceptance, legal/financial/reputational matters, production-impacting decisions, or resource commitments.
- **Provider escalation:** use a verified contract/account channel; record case/reference ID and provider statements as attributed claims, not independent proof.
- **User communication:** only an authorized human approves audience, content, timing, legal/privacy review, and delivery channel. State confirmed impact, user actions if any, and when more information will be provided. Do not speculate or expose internal security details.
- **Status updates:** issue when material facts, impact, mitigation, or recovery state changes and at any cadence approved by the IC/Strategic Authority. No fixed external SLA is implied.

Each update should distinguish confirmed facts, current hypotheses, unknowns, decisions, and actions.

## 11. Recovery and Service Restoration

Recovery is a controlled change, not simply a return to HTTP success.

Before restoration, the Technical Lead and relevant Security/Platform owner must document:

- The incident cause or accepted residual uncertainty.
- Affected and required dependencies, with health/status evidence.
- The exact recovery action, owner, authorization, rollback/stop condition, and data scope.
- Data integrity checks and access-control/security checks.
- User journey or service validation criteria and an observation period selected for the incident.
- Monitoring source and responsible reviewer during heightened observation.
- Evidence that the incident is not recurring and no unsafe automation/replay is active.

Backups, point-in-time recovery, Storage backups, retention, restoration time, and data-loss objectives are **not verified** from the repository. BACKUP-001 exists as a draft available for architectural review, but is not approved as an operational standard and does not demonstrate that backups exist or can be restored. Proposed RTO/RPO values remain subject to Founder / Strategic Authority approval. If no approved and tested recovery path exists, record that limitation and seek an explicit business decision before any destructive or irreversible restore action.

After restoration, maintain increased observation until the IC and service owner accept the evidence or reopen/escalate the incident. Record residual risk and user-visible degradation.

## 12. Evidence and Audit Trail

Every incident must have a unique identifier, an event chronology, a named owner for each evidence item, and an access-controlled record.

Evidence handling requirements:

- Record source, collector, timestamp/timezone, method, and any transformation/redaction.
- Preserve an original copy when needed; hash or otherwise integrity-protect evidence only through an approved mechanism.
- Restrict access by least privilege; log access where the storage system supports it.
- Separate sensitive evidence from broadly shared status summaries.
- Record authorization, actor, command/action scope, result, and reason for every material response action.
- Do not alter source evidence to improve readability; create a sanitized derivative and document the relation.
- Retain evidence according to a formally approved schedule and applicable legal/privacy requirements.

No incident evidence-retention period or approved repository was found in the reviewed materials. The Founder/Strategic Authority, Security Lead, and qualified legal/privacy advisor must approve retention, access, deletion, and any preservation hold before operational adoption. Closure requires evidence inventory, open-risk disposition, communication record, required approvals, and post-incident action owners.
## 13. AI and Automation Incident Governance

AI and automation are treated as change-producing systems. Each workflow owner must document the authority, data scope, possible side effects, provider/dependency path, stop mechanism, and failure behavior before that workflow is considered operationally governed.

Minimum controls:

- **Execution authorization:** each action must be bound to an approved actor, workflow, environment, and scope. A model suggestion is not approval.
- **Scope restriction:** enforce least privilege and narrow data/action scope; do not pass secrets or unrelated user data to a model or automation.
- **Idempotency:** use a stable operation key where the underlying operation supports it. If idempotency is unavailable or outcome is ambiguous, mark the action UNKNOWN and reconcile before retry.
- **Retry limits:** every automated operation must declare its retry policy, maximum attempts, delay/backoff, and terminal error behavior before activation. If no approved policy is present, disable automatic retry for that operation or require human review.
- **Loop prevention:** use bounded triggers, deduplication, execution limits, and a documented stop/disable control. Repeated execution without a verified stop path is an incident.
- **Human escalation:** route authorization, safety, privacy, financial, legal, destructive, or ambiguous outcomes to a human decision-maker.
- **Traceability:** record workflow/version, actor/authorization, operation or correlation ID, timestamps, dependencies, decisions, result, and retries without logging secrets or unnecessary personal data.
- **Failure isolation:** prevent one failing provider or workflow from repeatedly invoking dependent actions; define safe degraded behavior.
- **Recovery:** do not replay uncertain or non-idempotent work automatically. Validate downstream state before resuming.

Repository evidence is limited: the AI Runtime has execution/metrics types and a RuntimeTelemetry implementation that writes objects to console; comments list external telemetry sinks as future integrations. The frontend contains optional automation integrations and a generic webhook path. No platform-wide autonomous recovery or self-governance capability is verified. Human oversight and an auditable stop decision remain required.

## 14. Incident Metrics

Track the following after an incident register and reliable timestamps are adopted:

| Metric | Definition | Interpretation |
|---|---|---|
| Mean Time to Detect (MTTD) | Average of detection timestamp minus incident start timestamp, only where a defensible start time exists. | Measures detection; do not infer start time without evidence. |
| Mean Time to Acknowledge (MTTA) | Average of first accountable responder acknowledgement minus report/detection receipt timestamp. | Measures routing and ownership, not remediation. |
| Mean Time to Recover (MTTR) | Average of validated restoration timestamp minus incident start timestamp, with the selected definition recorded. | State whether “recover” means service restored, integrity validated, or incident closed; do not mix definitions. |
| Recurrence rate | Incidents assessed as recurrence of a previously recorded root cause divided by the selected incident population and period. | Requires consistent cause taxonomy. |
| Severity distribution | Count and proportion of incidents by initial and final severity over a stated period. | Preserve reclassification history. |
| Failed recovery rate | Recovery attempts that fail validation or require rollback divided by all recorded recovery attempts. | Record what qualifies as an attempt. |
| Unresolved incident backlog | Count of open incidents by severity, age band, owner, and blocker. | Report missing owner/evidence separately. |

No historical values or performance results were found; none are asserted here. Metric definitions, source systems, reporting period, owner, privacy safeguards, and any targets require approval before dashboards or commitments are created.

## 15. Post-Incident Review

The review is blameless: it examines system conditions, control gaps, information flow, and decisions rather than assigning fault. Accountability for deliberate policy violations remains a separate governance matter.

For each SEV-1/SEV-2, security/privacy incident, failed recovery, or recurring incident, the IC schedules a review once evidence is stable. The Founder/Strategic Authority may require a review for other events.

Review record:

1. Concise incident summary, severity changes, categories, affected users/systems, and confidence.
2. Timeline with source and timestamp for each key event.
3. Direct and contributing causes; distinguish evidence from hypotheses.
4. Data, security, availability, financial, and user impact assessment.
5. What worked, what delayed detection/response, and where authority or evidence was unclear.
6. Containment and recovery actions, including reversals and residual risk.
7. Corrective and preventive actions with one accountable owner, priority, due date approved by that owner, and measurable verification.
8. Required policy, architecture, training, provider, privacy, or legal follow-up.
9. Independent verification of completed actions; “implemented” is not equivalent to “effective.”
10. Closure of the review record by the IC and required strategic/security approver.

Do not invent root cause to meet a review deadline. If unknown, retain “unknown” and assign the evidence work.

## 16. Governance and Continuous Improvement

- The Founder / Strategic Authority owns approval and risk acceptance. A designated policy owner maintains the document and version history.
- The Security Lead reviews security, privacy, evidence, and access-control sections; Platform Operations and Engineering review operational feasibility.
- Proposed changes follow repository/document change control and require review before adoption. No change to this draft alters deployed systems.
- Review this standard on the proposed schedule in §1, after material incidents, and after significant architecture/provider changes.
- Link corrective actions to the DREVAIA Canon and applicable security, privacy, deployment, and backup standards once those standards are approved.
- DREVAIA OS index marks itself ACTIVE and describes an Operations documentation layer (drevaia-os/docs/00_INDEX.md, lines 4–5, 17–25, 51–59). However, drevaia-os/docs/DREVAIA_OPS.md and drevaia-os/docs/operations/CHANGELOG.md are empty in the inspected checkout; DREVAIA Core is Draft. This standard is therefore a proposed operational companion, not proof of Canon approval.

## 17. Implementation Gap Register

Status terms: **VERIFIED IN SOURCE** means the source artifact is present; **PARTIAL** means only a code/document fragment exists; **UNVERIFIED** means operational behavior/configuration was not confirmed; **MISSING IN REVIEWED REPOSITORY** means no corresponding artifact was found in the bounded inspection, not that it cannot exist elsewhere. Priorities are proposed ordering for owner review, not committed service levels.

| ID | Requirement | Current evidence | Status | Missing capability/evidence | Recommended action | Responsible role | Priority | Verification method |
|---|---|---|---|---|---|---|---|---|
| IR-01 | Approved incident policy, intake, owner, and escalation path | No root docs/incident standard found before this draft; DREVAIA_OPS.md and Operations changelog are empty. | MISSING IN REVIEWED REPOSITORY | Approval, named owner/IC deputies, intake channel, fallback, contact/access control. | Approve this standard; assign accountable roles and a tested intake path. | Founder / Strategic Authority | P0 | Signed approval; tabletop report showing report-to-owner routing. |
| IR-02 | Browser error capture and alerting | Sentry dependency/init source exists (package.json:41–42); src/sentry.ts:1–14 reads VITE_SENTRY_DSN, sets tracesSampleRate to 1.0, and src/main.tsx:1 imports the initializer. | PARTIAL / UNVERIFIED operationally | Per-environment configuration, event receipt, alert rules, access, retention, owner, sampling/PII review. | Verify configuration and one controlled non-production event; define alert ownership and privacy policy. | Platform Operations + Security Lead | P1 | Approved configuration inventory and reviewed event/alert evidence; no secret values in this document. |
| IR-03 | Product analytics separated from incident alerting | PostHog loader and page/session capture options exist in src/posthog.ts:4–42; src/main.tsx:2 imports it. | PARTIAL | Consent/privacy review, deployed collection evidence, retention and access; no incident escalation demonstrated. | Classify analytics as non-paging evidence unless an approved alert contract is established; review recording scope. | Security Lead + Product/Founder | P1 | Privacy/config review and controlled event check in approved environment. |
| IR-04 | Edge Function and Cloudflare operational logs | Edge handlers use console logging (for example supabase/functions/ai-runtime/index.ts:292–309); local function settings are in supabase/config.toml:2–48; Pages function source includes functions/api/subscribe.ts. | PARTIAL / UNVERIFIED operationally | Deployed settings, log access/retention, alert rules, correlation, deployment ownership and rollback. | Inventory each deployed component and verify its supported logs, alerts, retention, and rollback procedure. | Platform Operations | P1 | Read-only configuration review and approved synthetic non-production error/alert validation. |
| IR-05 | AI Runtime execution observability and data minimization | RuntimeTelemetry logs execution and metrics objects; code comments list external sinks as future integrations. | PARTIAL | Durable sink, correlation, error taxonomy, redaction, retention, alerting, and exposure review for logged fields. | Define a sanitized event contract and retention/access rules before centralizing or expanding logs. | AI Runtime Technical Lead + Security Lead | P1 | Static field review and synthetic event validation against approved schema. |
| IR-06 | Safe logging of personal/provider data | src/services/automation.ts:125 logs an email identifier; functions/api/subscribe.ts:76–80 logs provider response content on error and lines 95–96 logs caught errors. | VERIFIED IN SOURCE — RISK REQUIRES REVIEW | Approved redaction policy, access controls, retention, and proof logs exclude unnecessary personal/provider data. | Review and minimize logged fields before relying on these records operationally; assess any applicable privacy obligations. | Application Engineering + Security Lead | P0 | Code review plus sanitized synthetic error-path validation. |
| IR-07 | Automation ownership, stop controls, retries, and execution ledger | Optional integrations are declared in src/services/automation.ts:9–31; the webhook path is at 110–130 and Promise.allSettled at 185–200. n8n is mentioned in comments, but no n8n deployment artifact was found. | PARTIAL / UNVERIFIED | Per-workflow owner, retry limits, idempotency, kill/disable path, dedupe, execution history, alerting. | Inventory active workflows outside source claims; approve per-flow failure/retry/stop contract before operational reliance. | Automation Owner + Platform Operations | P1 | Workflow manifest, duplicate/fault scenario review, and approved synthetic test. |
| IR-08 | Backup and restoration | BACKUP-001 exists as a draft; active backup and restore capability remain unverified. | DRAFT STANDARD / UNVERIFIED capability | Backup scope, retention, access, restore procedure, integrity checks, tested recovery objectives. | Review and approve BACKUP-001; separately verify backup coverage and do not claim recoverability before a restore exercise passes. Proposed RTO/RPO values require Founder / Strategic Authority approval. | Founder + Platform Operations | P0 | Approved plan and separately authorized restore test with synthetic/non-production data. |
| IR-09 | Deployment and rollback governance | package.json:6–10 contains local Vite scripts only; Pages Function source exists, but no Wrangler/deployment manifest or deploy script was found in reviewed configuration. | PARTIAL / UNVERIFIED | Environments, release approver, artifact provenance, rollback trigger/procedure, deployed version correlation. | Document actual release path and prove rollback in a non-production environment. | Platform Operations + Application Engineering | P1 | Change record, deployment inventory, and approved rollback exercise. |
| IR-10 | Roles, on-call coverage, and delegated authority | Roles are proposed in this draft; no roster/rota or delegated authority record found. | MISSING IN REVIEWED REPOSITORY | Named primary/deputies, coverage expectations, contact path, authority matrix. | Assign real individuals and approved coverage; document safe fallback when unavailable. | Founder / Strategic Authority | P0 | Approved role roster and tabletop escalation exercise. |
| IR-11 | Incident evidence retention and access | No approved incident repository, retention period, legal hold, or access policy found in reviewed docs. | MISSING IN REVIEWED REPOSITORY | Approved system, retention, deletion, evidence custody, access audit, privacy/legal rules. | Obtain Security and legal/privacy approval before operational evidence collection at scale. | Security Lead + Founder | P1 | Approved policy and access-control review. |
| IR-12 | Incident metrics and trend reporting | Metric definitions are proposed in §14; no historical metrics or reporting pipeline verified. | PROPOSED / UNVERIFIED | Authoritative timestamps, owners, definitions, dashboard source, quality checks. | Approve definitions and data sources before reporting targets or historical trends. | Incident Policy Owner + Platform Operations | P2 | Reconcile sample records manually, then validate any approved reporting pipeline. |
| IR-13 | Canon alignment and policy adoption | DREVAIA OS index is marked ACTIVE; Core is Draft; Ops document is empty. | PARTIAL | Approved status of this standard and formal linkage to authoritative security/privacy/backup policies. | Obtain architecture/security review and explicit founder approval; update document index only under separate document change control. | Founder / Strategic Authority | P1 | Approval record and reviewed cross-reference set. |

## 18. Approval and Readiness

The following states are separate and must not be conflated:

| Readiness state | Current status |
|---|---|
| Document created | This draft is created in the repository; creation alone is not approval. |
| Architecture reviewed | Pending review by the accountable architecture and security reviewers. |
| Policy approved | Pending explicit Founder / Strategic Authority approval and named policy owner. |
| Controls implemented | Mixed and unverified. Some source integrations exist; operational alerting, roles, evidence handling, backup/restore, and deployment governance are not established by this review. |
| Controls tested | Not demonstrated by this documentation task. No tests or incident exercises were run. |
| Operational readiness demonstrated | NOT DEMONSTRATED. It requires approved ownership, verified environment inventory, tested intake/escalation, evidence controls, recovery procedure, and an exercise with recorded corrective actions. |

Before adoption, reviewers must approve severity/escalation policy, role assignments, authorized communication paths, privacy/logging controls, evidence repository/retention, backup and recovery references, service inventory, deployment/rollback process, and any proposed response targets. Open gaps may be accepted only by the authority named in the relevant policy and must remain visible with owner and due date.

This document does not declare DREVAIA operationally ready, does not assert that listed providers are configured or healthy, and does not authorize production or external-provider actions.

