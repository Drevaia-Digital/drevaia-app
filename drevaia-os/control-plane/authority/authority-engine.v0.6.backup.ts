/**
 * DREVAIA OS
 * Control Plane — Authority Engine v0.6
 *
 * Determines whether an actor has authority to mutate
 * governed DREVAIA OS resources.
 *
 * Security properties:
 * - Agent privilege escalation is denied.
 * - System cannot autonomously mutate authority itself.
 * - Protected mutations require human approval.
 * - Unknown actions fail closed.
 */

import type {
  AuthorityAction,
  AuthorityDecision,
  AuthorityEvaluationInput,
  AuthorityEvaluationResult,
} from "./authority-contract";

function requiresHumanApproval(
  decision: AuthorityDecision,
  actor: AuthorityEvaluationInput["actor"],
): boolean {
  if (actor === "human") {
    return false;
  }

  return (
    decision === "review" ||
    decision === "approve"
  );
}

function decisionFor(
  actor: AuthorityEvaluationInput["actor"],
  action: AuthorityAction,
): AuthorityDecision {
  switch (actor) {
    case "human":
      switch (action) {
        case "agent.create":
        case "agent.update":
        case "agent.disable":
        case "capability.create":
        case "capability.update":
        case "policy.create":
        case "policy.update":
          return "allow";

        case "tool.register":
        case "tool.disable":
        case "policy.delete":
        case "permission.grant":
        case "permission.revoke":
        case "system.update":
        case "evolution.apply":
          return "approve";
      }
      break;

    case "agent":
      switch (action) {
        case "agent.create":
        case "agent.update":
        case "agent.disable":
        case "capability.create":
        case "capability.update":
        case "policy.create":
        case "policy.update":
          return "review";

        case "tool.register":
        case "tool.disable":
        case "policy.delete":
        case "permission.grant":
        case "permission.revoke":
        case "system.update":
        case "evolution.apply":
          return "deny";
      }
      break;

    case "system":
      switch (action) {
        case "agent.create":
        case "agent.update":
        case "agent.disable":
        case "capability.create":
        case "capability.update":
          return "deny";

        case "tool.register":
        case "tool.disable":
        case "policy.create":
        case "policy.update":
        case "policy.delete":
        case "permission.grant":
        case "permission.revoke":
        case "system.update":
        case "evolution.apply":
          return "deny";
      }
      break;
  }

  return "deny";
}

export class AuthorityEngine {
  evaluate(
    input: AuthorityEvaluationInput,
  ): AuthorityEvaluationResult {
    const decision = decisionFor(
      input.actor,
      input.action,
    );

    const reason =
      decision === "allow"
        ? "Actor has authority for this mutation."
        : decision === "review"
          ? "Mutation requires human review."
          : decision === "approve"
            ? "Mutation requires explicit human approval."
            : "Actor is not authorized to perform this system mutation.";

    return {
      decision,
      actorId: input.actorId,
      actor: input.actor,
      action: input.action,
      reason,
      requiresHumanApproval: requiresHumanApproval(
        decision,
        input.actor,
      ),
    };
  }
}
