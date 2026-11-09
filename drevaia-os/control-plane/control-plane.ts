

/**
 * DREVAIA OS
 * Control Plane v0.6
 *
 * Central access point for foundational registries,
 * capability and tool authorization, policy evaluation,
 * permission evaluation, risk evaluation, governance,
 * mutation evaluation, and audit.
 *
 * This layer does not execute AI, workflows, tools,
 * external APIs, mutations, or production operations.
 *
 * Operational Decision Chain:
 *
 * 1. Capability Authorization
 * 2. Tool Authorization
 * 3. Policy
 * 4. Permission
 * 5. Risk
 * 6. Governance
 * 7. Audit
 *
 * Mutation Decision Chain:
 *
 * 1. Authority Integrity
 * 2. Authority
 * 3. Risk
 * 4. Governance
 * 5. Central Audit
 *
 * Mutation evaluation does not execute mutations.
 */

import { AgentRegistry } from "./registries/agent-registry.ts";
import { CapabilityRegistry } from "./registries/capability-registry.ts";
import { ToolRegistry } from "./registries/tool-registry.ts";

import { CapabilityAuthorizationEngine } from "./authorization/capability-authorization-engine.ts";
import { ToolAuthorizationEngine } from "./authorization/tool-authorization-engine.ts";
import { PermissionEngine } from "./permissions/permission-engine.ts";
import { PolicyEngine } from "./policy/policy-engine.ts";
import { RiskEngine } from "./risk/risk-engine.ts";
import { GovernanceEngine } from "./governance/governance-engine.ts";
import { AuditTrail } from "./audit/audit-trail.ts";

import { MutationEngine } from "./mutation/mutation-engine.ts";

import type {
  MutationProposal,
} from "./mutation/mutation-contract.ts";

import type {
  ControlPlaneEvaluationInput,
  ControlPlaneEvaluationResult,
  MutationControlPlaneEvaluationResult,
} from "./evaluation/control-plane-evaluation.ts";

export class ControlPlane {
  public readonly agents: AgentRegistry;
  public readonly capabilities: CapabilityRegistry;
  public readonly tools: ToolRegistry;

  public readonly authorization: CapabilityAuthorizationEngine;
  public readonly toolAuthorization: ToolAuthorizationEngine;
  public readonly permissions: PermissionEngine;
  public readonly policy: PolicyEngine;
  public readonly risk: RiskEngine;
  public readonly governance: GovernanceEngine;
  public readonly audit: AuditTrail;
  public readonly mutations: MutationEngine;

  constructor() {
    this.agents = new AgentRegistry();
    this.capabilities = new CapabilityRegistry();
    this.tools = new ToolRegistry();

    this.authorization =
      new CapabilityAuthorizationEngine(
        this.agents,
        this.capabilities,
      );

    this.toolAuthorization =
      new ToolAuthorizationEngine(
        this.agents,
        this.tools,
      );

    this.permissions = new PermissionEngine();
    this.policy = new PolicyEngine();
    this.risk = new RiskEngine();
    this.governance = new GovernanceEngine();
    this.audit = new AuditTrail();

    this.mutations = new MutationEngine();
  }

  /**
   * Evaluates an operational request.
   *
   * Existing operational behavior is preserved.
   */

  evaluate(
    input: ControlPlaneEvaluationInput,
  ): ControlPlaneEvaluationResult {
    // 1. Capability Authorization
    const capability =
      this.authorization.evaluate({
        agentId: input.actorId,
        capabilityId: input.capabilityId,
      });

    if (!capability.allowed) {
      const audit = this.audit.record({
        actorId: input.actorId,
        actorType: input.actorType,
        action: input.action,
        resourceType: input.resourceType,
        resourceId: input.resourceId,
        ...(input.executionId !== undefined
          ? { executionId: input.executionId }
          : {}),
        riskLevel: "critical",
        decision: "deny",
        reason: capability.reason,
        ...(input.metadata !== undefined
          ? { metadata: input.metadata }
          : {}),
      });

      return {
        capability,
        audit,
      };
    }

    // 2. Tool Authorization
    const tool =
      this.toolAuthorization.evaluate({
        agentId: input.actorId,
        capabilityId: input.capabilityId,
        toolId: input.toolId,
      });

    if (!tool.allowed) {
      const audit = this.audit.record({
        actorId: input.actorId,
        actorType: input.actorType,
        action: input.action,
        resourceType: input.resourceType,
        resourceId: input.resourceId,
        ...(input.executionId !== undefined
          ? { executionId: input.executionId }
          : {}),
        riskLevel: "critical",
        decision: "deny",
        reason: tool.reason,
        ...(input.metadata !== undefined
          ? { metadata: input.metadata }
          : {}),
      });

      return {
        capability,
        tool,
        audit,
      };
    }

    // 3. Policy
    const policy = this.policy.evaluate({
      actorId: input.actorId,
      resource: input.resourceType,
      action: input.permissionAction,
      ...(input.scope !== undefined
        ? { scope: input.scope }
        : {}),
      capabilityId: input.capabilityId,
      toolId: input.toolId,
      policies: input.policies,
    });

    if (policy.decision === "deny") {
      const audit = this.audit.record({
        actorId: input.actorId,
        actorType: input.actorType,
        action: input.action,
        resourceType: input.resourceType,
        resourceId: input.resourceId,
        ...(input.executionId !== undefined
          ? { executionId: input.executionId }
          : {}),
        riskLevel: "critical",
        decision: "deny",
        reason: policy.reason,
        ...(input.metadata !== undefined
          ? { metadata: input.metadata }
          : {}),
      });

      return {
        capability,
        tool,
        policy,
        audit,
      };
    }

    // 4. Permission
    const permission = this.permissions.evaluate({
      actorId: input.actorId,
      resource: input.resourceType,
      action: input.permissionAction,
      ...(input.scope !== undefined
        ? { scope: input.scope }
        : {}),
      permissions: input.permissions,
    });

    if (!permission.allowed) {
      const audit = this.audit.record({
        actorId: input.actorId,
        actorType: input.actorType,
        action: input.action,
        resourceType: input.resourceType,
        resourceId: input.resourceId,
        ...(input.executionId !== undefined
          ? { executionId: input.executionId }
          : {}),
        riskLevel: "critical",
        decision: "deny",
        reason: permission.reason,
        ...(input.metadata !== undefined
          ? { metadata: input.metadata }
          : {}),
      });

      return {
        capability,
        tool,
        policy,
        permission,
        audit,
      };
    }

    // 5. Risk
    const risk = this.risk.evaluate({
      action: input.action,
      level: input.riskLevel,
      reversible: input.reversible,
      blastRadius: input.blastRadius,
      reasons: input.reasons
        ? [...input.reasons]
        : undefined,
    });

    // 6. Governance
    const governance = this.governance.evaluate({
      risk,
      actor: input.actorType,
    });

    /*
     * Policy REVIEW can never silently become ALLOW.
     *
     * If governance independently allows the operation,
     * a policy review elevates the effective decision to REVIEW
     * and requires human approval.
     *
     * Existing REVIEW, APPROVE, or DENY decisions are preserved.
     */

    const effectiveGovernance =
      policy.decision === "review" &&
      governance.decision === "allow"
        ? {
            ...governance,
            decision: "review" as const,
            requiresHumanApproval: true,
            reason: `Policy review: ${policy.reason}`,
          }
        : governance;

    // 7. Audit
    const audit = this.audit.record({
      actorId: input.actorId,
      actorType: input.actorType,
      action: input.action,
      resourceType: input.resourceType,
      resourceId: input.resourceId,
      ...(input.executionId !== undefined
        ? { executionId: input.executionId }
        : {}),
      riskLevel: risk.level,
      decision: effectiveGovernance.decision,
      reason: effectiveGovernance.reason,
      ...(input.metadata !== undefined
        ? { metadata: input.metadata }
        : {}),
    });

    return {
      capability,
      tool,
      policy,
      permission,
      risk,
      governance: effectiveGovernance,
      audit,
    };
  }

  /**
   * Evaluates a mutation proposal and records its decision
   * in the central Audit Trail.
   *
   * This method does NOT execute the mutation.
   */

  evaluateMutation(
    proposal: MutationProposal,
  ): MutationControlPlaneEvaluationResult {
    // 1. Evaluate through the existing Mutation Engine.
    const mutation = this.mutations.evaluate(proposal);

    // 2. Record the evaluation in the central Audit Trail.
    const audit = this.audit.record({
      actorId: proposal.actorId,
      actorType: proposal.actorType,
      action: proposal.action,
      resourceType: proposal.resourceType,
      resourceId: proposal.targetId,
      riskLevel: mutation.risk?.level ?? proposal.riskLevel,
      decision: mutation.decision,
      reason: mutation.reason,
      metadata: {
        ...(proposal.metadata ?? {}),
        proposalId: proposal.proposalId,
        targetType: proposal.targetType,
        requiresHumanApproval: mutation.requiresHumanApproval,
        evaluationType: "mutation",
      },
    });

    // 3. Return the original mutation decision and audit event.
    return {
      mutation,
      audit,
    };
  }
}
