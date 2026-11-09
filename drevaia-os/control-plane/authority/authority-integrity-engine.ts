/**
 * DREVAIA OS
 * Control Plane — Authority Integrity Engine v0.6.2
 *
 * Protects governance resources from autonomous mutation.
 *
 * Security properties:
 * - Reads do not mutate governance.
 * - Human mutations require explicit approval.
 * - Agents cannot mutate protected governance resources.
 * - System cannot autonomously mutate protected governance resources.
 * - Unknown actions fail closed.
 * - Approval never means execution.
 */

import type {
  AuthorityIntegrityEvaluationInput,
  AuthorityIntegrityEvaluationResult,
  IntegrityDecision,
} from "./authority-integrity-contract.ts";

type IntegrityAction =
  | "read"
  | "create"
  | "update"
  | "delete"
  | "replace";

function isKnownAction(
  action: string,
): action is IntegrityAction {
  return (
    action === "read" ||
    action === "create" ||
    action === "update" ||
    action === "delete" ||
    action === "replace"
  );
}

function isMutationAction(
  action: IntegrityAction,
): boolean {
  return (
    action === "create" ||
    action === "update" ||
    action === "delete" ||
    action === "replace"
  );
}

function decisionFor(
  actor: AuthorityIntegrityEvaluationInput["actor"],
  action: IntegrityAction,
): IntegrityDecision {
  if (action === "read") {
    return "allow";
  }

  if (!isMutationAction(action)) {
    return "deny";
  }

  switch (actor) {
    case "human":
      return "approve";

    case "agent":
    case "system":
      return "deny";
  }

  return "deny";
}

function reasonFor(
  decision: IntegrityDecision,
  action: IntegrityAction,
): string {
  if (action === "read") {
    return "Read operation does not mutate protected governance.";
  }

  switch (decision) {
    case "approve":
      return "Protected governance mutation requires explicit human approval.";

    case "deny":
      return "Autonomous mutation of protected governance is denied.";

    case "allow":
      return "Operation is allowed.";
  }
}

export class AuthorityIntegrityEngine {
  evaluate(
    input: AuthorityIntegrityEvaluationInput,
  ): AuthorityIntegrityEvaluationResult {
    if (!isKnownAction(input.action)) {
      return {
        decision: "deny",
        actorId: input.actorId,
        actor: input.actor,
        resourceType: input.resourceType,
        action: input.action,
        reason:
          "Unknown integrity action. Operation denied.",
        requiresHumanApproval: false,
      };
    }

    const decision = decisionFor(
      input.actor,
      input.action,
    );

    return {
      decision,
      actorId: input.actorId,
      actor: input.actor,
      resourceType: input.resourceType,
      action: input.action,
      reason: reasonFor(
        decision,
        input.action,
      ),
      requiresHumanApproval:
        decision === "approve",
    };
  }
}
