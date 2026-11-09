
/**
 * DREVAIA OS
 * Control Plane — Authority Engine v0.6.1
 *
 * Evaluates explicit human-governed authority policy rules.
 *
 * Security properties:
 * - Authority is policy-driven.
 * - Target type is part of the authorization boundary.
 * - Agents cannot escalate privileges.
 * - System cannot autonomously mutate governed resources.
 * - Unknown or unmatched mutations fail closed.
 * - Approval is not execution.
 */

import type {
  AuthorityAction,
  AuthorityDecision,
  AuthorityEvaluationInput,
  AuthorityEvaluationResult,
} from "./authority-contract.ts";

import {
  DEFAULT_AUTHORITY_POLICY,
} from "./default-authority-policy.ts";

import type {
  AuthorityPolicy,
  AuthorityRule,
} from "./authority-policy.ts";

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

function matchesRule(
  rule: AuthorityRule,
  input: AuthorityEvaluationInput,
): boolean {
  if (rule.action !== input.action) {
    return false;
  }

  if (rule.actor !== input.actor) {
    return false;
  }

  if (rule.targetType !== undefined) {
    return rule.targetType === input.targetType;
  }

  return true;
}

function findMatchingRule(
  policy: AuthorityPolicy,
  input: AuthorityEvaluationInput,
): AuthorityRule | undefined {
  const matches = policy.rules.filter((rule) =>
    matchesRule(rule, input),
  );

  if (matches.length === 0) {
    return undefined;
  }

  if (matches.length === 1) {
    return matches[0];
  }

  const exactTargetMatches = matches.filter(
    (rule) =>
      rule.targetType !== undefined &&
      rule.targetType === input.targetType,
  );

  if (exactTargetMatches.length === 1) {
    return exactTargetMatches[0];
  }

  return [...matches].sort(
    (left, right) =>
      left.id.localeCompare(right.id),
  )[0];
}

export class AuthorityEngine {
  private readonly policy: AuthorityPolicy;

  constructor(
    policy: AuthorityPolicy = DEFAULT_AUTHORITY_POLICY,
  ) {
    this.policy = policy;
  }

  evaluate(
    input: AuthorityEvaluationInput,
  ): AuthorityEvaluationResult {
    const rule = findMatchingRule(
      this.policy,
      input,
    );

    if (rule === undefined) {
      return {
        decision: "deny",
        actorId: input.actorId,
        actor: input.actor,
        action: input.action,
        reason:
          "No matching authority rule found. Mutation denied.",
        requiresHumanApproval: false,
      };
    }

    const decision = rule.decision;

    return {
      decision,
      actorId: input.actorId,
      actor: input.actor,
      action: input.action,
      reason: rule.description,
      requiresHumanApproval:
        requiresHumanApproval(
          decision,
          input.actor,
        ),
    };
  }
}
