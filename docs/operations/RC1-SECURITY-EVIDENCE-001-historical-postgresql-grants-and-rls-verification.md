# RC1-SECURITY-EVIDENCE-001 — Historical PostgreSQL Grants and RLS Verification Record

## 1. Document Control

| Field | Value |
|---|---|
| Document ID | RC1-SECURITY-EVIDENCE-001 |
| Version | 0.1 |
| Status | Historical evidence record; not a current-state verification or security approval |
| Scope | Owner-supplied historical PostgreSQL/Supabase grant, RLS, and function-privilege findings summarized in this record |
| Record owner | Project owner; operational evidence custodian not established here |
| Approval | No security or RC1 approval is granted by this record |
| Related documents | `CHECKLIST-RC1-release-readiness-and-exit-criteria.md`; `RC1-CLOSURE-PLAN-consolidated-remediation-and-evidence-roadmap.md`; `BACKUP-001-backup-recovery-and-business-continuity-standard.md` |

This record preserves the historical results supplied by the project owner. It does not assert that the same database, schema, grants, policies, functions, or role memberships exist today.

## 2. Purpose and Evidence Provenance

The purpose is to retain reported historical results for selected PostgreSQL/Supabase grants, row-level security (RLS), function execution privileges, default privileges, and direct access to `public.ai_jobs`.

The evidence source is the historical audit material supplied by the project owner for this task. The original execution date, database/project identity, connection context, query text, raw query outputs, and independent reviewer are **not supplied in the available evidence**. They are recorded as missing rather than reconstructed.

No database query or connection was made while preparing this document. No historical result below is presented as a fresh observation.

## 3. Verification Scope

The supplied historical findings cover four tables (`public.books`, `public.blog_posts`, `public.drevaia_posts`, and `public.subscribers`), two cleanup functions, one public RPC, PostgreSQL default privileges, and direct DML restrictions for `public.ai_jobs`.

The source material gives PASS outcomes for those named controls and specifies selected policy and privilege details. It does not provide every underlying role grant, policy definition, query, object owner, schema privilege, database identity, or execution output. Unspecified details remain **UNVERIFIED / PROVENANCE MISSING** and are not inferred.

## 4. `public.books` — Grants and RLS

| Control | Historical reported result | Preserved detail and limitation |
|---|---|---|
| Permissions | PASS | The historical audit reported the permissions check as passing. The complete per-role grant list and privilege query output were not supplied. |
| RLS | PASS | The historical audit reported RLS as passing. The policy name, command, role list, and complete policy inventory were not supplied. |
| SELECT policy | Reported policy present | `USING (true)`. Every row covered by this policy is publicly readable to a caller able to reach the policy through the applicable grants. The policy does not restrict rows by ownership or publication state. |

This records the reported configuration and its direct access implication. It does not determine whether public readability is intended or acceptable for current RC1 data.

## 5. `public.blog_posts` — Grants and RLS

| Control | Historical reported result | Preserved detail and limitation |
|---|---|---|
| Permissions | PASS | Per-role grants and raw output were not supplied. |
| RLS | PASS | Complete policy definitions, names, commands, roles, `USING`, and `WITH CHECK` expressions were not supplied. |

No additional grant or policy details are inferred.

## 6. `public.drevaia_posts` — Grants and RLS

| Control | Historical reported result | Preserved detail and limitation |
|---|---|---|
| Permissions | PASS | The historical audit reported the permissions check as passing. The complete per-role grant list and raw output were not supplied. |
| RLS | PASS | The historical audit reported RLS as passing. The full policy inventory was not supplied. |
| Public SELECT condition | Reported policy condition | `status = 'published' AND published_at IS NOT NULL`. The policy name, exact command/role metadata, and complete expression as returned by PostgreSQL were not supplied beyond this condition. |

The recorded condition is retained verbatim as supplied; it is not represented as proof of current publication-policy behavior.

## 7. `public.subscribers` — Grants and RLS

| Control | Historical reported result | Preserved detail and limitation |
|---|---|---|
| Permissions | PASS | `anon` was reported to have `INSERT` only. No direct `SELECT`, `UPDATE`, or `DELETE` was reported for `anon` or `authenticated`. Other role grants and full grant output were not supplied. |
| RLS | PASS | The historical audit reported RLS as passing. The complete policy inventory was not supplied. |
| INSERT policy | Reported policy present | `WITH CHECK (true)`. The policy name and exact role/command metadata were not supplied. |

The permissive `WITH CHECK (true)` condition does not itself validate submitted fields or constrain abuse. Subscriber input validation, rate limiting, anti-abuse controls, and downstream handling remain unverified.

## 8. Internal Cleanup Functions

| Function | Historical result | Historical privilege/security details | Missing provenance/details |
|---|---|---|---|
| `cleanup_expired_cache()` | PASS | `SECURITY DEFINER = false`; execution denied to `anon` and `authenticated`; execution permitted to `service_role`. | Original catalog output, owner, full ACL, schema privileges, body, and execution date/database identity were not supplied. |
| `cleanup_old_rate_limits()` | PASS | `SECURITY DEFINER = false`; execution denied to `anon` and `authenticated`; execution permitted to `service_role`. | Original catalog output, owner, full ACL, schema privileges, body, and execution date/database identity were not supplied. |

The reported permission result is preserved. It does not establish whether either function was invoked, whether its implementation is safe, or whether effective privileges have changed since the historical audit.

## 9. `get_posts_paginated()` — Public RPC

| Function | Historical result | Historical privilege/security details | Missing provenance/details |
|---|---|---|---|
| `get_posts_paginated(integer, integer, text)` | PASS | Execution permitted to `anon` and `authenticated`; `SECURITY DEFINER = false`. | Full ACL, owner, function body, schema access, exact return type, query output, and execution date/database identity were not supplied. |

“Public RPC” here denotes the reported execution availability to the listed roles; it is not a current endpoint or behavior verification.

## 10. PostgreSQL Default Privileges

**Historical result: PASS.** The supplied audit reported no default grants to `anon`, `authenticated`, or `PUBLIC`.

The relevant schema(s), object classes, grantor/owner scope, exact catalog query, and raw output were not supplied. This result must not be generalized to every schema, object, role, or future default-privilege change without the original scope evidence.

## 11. `ai_jobs` — Direct Access Restrictions

**Historical result: PASS.** The supplied audit reported no direct `SELECT`, `INSERT`, `UPDATE`, or `DELETE` privileges on `public.ai_jobs` for `anon` or `authenticated`.

The complete grants for other roles, column-level privileges, RLS status and policies, schema privileges, effective role memberships, and raw query output were not supplied. The result is limited to the direct table privileges and roles explicitly stated above.

## 12. Consolidated Historical Results

| Object/control | Historical result | Current state established by this record? |
|---|---|---|
| `public.books` permissions | PASS | No |
| `public.books` RLS | PASS | No |
| `public.blog_posts` permissions | PASS | No |
| `public.blog_posts` RLS | PASS | No |
| `public.drevaia_posts` permissions | PASS | No |
| `public.drevaia_posts` RLS | PASS | No |
| `public.subscribers` permissions | PASS | No |
| `public.subscribers` RLS | PASS | No |
| `cleanup_expired_cache()` privileges/security attribute | PASS | No |
| `cleanup_old_rate_limits()` privileges/security attribute | PASS | No |
| `get_posts_paginated(integer, integer, text)` privileges/security attribute | PASS | No |
| PostgreSQL default privileges | PASS | No |
| `public.ai_jobs` direct access restrictions | PASS | No |

These entries reproduce reported historical outcomes only. They do not represent a newly executed audit or current RC1 control closure.

## 13. Security Observations and Limitations

1. **Historical evidence only:** all PASS labels originate from results supplied by the project owner.
2. **Provenance missing:** the original execution date, database identity, raw query outputs, exact query set, and reviewer record were not supplied. No values are invented here.
3. **No current-state verification:** this task did not connect to Supabase or execute queries; present-day schema, grants, policies, functions, and role memberships are unknown.
4. **Public books policy:** `public.books` has a reported SELECT policy `USING (true)`. All rows covered by that policy are publicly readable when applicable privileges and access paths permit the policy to apply.
5. **Subscriber insertion:** `anon` was reported to have direct INSERT only, with an INSERT policy `WITH CHECK (true)`. The historical result does not establish input validation or anti-abuse protections.
6. **Backend administration:** administrative backend operations and effective administrative controls were not verified.
7. **Scope limits:** the summarized findings do not establish the security of unlisted tables, views, RPCs, triggers, sequences, schemas, storage objects, APIs, or deployed settings.
8. **No approval inference:** historical PASS results are not current RC1 security approval and do not close current checklist criteria.

## 14. Unverified Backend Controls

The following remain unverified from the historical material available for this record:

- Current database/project identity and current schema state.
- Current effective grants, including role membership, inherited privileges, schema access, and column-level privileges.
- Full RLS policy inventories and effective behavior for all relevant roles.
- Administrative backend operations, privileged paths, and operational access controls.
- Current function owners, definitions, dependencies, ACLs, and execution behavior.
- Subscriber field validation, rate limits, abuse prevention, and monitoring.
- Whether the reported public read behavior is approved for all current rows and data classifications.
- Current RC1-candidate-specific authorization, ownership, and cross-principal isolation.

## 15. Current Verification Requirements

A future current-state verification record should be based on separately authorized, read-only catalog inspection against an explicitly identified non-production or production target, as appropriate. It should preserve the target identity and observation time without exposing credentials, and include the exact query text, complete redacted outputs, role/effective-privilege context, policy definitions, function metadata, scope, reviewer, and limitations.

Any runtime behavior, administrative operation, write test, or change to policies/privileges requires its own explicit authorization and a controlled test design. This document authorizes none of those activities. Historical results must not be reused as a substitute for current evidence.

## 16. RC1 Security Evidence Assessment

This record improves traceability of owner-supplied historical findings but does not satisfy current security verification. It does not establish effective authorization, current RLS behavior, administrative backend security, subscriber abuse resistance, or candidate-specific approval.

The existing `CHECKLIST-RC1` records SEC-02 as `NOT VERIFIED`, SEC-05 as `NOT APPROVED`, and the overall release position as not ready for RC1 authorization (see `CHECKLIST-RC1-release-readiness-and-exit-criteria.md`, §7 and §17). This historical record does not change those statuses. RC1 remains **NOT APPROVED**.

## 17. Traceability and Related Documents

| Reference | Relationship and boundary |
|---|---|
| `docs/operations/CHECKLIST-RC1-release-readiness-and-exit-criteria.md`, §7 (SEC-01–SEC-05) | Current checklist context for authentication, authorization, security configuration, privacy, and candidate-specific sign-off. Its statuses are not changed by historical results. |
| `docs/operations/CHECKLIST-RC1-release-readiness-and-exit-criteria.md`, §17 | Existing overall readiness assessment; remains not ready for release authorization. |
| `docs/operations/RC1-CLOSURE-PLAN-consolidated-remediation-and-evidence-roadmap.md`, §§2, 8, 18 | Roadmap context and unresolved effective RLS/ownership and security evidence. The roadmap remains a plan, not a verification source for the historical grants recorded here. |
| `docs/operations/BACKUP-001-backup-recovery-and-business-continuity-standard.md`, §§3, 5, 8, 17–18 | Related draft noting database access/security and backup evidence limitations; not a source for the historical grant results in this record. |

The historical audit material supplied by the project owner is the sole source for the PASS outcomes and privilege/policy details in §§4–12. Its missing provenance is documented in §2.

## 18. Approval and Next Actions

1. Preserve this record as historical evidence only; attach the original dated query outputs and target identity if they become available, without altering this record's historical scope.
2. Obtain separately authorized current-state evidence before making claims about present grants, RLS, function privileges, default privileges, or `ai_jobs` access.
3. Verify subscriber validation and anti-abuse controls through an appropriately authorized review.
4. Review whether public readability of all `public.books` rows covered by `USING (true)` is intended and approved; do not infer approval from the historical PASS.
5. Keep current checklist statuses and RC1 approval gates unchanged unless new evidence is independently reviewed and accepted.

This record is not a security approval, operational authorization, database-access authorization, or RC1 release decision.