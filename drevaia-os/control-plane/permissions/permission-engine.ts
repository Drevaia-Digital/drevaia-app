/**
 * DREVAIA OS
 * Control Plane — Permission Engine v0.1
 *
 * Deterministic authorization engine.
 *
 * This layer evaluates permissions only.
 * It does not execute operations or access external systems.
 */

import type {
  PermissionAction,
  PermissionDefinition,
} from "../types/permission";

import type {
  PermissionEvaluationInput,
  PermissionEvaluationResult,
} from "./permission-contract.ts";

function matchesPermission(
  permission: PermissionDefinition,
  resource: string,
  action: PermissionAction,
  scope?: string,
): boolean {
  if (permission.resource !== resource) {
    return false;
  }

  if (permission.action !== action) {
    return false;
  }

  if (scope === undefined) {
    return permission.scope === undefined;
  }

  return permission.scope === scope;
}

export class PermissionEngine {
  evaluate(
    input: PermissionEvaluationInput,
  ): PermissionEvaluationResult {
    const matchedPermission = input.permissions.find((permission) =>
      matchesPermission(
        permission,
        input.resource,
        input.action,
        input.scope,
      ),
    );

    if (matchedPermission !== undefined) {
      return {
        allowed: true,
        actorId: input.actorId,
        resource: input.resource,
        action: input.action,
        matchedPermissionId: matchedPermission.id,
        reason: "Matching permission granted.",
      };
    }

    return {
      allowed: false,
      actorId: input.actorId,
      resource: input.resource,
      action: input.action,
      reason: "No matching permission found.",
    };
  }
}
