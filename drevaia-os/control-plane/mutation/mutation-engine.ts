
/**
 * DREVAIA OS
 * Mutation Engine v0.7.1
 *
 * Mutation evaluation pipeline:
 *
 * Proposal
 *   ↓
 * Authority Integrity
 *   ↓
 * Authority
 *   ↓
 * Risk
 *   ↓
 * Governance
 *   ↓
 * Effective Decision
 *
 * The engine evaluates mutations.
 * It does NOT execute mutations.
 *
 * Critical invariant:
 * A stronger security decision may never be
 * downgraded by a later stage.
 */

import { AuthorityEngine } from "../authority/authority-engine.ts";
import { AuthorityIntegrityEngine } from "../authority/authority-integrity-engine.ts";
import { GovernanceEngine } from "../governance/governance-engine.ts";
import { RiskEngine } from "../risk/risk-engine.ts";

import type {
  AuthorityIntegrityEvaluationResult,
  ProtectedResourceType,
} from "../authority/authority-integrity-contract.ts";

import type {
  MutationEvaluationResult,
  MutationProposal,
} from "./mutation-contract.ts";

import type {
  GovernanceDecision,
} from "../types/governance.ts";

const DECISION_RANK = {
  allow: 0,
  review: 1,
  approve: 2,
  deny: 3,
} as const;

type EffectiveDecision = keyof typeof DECISION_RANK;

function strongerDecision(
  left: EffectiveDecision,
  right: EffectiveDecision,
): EffectiveDecision {
  return DECISION_RANK[left] >= DECISION_RANK[right]
    ? left
    : right;
}

/**
 * Determines whether a mutation resource is protected
 * by the Authority Integrity layer.
 *
 * This is intentionally implemented as a type guard.
 *
 * That guarantees that only resources explicitly recognized
 * as ProtectedResourceType can reach AuthorityIntegrityEngine.
 *
 * No type assertion is used here.
 */
function isProtectedResource(
  resourceType: MutationProposal["resourceType"],
): resourceType is ProtectedResourceType {
  return (
    resourceType === "authority.policy" ||
    resourceType === "authority.rules" ||
    resourceType === "authority.integrity" ||
    resourceType === "governance.policy" ||
    resourceType === "permission.core" ||
    resourceType === "security.policy"
  );
}

/**
 * Converts an AuthorityAction into the generic mutation
 * operation understood by Authority Integrity.
 *
 * Unknown mappings fail closed.
 */
function toIntegrityAction(
  action: MutationProposal["action"],
): string {
  switch (action) {
    case "agent.create":
    case "capability.create":
    case "tool.register":
    case "permission.grant":
      return "create";

    case "agent.update":
    case "capability.update":
    case "tool.disable":
    case "policy.update":
    case "permission.revoke":
    case "system.update":
      return "update";

    case "agent.disable":
    case "policy.delete":
      return "delete";

    case "evolution.apply":
      return "replace";

    default:
      return "unknown";
  }
}

/**
 * Converts the Governance decision into the common
 * Mutation Engine decision model.
 */
function toGovernanceDecision(
  decision: GovernanceDecision["decision"],
): EffectiveDecision {
  return decision;
}

export class MutationEngine {
  constructor(
    private readonly integrity = new AuthorityIntegrityEngine(),
    private readonly authority = new AuthorityEngine(),
    private readonly risk = new RiskEngine(),
    private readonly governance = new GovernanceEngine(),
  ) {}

  evaluate(
    proposal: MutationProposal,
  ): MutationEvaluationResult {
    /**
     * =========================================================
     * Stage 1 — Authority Integrity
     * =========================================================
     *
     * Authority Integrity applies ONLY to protected
     * governance resources.
     *
     * Ordinary resources bypass this layer.
     *
     * Examples:
     *
     * agent.update
     *   targetType: agent
     *   resourceType: agent
     *
     * does NOT enter Authority Integrity.
     *
     * Whereas:
     *
     * policy.update
     *   targetType: policy
     *   resourceType: authority.policy
     *
     * DOES enter Authority Integrity.
     */
    let integrityResult:
      | AuthorityIntegrityEvaluationResult
      | undefined;

    if (isProtectedResource(proposal.resourceType)) {
      integrityResult = this.integrity.evaluate({
        actorId: proposal.actorId,
        actor: proposal.actorType,
        resourceType: proposal.resourceType,
        action: toIntegrityAction(proposal.action),
        targetId: proposal.targetId,
        reason: proposal.reason,
      });

      /**
       * Terminal security invariant:
       *
       * Authority Integrity DENY cannot be overridden
       * by Authority, Risk, or Governance.
       */
      if (integrityResult.decision === "deny") {
        return {
          proposalId: proposal.proposalId,
          decision: "deny",
          requiresHumanApproval: false,
          reason: integrityResult.reason,
          evaluatedAt: new Date().toISOString(),
        };
      }
    }

    /**
     * =========================================================
     * Stage 2 — Authority
     * =========================================================
     *
     * Determines whether the actor is authorized to perform
     * the requested mutation against the target.
     */
    const authorityResult = this.authority.evaluate({
      actorId: proposal.actorId,
      actor: proposal.actorType,
      action: proposal.action,
      targetId: proposal.targetId,
      targetType: proposal.targetType,
      reason: proposal.reason,
    });

    /**
     * Terminal security invariant:
     *
     * Authority DENY cannot be rescued by Risk or Governance.
     */
    if (authorityResult.decision === "deny") {
      return {
        proposalId: proposal.proposalId,
        decision: "deny",
        requiresHumanApproval: false,
        reason: authorityResult.reason,
        evaluatedAt: new Date().toISOString(),
      };
    }

    /**
     * =========================================================
     * Stage 3 — Risk
     * =========================================================
     */
    const riskResult = this.risk.evaluate({
      action: proposal.action,
      level: proposal.riskLevel,
      reversible: proposal.reversible,
      blastRadius: proposal.blastRadius,
      reasons: [
        proposal.reason,
        ...(proposal.metadata?.riskReasons &&
        Array.isArray(proposal.metadata.riskReasons)
          ? proposal.metadata.riskReasons.filter(
              (value): value is string =>
                typeof value === "string",
            )
          : []),
      ],
    });

    /**
     * =========================================================
     * Stage 4 — Governance
     * =========================================================
     */
    const governanceResult = this.governance.evaluate({
      risk: riskResult,
      actor: proposal.actorType,
    });

    let effectiveDecision = toGovernanceDecision(
      governanceResult.decision,
    );

    /**
     * =========================================================
     * Effective Decision
     * =========================================================
     *
     * Security decisions are monotonic.
     *
     * A later stage may strengthen a decision,
     * but may NEVER weaken a stronger previous decision.
     *
     * Priority:
     *
     * ALLOW
     *   <
     * REVIEW
     *   <
     * APPROVE
     *   <
     * DENY
     *
     * Therefore:
     *
     * Integrity APPROVE cannot become Governance ALLOW.
     *
     * Authority REVIEW cannot become Governance ALLOW.
     *
     * Authority APPROVE cannot become Governance ALLOW.
     */
    if (integrityResult) {
      effectiveDecision = strongerDecision(
        effectiveDecision,
        integrityResult.decision,
      );
    }

    effectiveDecision = strongerDecision(
      effectiveDecision,
      authorityResult.decision,
    );

    /**
     * =========================================================
     * Human Approval Requirement
     * =========================================================
     *
     * Approval requirements are sticky.
     *
     * Once a stage requires explicit human approval,
     * no later ALLOW may remove that requirement.
     */
    const requiresHumanApproval =
      Boolean(integrityResult?.requiresHumanApproval) ||
      authorityResult.requiresHumanApproval ||
      governanceResult.requiresHumanApproval ||
      effectiveDecision === "approve";

    /**
     * =========================================================
     * Reason Composition
     * =========================================================
     */
    const reasons: string[] = [
      governanceResult.reason,
    ];

    if (integrityResult) {
      reasons.push(
        `Authority Integrity: ${integrityResult.reason}`,
      );
    }

    if (
      authorityResult.reason !== governanceResult.reason
    ) {
      reasons.push(
        `Authority: ${authorityResult.reason}`,
      );
    }

    /**
     * =========================================================
     * Final Evaluation Result
     * =========================================================
     */
    return {
      proposalId: proposal.proposalId,
      decision: effectiveDecision,
      requiresHumanApproval,
      reason: reasons.join(" "),
      risk: riskResult,
      evaluatedAt: new Date().toISOString(),
    };
  }
}
