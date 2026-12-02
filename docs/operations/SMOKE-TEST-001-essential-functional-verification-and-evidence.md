# SMOKE-TEST-001 — Essential Functional Verification and Evidence Report

## 1. Document Control

| Field | Value |
|---|---|
| ID / version | SMOKE-TEST-001 / 0.1 |
| Status | Draft evidence report; functional readiness not demonstrated |
| Repository | DREVAIA app local checkout |
| Owner | Founder / Strategic Authority pending test-owner assignment |
| Scope | RC1 preparation; source review and safe local static checks |
| Approval | Founder and Engineering, Security and Operations reviewers |
| Related | INCIDENT-001 (Draft), BACKUP-001 (Draft), DREVAIA OS index and relevant security/architecture records |

This is evidence documentation only. It does not authorize deployment, database access, payment tests, external provider tests, recovery, or a production-readiness claim.

## 2. Purpose and Verification Scope

Identify essential user-facing/backend capabilities, execute only safe local checks, and distinguish source evidence from functioning services. Scope: repository structure, routing, auth source, project/knowledge persistence, library/ebook, AI Runtime, Supabase declarations, newsletter/automation, observability, available tests, and payment dependencies for exclusion only.

No server/browser was started. No database, external API, production system, payment or AI provider was accessed.

## 3. Verification Principles and Evidence Rules

- PASS — executed check passed with objective evidence.
- PARTIAL — limited evidence exists; important behavior remains unverified.
- FAIL — an executed check demonstrated failure.
- NOT VERIFIED — evidence is insufficient.
- BLOCKED — safe verification unavailable within current permissions/dependencies.
- EXCLUDED — outside authorization.

Source does not prove deployment or runtime. Typecheck is not a user journey; local config is not deployed config; route declarations do not prove rendering. No item is FAIL merely because it was not tested. References use repository paths/lines where available. No .env values or secrets were read or reproduced.

## 4. Application Architecture Overview

React/Vite/TypeScript mounts from src/main.tsx and src/App.tsx; routes are in src/app/router/routes.tsx. package.json:6–10 declares dev/build/prerender/preview, no test script. Backend source includes Supabase Edge Functions, a Deno AI Runtime and relational repositories. Ebook assets are in source. None proves deployment or populated data.

drevaia-os/docs/00_INDEX.md is marked ACTIVE and names n8n, OpenAI, Supabase and Storage in its execution architecture; DREVAIA Core is Draft. These are architecture references, not operational evidence.

## 5. Critical User Journeys

| ID | Journey | Source | Result |
|---|---|---|---|
| J-01 | Open localized home and navigate | main.tsx; router/routes.tsx | NOT VERIFIED in browser |
| J-02 | Sign up/sign in, restore session, profile | useAuth.tsx; auth.ts; AuthPage/ProfilePage | PARTIAL — source only; no account used |
| J-03 | Generate/review/save editorial project | AIStudioPage; AIStudioService; AI Runtime | NOT VERIFIED; no AI call |
| J-04 | Save/retrieve project-linked knowledge | AIProjectsRepository; KnowledgeRepository | PARTIAL — static path only |
| J-05 | Browse library/books/ebook | LibraryPage; BookDetailPage; ebook assets | PARTIAL; source only, no DB/render test |
| J-06 | Newsletter registration | LeadMagnetPage; functions/api/subscribe.ts; newsletter Edge Function | NOT VERIFIED — Brevo path found; not called |
| J-07 | Purchase/receive ebook | checkout/provider references | EXCLUDED; access/delivery NOT VERIFIED |
| J-08 | Detect/handle service failure | Sentry/console/runtime source | PARTIAL — static only; no failure injection |

## 6. Frontend and Navigation Verification

src/main.tsx imports Sentry and PostHog setup, mounts providers and React; src/App.tsx wraps AuthProvider and BrowserRouter. routes.tsx declares home, library, books, blog, onboarding, portal, studio and auth callback paths (routes.tsx:37–150 and following declarations).

**PASS — static typecheck only:** application and Vite configuration no-emit checks passed (§14). No server/browser ran; startup, rendering, navigation, lazy loading, responsive layout, assets and visible failure states are NOT VERIFIED. Source search found no React ErrorBoundary or Sentry.ErrorBoundary; this does not rule out local handling.

## 7. Authentication and Authorization Verification

AuthProvider initializes Supabase session, listens for auth changes, loads profile and exposes sign-up, sign-in, Google sign-in, sign-out, password reset and profile update (useAuth.tsx:24–139; services/auth.ts). ProfilePage and AIStudioPage have page-level auth/loading checks (ProfilePage.tsx:51–60, 105–113; AIStudioPage.tsx:74–75, 147–155).

No account was created/used. Session persistence, OAuth, invalid credentials, expiry, profile retrieval, server authorization, RLS and cross-user isolation are NOT VERIFIED. No single global protected-route component was found; page checks and database policy must be evaluated together. Local JWT declarations do not prove deployed settings.

## 8. Core Business Functionality Verification

AIStudioService delegates generation and saves/updates a project, then saves knowledge separately (AIStudioService.ts:31–110). Project repository has save/update/list/get/favorite methods (AIProjectsRepository.ts:67–89, 140–208, 213–220); knowledge repository saves/retrieves entries (KnowledgeRepository.ts:20–48, 50–85). Separate calls do not prove transactionality.

LibraryPage queries books and uses an empty list after query error (LibraryPage.tsx:144–170). Ebook assets exist in source; functions/ebook.ts redirects to Payhip (1–3). This does not prove private library access, entitlement enforcement or recovery. Browser storage for preferences/history is device-local.

No project, knowledge, library or ebook workflow was executed. Schema completeness, RLS, ownership, consistency, races and user-visible behavior remain NOT VERIFIED.

## 9. AI Runtime Verification

supabase/functions/ai-runtime/index.ts registers a Deno handler and dispatches to a workflow executor; bootstrap/workflows.ts registers workflows. Editorial workflow records telemetry on success/error (create-editorial-edition.ts:327–333, 365–446). supabase/config.toml declares local JWT settings, not deployed status.

RuntimeTelemetry.ts:21–45 describes integrations as future work and logs to console. No AI call, Edge Function request, workflow execution, quality check, failure injection or telemetry delivery occurred. Deployed availability, credentials, quota, persistence and traceability are NOT VERIFIED.

## 10. Supabase and Backend Verification

src/lib/supabase.ts constructs the frontend client; repositories use it. supabase/config.toml:2–48 contains local function declarations/JWT flags. Edge Function source has request/error handling; this does not prove deployment.

No Supabase request or database connection occurred. Live schema, applied migrations, RLS/grants, JWT settings, secrets, endpoint availability, latency, logs and integrity are NOT VERIFIED. Environment values were not read.

## 11. Integrations and Automation Verification

functions/api/subscribe.ts and supabase/functions/newsletter-welcome/index.ts call Brevo (subscribe.ts:2, 55–80; newsletter-welcome/index.ts:28–71). src/services/automation.ts references optional email/webhook integrations; DREVAIA OS index mentions n8n. Static dependencies only.

No external call occurred. Provider configuration/delivery/retries, webhook behavior, n8n deployment/workflows, duplicate handling and alerts are NOT VERIFIED.

## 12. Payment Scope and Explicit Exclusions

Payment dependencies, checkout route and provider-function references were identified only to understand boundaries. No payment implementation or Mercado Pago security code was tested or audited.

**EXCLUDED:** payment tests, Mercado Pago security review, provider calls, sandbox/live transactions, entitlement changes and payment-readiness conclusions. Payment validation remains for its separately authorized review.

## 13. Observability and Error Handling Verification

src/main.tsx imports Sentry and PostHog initialization; src/sentry.ts and src/posthog.ts contain client instrumentation; RuntimeTelemetry.ts:29–45 logs execution data. Other source contains error logging and fallback branches.

Live configuration, events, alerts, sampling/privacy, retention, operator access, source maps and production ingestion are NOT VERIFIED. No runtime failure was triggered. No global ErrorBoundary was found in the inspected source search.

## 14. Test Execution Results

Two no-emit checks used the already-installed local TypeScript compiler; no application artifacts were emitted.

| Command | Purpose | Result |
|---|---|---|
| .\node_modules\.bin\tsc.cmd --noEmit --project tsconfig.app.json --pretty false | Frontend typecheck | PASS — exit 0; no diagnostics |
| .\node_modules\.bin\tsc.cmd --noEmit --project tsconfig.node.json --pretty false | Vite config typecheck | PASS — exit 0; no diagnostics |

package.json has no test script. DREVAIA OS contract files and drevaia-os/tests/verify-contracts.ts exist, but are not user-journey tests and were not run. A shared financial-events test exists but was excluded as payment-related. No browser test, build, server startup, Deno test, database test, external integration or end-to-end test was run.

Status summary: PASS=2 for the two static typecheck commands only (J-09 is the corresponding static-check record); end-to-end user-journey PASS=0; FAIL=0 demonstrated; BLOCKED=0 verification IDs in the §15 matrix. The remaining in-scope functional records are PARTIAL or NOT VERIFIED, and payment behavior (J-07) is EXCLUDED. Database/provider-dependent execution was not attempted under the stated access boundary; those activities are not executed BLOCKED test results.

## 15. Functional Findings and Defect Register

No runtime test demonstrated a defect; entries are gaps, not FAIL results.

| Verification ID | Expected behavior | Method and actual evidence | Result | Limitations / related finding | Recommended next action |
|---|---|---|---|---|---|
| J-01 | Home and essential navigation render and links resolve | Static route/entry inspection; TypeScript no-emit passed | NOT VERIFIED | No browser/server run; ST-09 | Authorized local browser smoke |
| J-02 | Session lifecycle and protected behavior match account state | Static AuthProvider and page checks | PARTIAL | No account, OAuth, deployed policy or RLS test; ST-03 | Synthetic auth and access tests in approved isolation |
| J-03 | Editorial generation returns a valid edition and saves it | Service/workflow source inspection | NOT VERIFIED | No AI request, provider, database or user flow; ST-06 | Use mocks or separately approved non-production endpoint |
| J-04 | Project-associated knowledge persists and can be retrieved | Repository/service inspection shows separate project and knowledge calls | PARTIAL | No DB, atomicity or consistency validation; ST-04 | Define and verify partial-failure behavior |
| J-05 | Library displays catalog and reports query failure safely | LibraryPage query/error branch inspection | PARTIAL | No rendering or database test; ST-09 | Test success/empty/error states with synthetic backend |
| J-06 | Newsletter registration reports provider result safely | Source inspection of form and Brevo functions | NOT VERIFIED | No external request or configured test tenant; ST-07 | Mock provider or use approved sandbox |
| J-07 | Purchase grants only verified ebook access | Scope review only | EXCLUDED | Payment/fulfillment audit is separately authorized; ST-08 | Use separate approval and evidence |
| J-08 | Runtime/application failures are visible and traceable | Sentry/PostHog imports and console telemetry inspected | PARTIAL | No live ingestion/alerts/failure injection; ST-02, ST-05 | Test controlled failure and operator alert path |
| J-09 | Included frontend and Vite TypeScript projects typecheck | Executed local no-emit checks | PASS | Static check only; not behavior/build validation | Keep as a narrow regression check |

| ID | Finding/status | Impact | Next action |
|---|---|---|---|
| ST-01 | No package test command/user-journey suite identified | Behavior not repeatably checked | Approve isolated non-networking test strategy |
| ST-02 | No global error boundary found in source search | Render failures may lack consistent handling | Review boundary and test controlled failure |
| ST-03 | Auth source only; no runtime policy evidence | Session/access unknown | Later test synthetic auth/RLS in approved isolation |
| ST-04 | Project and knowledge saved separately | Partial persistence can leave incomplete state | Define and verify consistency/recovery |
| ST-05 | RuntimeTelemetry logs to console | Durable trace/alert not established | Define persistent telemetry and retention |
| ST-06 | Backend/provider availability unknown | UI may fail despite typecheck | Validate with approved isolated backend |
| ST-07 | Newsletter/automation untested | Delivery/retry/replay unknown | Use mocks or authorized sandbox later |
| ST-08 | Payment excluded | Purchase/delivery cannot count as verified | Separate authorized payment review |
| ST-09 | Browser rendering not exercised | Broken UI/navigation may remain | Authorize local browser smoke journey |
| ST-10 | Incident/backup readiness not demonstrated | No recovery assurance | Complete separate policy/recovery gates |

## 16. Dependencies, Blockers and Unverified Areas

- No package test script/browser automation config found in reviewed root configuration.
- Contract runner checks contracts, not full product journeys; not run.
- Auth/Supabase/AI/newsletter/analytics depend on provider configuration not read/contacted.
- Edge Functions were not executed; deployed runtime unknown.
- Database schema, data, RLS/grants and migration state not inspected.
- Browser rendering/accessibility needs a browser/server check; none started.
- Payment, especially Mercado Pago security, is excluded.
- INCIDENT-001 and BACKUP-001 are drafts and prove no response/recovery capability.
- Future tests need synthetic environment/data, external-call mocks, reset boundaries and separate service/network authorization.

## 17. RC1 Functional Readiness Assessment

**PARTIAL — NOT READY TO CLAIM ESSENTIAL FUNCTIONAL READINESS.**

Two static TypeScript checks passed. Source shows routes and implementations for auth, AI Studio, persistence, library, newsletter and observability. No critical journey ran end to end; backend/provider status is unknown. No FAIL is claimed because no functional test failed.

This report can support planning for the next preparation stage, but not an RC1 functional-readiness decision, production readiness, resilience/disaster recovery, payment-security approval or deployment. Remaining evidence: approved safe test configuration, isolated backend, executed user journeys, authorization/data-integrity checks, failure-state testing and separate payment review.

## 18. Approval and Next Actions

1. Approve test scope and synthetic boundary.
2. Assign test owner and isolated config without exposing credentials.
3. Identify/add repeatable journeys with no production/external side effects.
4. Verify startup/navigation, auth success/failure, project/knowledge persistence and library error behavior.
5. Test AI with mocks or separately authorized non-production access; no real credits without approval.
6. Test newsletter/automation with mocks or controlled sandbox.
7. Complete payment validation under separate authorization.
8. Record/retest defects; do not treat typecheck/build as workflow validation.
9. Keep INCIDENT-001 and BACKUP-001 approval/recovery gates separate.

Change-control: this is the only file created for SMOKE-TEST-001. No existing source, configuration, document or test data was modified. No database or external service was accessed. No .env/secrets were read. No Git, Docker, SQL, migration, deployment, payment, AI-provider or other external operation was performed.
