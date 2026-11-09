
import { ControlPlane } from "../control-plane.ts";
import { PolicyEngine } from "../policy/policy-engine.ts";

import type { AgentDefinition } from "../types/agent.ts";
import type { CapabilityDefinition } from "../types/capability.ts";
import type { ToolDefinition } from "../types/tool.ts";
import type { PermissionDefinition } from "../types/permission.ts";

import type { PolicyDefinition } from "../policy/policy-contract.ts";

const agent: AgentDefinition = {
  id: "agent.editor",
  name: "Editorial Agent",
  version: "1.0.0",
  description: "Editorial test agent",
  status: "active",
  capabilities: ["capability.editorial"],
  tools: ["tool.editorial"],
  permissions: ["permission.editorial.write"],
  riskLevel: "medium",
  memoryPolicy: {
    read: false,
    write: false,
    scopes: [],
  },
  qualityRequirements: {
    minimumScore: 0.8,
    requiredReview: false,
  },
};

const capability: CapabilityDefinition = {
  id: "capability.editorial",
  name: "Editorial",
  version: "1.0.0",
  description: "Create editorial content",
  riskLevel: "medium",
  requiredPermissions: ["permission.editorial.write"],
  executionMode: "synchronous",
};

const tool: ToolDefinition = {
  id: "tool.editorial",
  name: "Editorial Tool",
  version: "1.0.0",
  description: "Editorial execution tool",
  capabilities: ["capability.editorial"],
  permissions: ["permission.editorial.write"],
  riskLevel: "medium",
  status: "available",
};

const permission: PermissionDefinition = {
  id: "permission.editorial.write",
  resource: "editorial",
  action: "write",
};

const allowPolicy: PolicyDefinition = {
  id: "policy.editorial.allow",
  resource: "editorial",
  action: "write",
  decision: "allow",
  reason: "Editorial operation explicitly allowed.",
};

const denyPolicy: PolicyDefinition = {
  id: "policy.editorial.deny",
  resource: "editorial",
  action: "write",
  decision: "deny",
  reason: "Editorial operation explicitly denied.",
};

const reviewPolicy: PolicyDefinition = {
  id: "policy.editorial.review",
  resource: "editorial",
  action: "write",
  decision: "review",
  reason: "Editorial operation requires policy review.",
};

const buildControlPlane = (): ControlPlane => {
  const controlPlane = new ControlPlane();

  controlPlane.agents.register(agent);
  controlPlane.capabilities.register(capability);
  controlPlane.tools.register(tool);

  return controlPlane;
};

const evaluatePolicy = (
  policies: readonly PolicyDefinition[],
) => {
  const engine = new PolicyEngine();

  return engine.evaluate({
    actorId: agent.id,
    resource: "editorial",
    action: "write",
    capabilityId: capability.id,
    toolId: tool.id,
    policies,
  });
};

const evaluateControlPlane = (
  options: {
    readonly permissions: readonly PermissionDefinition[];
    readonly policies: readonly PolicyDefinition[];
    readonly riskLevel: "low" | "medium" | "high" | "critical";
    readonly reversible: boolean;
    readonly blastRadius:
      | "none"
      | "limited"
      | "broad"
      | "system";
    readonly resourceId: string;
  },
) => {
  const controlPlane = buildControlPlane();

  return controlPlane.evaluate({
    actorId: agent.id,
    actorType: "agent",
    capabilityId: capability.id,
    toolId: tool.id,
    action: "write",
    resourceType: "editorial",
    resourceId: options.resourceId,
    permissionAction: "write",
    permissions: options.permissions,
    policies: options.policies,
    riskLevel: options.riskLevel,
    reversible: options.reversible,
    blastRadius: options.blastRadius,
  });
};

const assert = (
  condition: boolean,
  message: string,
): void => {
  if (!condition) {
    throw new Error(`Contract failure: ${message}`);
  }
};

/*
 * 1. POLICY DENY
 *
 * Policy denial must stop the composed operation
 * before Control Plane evaluation.
 */
{
  const policyResult = evaluatePolicy([denyPolicy]);

  assert(
    policyResult.decision === "deny",
    "Policy deny must produce deny.",
  );

  assert(
    policyResult.matchedPolicyId === denyPolicy.id,
    "Denied operation must identify the matched policy.",
  );
}

/*
 * 2. POLICY ALLOW
 *
 * Policy allow means only that the policy layer
 * does not block the operation.
 */
{
  const policyResult = evaluatePolicy([allowPolicy]);

  assert(
    policyResult.decision === "allow",
    "Policy allow must produce allow.",
  );

  const controlResult = evaluateControlPlane({
    permissions: [permission],
    policies: [allowPolicy],
    riskLevel: "medium",
    reversible: true,
    blastRadius: "none",
    resourceId: "allow-test",
  });

  assert(
    controlResult.permission?.allowed === true,
    "Policy allow must still pass through Permission Engine.",
  );

  assert(
    controlResult.risk?.level === "medium",
    "Policy allow must preserve risk evaluation.",
  );

  assert(
    controlResult.governance?.decision === "review",
    "Medium risk must remain subject to governance review.",
  );
}

/*
 * 3. POLICY REVIEW
 *
 * Policy review is not converted silently into allow.
 */
{
  const policyResult = evaluatePolicy([reviewPolicy]);

  assert(
    policyResult.decision === "review",
    "Policy review must produce review.",
  );

  assert(
    policyResult.matchedPolicyId === reviewPolicy.id,
    "Policy review must identify the matched policy.",
  );
}

/*
 * 4. MOST-SPECIFIC POLICY WINS
 */
{
  const specificDenyPolicy: PolicyDefinition = {
    ...denyPolicy,
    id: "policy.editorial.agent-deny",
    actorId: agent.id,
  };

  const policyResult = evaluatePolicy([
    allowPolicy,
    specificDenyPolicy,
  ]);

  assert(
    policyResult.decision === "deny",
    "Specific policy must override general policy.",
  );

  assert(
    policyResult.matchedPolicyId === specificDenyPolicy.id,
    "Specific policy must be reported as matched.",
  );
}

/*
 * 5. POLICY CANNOT GRANT PERMISSION
 *
 * Even when Policy says allow, the Permission Engine
 * remains authoritative for resource authorization.
 */
{
  const policyResult = evaluatePolicy([allowPolicy]);

  assert(
    policyResult.decision === "allow",
    "Policy should allow the policy layer.",
  );

  const controlResult = evaluateControlPlane({
    permissions: [],
    policies: [allowPolicy],
    riskLevel: "medium",
    reversible: true,
    blastRadius: "none",
    resourceId: "permission-deny-test",
  });

  assert(
    controlResult.permission?.allowed === false,
    "Missing permission must still deny the operation.",
  );
}

/*
 * 6. CRITICAL RISK CANNOT BE DOWNGRADED BY POLICY
 */
{
  const policyResult = evaluatePolicy([allowPolicy]);

  assert(
    policyResult.decision === "allow",
    "Policy should allow the policy layer.",
  );

  const controlResult = evaluateControlPlane({
    permissions: [permission],
    policies: [allowPolicy],
    riskLevel: "critical",
    reversible: false,
    blastRadius: "system",
    resourceId: "critical-risk-test",
  });

  assert(
    controlResult.risk?.level === "critical",
    "Critical risk must remain critical.",
  );

  assert(
    controlResult.governance?.decision === "deny",
    "Critical risk must remain denied by governance.",
  );
}

/*
 * 7. HIGH RISK REMAINS GOVERNED
 */
{
  const policyResult = evaluatePolicy([allowPolicy]);

  assert(
    policyResult.decision === "allow",
    "Policy should allow the policy layer.",
  );

  const controlResult = evaluateControlPlane({
    permissions: [permission],
    policies: [allowPolicy],
    riskLevel: "high",
    reversible: true,
    blastRadius: "broad",
    resourceId: "governance-test",
  });

  assert(
    controlResult.risk?.level === "high",
    "High risk must remain high.",
  );

  assert(
    controlResult.governance?.decision === "approve",
    "High risk must require approval.",
  );
}

/*
 * 8. AUDIT TRAIL REMAINS ACTIVE
 */
{
  const controlResult = evaluateControlPlane({
    permissions: [permission],
    policies: [allowPolicy],
    riskLevel: "medium",
    reversible: true,
    blastRadius: "none",
    resourceId: "audit-test",
  });

  assert(
    controlResult.audit !== undefined,
    "Control Plane must create an audit event.",
  );

  assert(
    controlResult.audit.resourceType === "editorial",
    "Audit must preserve resource type.",
  );
}

/*
 * 9. CAPABILITY AUTHORIZATION CANNOT BE BYPASSED
 *
 * Policy allow does not authorize an unknown capability.
 */
{
  const policyResult = evaluatePolicy([allowPolicy]);

  assert(
    policyResult.decision === "allow",
    "Policy should allow the policy layer.",
  );

  const controlPlane = buildControlPlane();

  const controlResult = controlPlane.evaluate({
    actorId: agent.id,
    actorType: "agent",
    capabilityId: "capability.unknown",
    toolId: tool.id,
    action: "write",
    resourceType: "editorial",
    resourceId: "capability-bypass-test",
    permissionAction: "write",
    permissions: [permission],
    policies: [allowPolicy],
    riskLevel: "low",
    reversible: true,
    blastRadius: "none",
  });

  assert(
    controlResult.capability.allowed === false,
    "Unknown capability must remain denied.",
  );
}

/*
 * 10. TOOL AUTHORIZATION CANNOT BE BYPASSED
 *
 * Policy allow does not authorize an unknown tool.
 */
{
  const policyResult = evaluatePolicy([allowPolicy]);

  assert(
    policyResult.decision === "allow",
    "Policy should allow the policy layer.",
  );

  const controlPlane = buildControlPlane();

  const controlResult = controlPlane.evaluate({
    actorId: agent.id,
    actorType: "agent",
    capabilityId: capability.id,
    toolId: "tool.unknown",
    action: "write",
    resourceType: "editorial",
    resourceId: "tool-bypass-test",
    permissionAction: "write",
    permissions: [permission],
    policies: [allowPolicy],
    riskLevel: "low",
    reversible: true,
    blastRadius: "none",
  });

  assert(
    controlResult.tool?.allowed === false,
    "Unknown tool must remain denied.",
  );
}

console.log(
  "DREVAIA OS Control Plane v0.5 composition contract test: PASS",
);
