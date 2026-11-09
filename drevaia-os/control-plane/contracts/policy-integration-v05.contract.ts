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
  description: "Editorial integration test agent",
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
  description: "Editorial integration test tool",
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

const reviewPolicy: PolicyDefinition = {
  id: "policy.editorial.review",
  resource: "editorial",
  action: "write",
  decision: "review",
  reason: "Editorial operation requires policy review.",
};

const denyPolicy: PolicyDefinition = {
  id: "policy.editorial.deny",
  resource: "editorial",
  action: "write",
  decision: "deny",
  reason: "Editorial operation explicitly denied.",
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
    readonly capabilityId?: string;
    readonly toolId?: string;
    readonly permissions: readonly PermissionDefinition[];
    readonly policies: readonly PolicyDefinition[];
    readonly riskLevel:
      | "low"
      | "medium"
      | "high"
      | "critical";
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
    capabilityId:
      options.capabilityId ?? capability.id,
    toolId:
      options.toolId ?? tool.id,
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
 * A deny decision is terminal at the policy layer.
 */
{
  const result = evaluatePolicy([denyPolicy]);

  assert(
    result.decision === "deny",
    "Policy deny must produce deny.",
  );

  assert(
    result.matchedPolicyId === denyPolicy.id,
    "Policy deny must identify the matched policy.",
  );
}

/*
 * 2. POLICY REVIEW
 *
 * Review must remain review.
 * It must never silently become allow.
 */
{
  const result = evaluatePolicy([reviewPolicy]);

  assert(
    result.decision === "review",
    "Policy review must produce review.",
  );

  assert(
    result.matchedPolicyId === reviewPolicy.id,
    "Policy review must identify the matched policy.",
  );
}

/*
 * 3. POLICY ALLOW
 *
 * Allow only means the policy layer does not block.
 * Permission is still independently required.
 */
{
  const result = evaluatePolicy([allowPolicy]);

  assert(
    result.decision === "allow",
    "Policy allow must produce allow.",
  );

  const controlResult = evaluateControlPlane({
    permissions: [permission],
    policies: [allowPolicy],
    riskLevel: "medium",
    reversible: true,
    blastRadius: "none",
    resourceId: "policy-allow",
  });

  assert(
    controlResult.permission?.allowed === true,
    "Policy allow must not bypass Permission Engine.",
  );
}

/*
 * 4. POLICY ALLOW CANNOT GRANT PERMISSION
 */
{
  const result = evaluatePolicy([allowPolicy]);

  assert(
    result.decision === "allow",
    "Policy should allow the policy layer.",
  );

  const controlResult = evaluateControlPlane({
    permissions: [],
    policies: [allowPolicy],
    riskLevel: "medium",
    reversible: true,
    blastRadius: "none",
    resourceId: "policy-permission-deny",
  });

  assert(
    controlResult.permission?.allowed === false,
    "Missing permission must still deny.",
  );
}

/*
 * 5. POLICY ALLOW CANNOT BYPASS CAPABILITY AUTHORIZATION
 */
{
  const result = evaluatePolicy([allowPolicy]);

  assert(
    result.decision === "allow",
    "Policy should allow the policy layer.",
  );

  const controlResult = evaluateControlPlane({
    capabilityId: "capability.unknown",
    permissions: [permission],
    policies: [allowPolicy],
    riskLevel: "low",
    reversible: true,
    blastRadius: "none",
    resourceId: "policy-capability-bypass",
  });

  assert(
    controlResult.capability.allowed === false,
    "Unknown capability must remain denied.",
  );
}

/*
 * 6. POLICY ALLOW CANNOT BYPASS TOOL AUTHORIZATION
 */
{
  const result = evaluatePolicy([allowPolicy]);

  assert(
    result.decision === "allow",
    "Policy should allow the policy layer.",
  );

  const controlResult = evaluateControlPlane({
    toolId: "tool.unknown",
    permissions: [permission],
    policies: [allowPolicy],
    riskLevel: "low",
    reversible: true,
    blastRadius: "none",
    resourceId: "policy-tool-bypass",
  });

  assert(
    controlResult.tool?.allowed === false,
    "Unknown tool must remain denied.",
  );
}

/*
 * 7. POLICY ALLOW CANNOT DOWNGRADE CRITICAL RISK
 */
{
  const result = evaluatePolicy([allowPolicy]);

  assert(
    result.decision === "allow",
    "Policy should allow the policy layer.",
  );

  const controlResult = evaluateControlPlane({
    permissions: [permission],
    policies: [allowPolicy],
    riskLevel: "critical",
    reversible: false,
    blastRadius: "system",
    resourceId: "policy-critical-risk",
  });

  assert(
    controlResult.risk?.level === "critical",
    "Critical risk must remain critical.",
  );

  assert(
    controlResult.governance?.decision === "deny",
    "Critical risk must remain denied.",
  );
}

/*
 * 8. POLICY ALLOW CANNOT REMOVE GOVERNANCE
 */
{
  const result = evaluatePolicy([allowPolicy]);

  assert(
    result.decision === "allow",
    "Policy should allow the policy layer.",
  );

  const controlResult = evaluateControlPlane({
    permissions: [permission],
    policies: [allowPolicy],
    riskLevel: "high",
    reversible: true,
    blastRadius: "broad",
    resourceId: "policy-governance",
  });

  assert(
    controlResult.governance?.decision === "approve",
    "High-risk operation must remain governed.",
  );
}

/*
 * 9. DEFAULT DENY
 */
{
  const result = evaluatePolicy([]);

  assert(
    result.decision === "deny",
    "No matching policy must default to deny.",
  );
}

/*
 * 10. MOST-SPECIFIC POLICY WINS
 */
{
  const specificPolicy: PolicyDefinition = {
    ...denyPolicy,
    id: "policy.editorial.agent-deny",
    actorId: agent.id,
  };

  const result = evaluatePolicy([
    allowPolicy,
    specificPolicy,
  ]);

  assert(
    result.decision === "deny",
    "Specific policy must override general policy.",
  );

  assert(
    result.matchedPolicyId === specificPolicy.id,
    "Specific policy must be reported.",
  );
}

console.log(
  "DREVAIA OS Control Plane v0.5 Policy Integration Contract: PASS",
);
