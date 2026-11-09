/**
 * DREVAIA OS
 * Authenticated Principal Contract v0.8.22
 *
 * Purpose:
 * Define the provider-agnostic identity established by a trusted
 * authentication boundary.
 *
 * Architectural role:
 *
 *   External Authentication Provider
 *              ↓
 *      Authentication Adapter
 *              ↓
 *      Authenticated Principal
 *              ↓
 *        Control Plane
 *
 * This contract does NOT:
 * - authenticate credentials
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
 * Authorization determines what that identity may do.
 *
 * These responsibilities MUST remain separate.
 */

import type {
  GovernanceActor,
} from "../control-plane/types/governance";

/**
 * ============================================================
 * Authenticated Principal
 * ============================================================
 *
 * Represents an identity that has already been established by a
 * trusted authentication boundary.
 *
 * principalId:
 *   Stable domain identity of the authenticated actor.
 *
 * actorType:
 *   Canonical DREVAIA actor classification.
 *
 * The principal does not contain permissions or authority
 * decisions.
 */

export interface AuthenticatedPrincipal {
  readonly principalId: string;

  readonly actorType:
    GovernanceActor;
}

/**
 * ============================================================
 * Principal Validation Result
 * ============================================================
 */

export interface AuthenticatedPrincipalValidationResult {
  readonly valid: boolean;

  readonly reason: string;
}

/**
 * ============================================================
 * Principal Contract
 * ============================================================
 *
 * Implementations are responsible only for validating the
 * structural integrity of an already authenticated principal.
 *
 * They MUST NOT perform authorization decisions.
 */

export interface AuthenticatedPrincipalContract {
  validate(
    principal: AuthenticatedPrincipal,
  ): Promise<AuthenticatedPrincipalValidationResult>;
}

/**
 * ============================================================
 * Security Invariants
 * ============================================================
 */

export const AUTHENTICATED_PRINCIPAL_SECURITY_INVARIANTS = [
  "principal-required",
  "principal-id-required",
  "principal-id-must-not-be-blank",
  "actor-type-required",
  "actor-type-must-use-governance-vocabulary",
  "no-permissions-in-principal",
  "no-authority-in-principal",
  "no-governance-decision-in-principal",
  "no-mutation-authorization-in-principal",
  "authentication-only",
  "authorization-separation",
  "provider-agnostic",
  "framework-independent",
  "fail-closed-on-invalid-principal",
] as const;