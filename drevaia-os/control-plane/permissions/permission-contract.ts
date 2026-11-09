/**
 * DREVAIA OS
 * Control Plane — Permission Engine Contract v0.1
 */

import type {
  PermissionAction,
  PermissionDefinition,
} from "../types/permission.ts";

export interface PermissionEvaluationInput {
  readonly actorId: string;

  readonly resource: string;
  readonly action: PermissionAction;

  readonly scope?: string;

  readonly permissions: readonly PermissionDefinition[];
}

export interface PermissionEvaluationResult {
  readonly allowed: boolean;

  readonly actorId: string;

  readonly resource: string;
  readonly action: PermissionAction;

  readonly matchedPermissionId?: string;

  readonly reason: string;
}
