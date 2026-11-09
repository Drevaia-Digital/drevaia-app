/**
 * DREVAIA OS
 * Control Plane — Evaluation Contract v0.5
 */

import type {
  GovernanceActor,
  GovernanceDecision,
} from "../types/governance";

import type { AuditEvent } from "../types/audit";

import type {
  RiskAssessment,
  RiskLevel,
} from "../types/risk";

import type {
  PermissionAction,
  PermissionDefinition,
} from "../types/permission";

import type {
  PermissionEvaluationResult,
} from "../permissions/permission-contract";

import type {
  CapabilityAuthorizationResult,
} from "../authorization/capability-authorization-contract";

import type {
  ToolAuthorizationResult,
} from "../authorization/tool-authorization-contract";

import type {
  PolicyDefinition,
  PolicyEvaluationResult,
} from "../policy/policy-contract";

export interface ControlPlaneEvaluationInput {
  readonly actorId: string;
  readonly actorType: GovernanceActor;

  readonly capabilityId: string;
  readonly toolId: string;

  readonly action: string;

  readonly resourceType: string;
  readonly resourceId: string;

  readonly permissionAction: PermissionAction;
  readonly permissions: readonly PermissionDefinition[];

  readonly policies: readonly PolicyDefinition[];

  readonly scope?: string;

  readonly riskLevel: RiskLevel;
  readonly reversible: boolean;
  readonly blastRadius: RiskAssessment["blastRadius"];

  readonly executionId?: string;
  readonly reasons?: readonly string[];
  readonly metadata?: Readonly<Record<string, unknown>>;
}

export interface ControlPlaneEvaluationResult {
  readonly capability: CapabilityAuthorizationResult;
  readonly policy?: PolicyEvaluationResult;
  readonly tool?: ToolAuthorizationResult;
  readonly permission?: PermissionEvaluationResult;
  readonly risk?: RiskAssessment;
  readonly governance?: GovernanceDecision;
  readonly audit: AuditEvent;
}

/**
 * Mutation Evaluation — Control Plane Contract
 *
 * Represents a mutation evaluated by the Mutation Engine
 * and recorded by the central Audit Trail.
 *
 * Evaluation does not execute the mutation.
 */

import type {
  MutationEvaluationResult,
} from "../mutation/mutation-contract";

export interface MutationControlPlaneEvaluationResult {
  readonly mutation: MutationEvaluationResult;
  readonly audit: AuditEvent;
}