/**
 * DREVAIA OS
 * Policy Engine v0.5
 *
 * Deterministic policy evaluation layer.
 *
 * This engine:
 * - does not execute tools;
 * - does not execute workflows;
 * - does not call AI providers;
 * - does not perform external operations;
 * - does not modify policies;
 * - fails closed on unresolved policy conflicts.
 *
 * Policy matching:
 * 1. Resource must match exactly.
 * 2. Action must match exactly.
 * 3. Optional actorId must match when defined.
 * 4. Optional capabilityId must match when defined.
 * 5. Optional toolId must match when defined.
 * 6. Optional scope must match when defined.
 *
 * Specific policies take precedence over general policies.
 *
 * Equal-specificity rules:
 * - Same specificity + same decision:
 *     deterministic resolution by policy id.
 *
 * - Same specificity + conflicting decisions:
 *     DENY.
 *
 * The engine never resolves a security conflict
 * by relying on input array order.
 */

import type {
  PolicyDefinition,
  PolicyEvaluationInput,
  PolicyEvaluationResult,
} from "./policy-contract.ts";

function specificity(
  policy: PolicyDefinition,
): number {
  let score = 0;

  if (policy.actorId !== undefined) {
    score += 1;
  }

  if (policy.capabilityId !== undefined) {
    score += 1;
  }

  if (policy.toolId !== undefined) {
    score += 1;
  }

  if (policy.scope !== undefined) {
    score += 1;
  }

  return score;
}

function matches(
  policy: PolicyDefinition,
  input: PolicyEvaluationInput,
): boolean {
  if (policy.resource !== input.resource) {
    return false;
  }

  if (policy.action !== input.action) {
    return false;
  }

  if (
    policy.actorId !== undefined &&
    policy.actorId !== input.actorId
  ) {
    return false;
  }

  if (
    policy.capabilityId !== undefined &&
    policy.capabilityId !== input.capabilityId
  ) {
    return false;
  }

  if (
    policy.toolId !== undefined &&
    policy.toolId !== input.toolId
  ) {
    return false;
  }

  if (
    policy.scope !== undefined &&
    policy.scope !== input.scope
  ) {
    return false;
  }

  return true;
}

function comparePolicies(
  left: PolicyDefinition,
  right: PolicyDefinition,
): number {
  const specificityDifference =
    specificity(right) - specificity(left);

  if (specificityDifference !== 0) {
    return specificityDifference;
  }

  return left.id.localeCompare(right.id);
}

export class PolicyEngine {
  public evaluate(
    input: PolicyEvaluationInput,
  ): PolicyEvaluationResult {
    const matchingPolicies = input.policies
      .filter((policy) => matches(policy, input))
      .sort(comparePolicies);

    const firstPolicy = matchingPolicies[0];

    if (firstPolicy === undefined) {
      return {
        decision: "deny",
        actorId: input.actorId,
        resource: input.resource,
        action: input.action,
        reason: "No matching policy found.",
      };
    }

    const winningSpecificity =
      specificity(firstPolicy);

    const equallySpecificPolicies =
      matchingPolicies.filter(
        (policy) =>
          specificity(policy) === winningSpecificity,
      );

    const decisions = new Set(
      equallySpecificPolicies.map(
        (policy) => policy.decision,
      ),
    );

    if (decisions.size > 1) {
      const conflictingPolicyIds =
        equallySpecificPolicies
          .map((policy) => policy.id)
          .sort((left, right) =>
            left.localeCompare(right),
          );

      return {
        decision: "deny",
        actorId: input.actorId,
        resource: input.resource,
        action: input.action,
        reason:
          `Conflicting policies with equal specificity: ` +
          `${conflictingPolicyIds.join(", ")}.`,
      };
    }

    return {
      decision: firstPolicy.decision,
      actorId: input.actorId,
      resource: input.resource,
      action: input.action,
      matchedPolicyId: firstPolicy.id,
      reason: firstPolicy.reason,
    };
  }
}