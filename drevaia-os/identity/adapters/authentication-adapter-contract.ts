/**
 * DREVAIA OS
 * Authentication Adapter Contract v0.8.23
 *
 * Purpose:
 * Define the provider-agnostic boundary between an external
 * authentication system and the DREVAIA OS identity model.
 *
 * Architectural role:
 *
 *   External Authentication Provider
 *              ↓
 *      Authentication Adapter
 *              ↓
 *      AuthenticatedPrincipal
 *              ↓
 *       DREVAIA OS Identity
 *
 * This contract does NOT:
 * - implement authentication
 * - validate passwords
 * - validate credentials
 * - issue tokens
 * - refresh tokens
 * - manage sessions
 * - authorize actions
 * - grant permissions
 * - evaluate governance
 * - evaluate mutation risk
 * - create mutation authorizations
 * - execute mutations
 * - depend on Supabase
 * - depend on PostgreSQL
 * - depend on HTTP
 * - depend on JWT
 * - depend on React
 * - depend on n8n
 *
 * Authentication establishes identity.
 * The adapter translates that authenticated identity into
 * the canonical DREVAIA OS AuthenticatedPrincipal.
 */

import type { AuthenticatedPrincipal } from "../authenticated-principal-contract.ts";

/**
 * ============================================================
 * External Authentication Identity
 * ============================================================
 *
 * Represents the minimum identity information supplied by an
 * external authentication boundary after authentication has
 * already succeeded.
 *
 * The Authentication Adapter is responsible for translating
 * this external representation into the canonical
 * AuthenticatedPrincipal.
 *
 * The concrete provider may contain additional information,
 * but this contract deliberately does not model provider-specific
 * fields.
 */

export interface ExternalAuthenticatedIdentity {
  readonly externalSubjectId: string;
  readonly actorType: AuthenticatedPrincipal["actorType"];
}

/**
 * ============================================================
 * Authentication Adapter Result
 * ============================================================
 *
 * A successful adaptation produces the canonical
 * AuthenticatedPrincipal.
 *
 * A failed adaptation must fail closed and MUST NOT produce
 * a partial or ambiguous principal.
 */

export interface AuthenticationAdapterResult {
  readonly authenticated: boolean;
  readonly principal: AuthenticatedPrincipal | null;
  readonly reason: string;
}

/**
 * ============================================================
 * Authentication Adapter Contract
 * ============================================================
 *
 * The concrete adapter must:
 *
 * 1. Require an externally authenticated identity.
 * 2. Reject missing identity.
 * 3. Reject blank external subject identifiers.
 * 4. Preserve the external subject identity.
 * 5. Produce the canonical AuthenticatedPrincipal.
 * 6. Preserve the actor type.
 * 7. Never invent identity.
 * 8. Never change actor type without an explicit trusted mapping.
 * 9. Never grant permissions.
 * 10. Never grant authority.
 * 11. Never make governance decisions.
 * 12. Never evaluate mutation risk.
 * 13. Never create mutation authorization.
 * 14. Never execute mutations.
 * 15. Remain independent from authentication providers.
 * 16. Remain independent from persistence providers.
 * 17. Remain independent from transport protocols.
 * 18. Fail closed on malformed input.
 */

export interface AuthenticationAdapterContract {
  adapt(
    identity: ExternalAuthenticatedIdentity,
  ): Promise<AuthenticationAdapterResult>;
}

/**
 * ============================================================
 * Security Invariants
 * ============================================================
 *
 * These invariants define the security boundary between an
 * external authentication system and DREVAIA OS identity.
 */

export const AUTHENTICATION_ADAPTER_SECURITY_INVARIANTS = [
  "authenticated-identity-required",
  "external-subject-id-required",
  "external-subject-id-must-not-be-blank",
  "canonical-principal-required-on-success",
  "external-identity-preserved",
  "actor-type-preserved",
  "no-identity-invention",
  "no-unauthorized-actor-type-substitution",
  "no-permission-grant",
  "no-authority-grant",
  "no-governance-decision",
  "no-risk-evaluation",
  "no-mutation-authorization",
  "no-mutation-execution",
  "authentication-provider-agnostic",
  "persistence-provider-agnostic",
  "transport-provider-agnostic",
  "fail-closed-on-malformed-input",
] as const;