/**
 * DREVAIA OS
 * Control Plane — Policy Contract v0.5
 */

import type { PermissionAction } from "../types/permission.ts";

export type PolicyDecision =
  | "allow"
  | "review"
  | "deny";

export interface PolicyDefinition {
  readonly id: string;
  readonly resource: string;
  readonly action: PermissionAction;

  readonly scope?: string;
  readonly actorId?: string;
  readonly capabilityId?: string;
  readonly toolId?: string;

  readonly decision: PolicyDecision;
  readonly reason: string;
}

export interface PolicyEvaluationInput {
  readonly actorId: string;
  readonly resource: string;
  readonly action: PermissionAction;

  readonly scope?: string;
  readonly capabilityId?: string;
  readonly toolId?: string;

  readonly policies: readonly PolicyDefinition[];
}

export interface PolicyEvaluationResult {
  readonly decision: PolicyDecision;
  readonly actorId: string;
  readonly resource: string;
  readonly action: PermissionAction;

  readonly matchedPolicyId?: string;
  readonly reason: string;
}