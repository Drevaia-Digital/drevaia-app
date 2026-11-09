/**
 * DREVAIA OS
 * Control Plane — Integrated Contract v0.5
 *
 * Verifies the complete decision order:
 *
 * Capability Authorization
 *        ↓
 * Tool Authorization
 *        ↓
 * Policy
 *        ↓
 * Permission
 *        ↓
 * Risk
 *        ↓
 * Governance
 *        ↓
 * Audit
 *
 * Policy is a control gate.
 *
 * Policy DENY:
 *   Stops the evaluation immediately.
 *
 * Policy ALLOW:
 *   Allows the evaluation to continue.
 *   It does not bypass Permission, Risk, or Governance.
 *
 * Policy REVIEW:
 *   Never silently becomes ALLOW.
 *   If Governance would otherwise allow the operation,
 *   the effective governance decision is elevated to REVIEW
 *   and human approval is required.
 */

import {
  ControlPlane,
  type ControlPlaneEvaluationResult,
} from "../index.ts";

import type { AgentDefinition } from "../types/agent.ts";
import type { CapabilityDefinition } from "../types/capability.ts";
import type { PermissionDefinition } from "../types/permission.ts";
import type { ToolDefinition } from "../types/tool.ts";
import type { PolicyDefinition } from "../policy/policy-contract.ts";
function assert(
  condition: boolean,
  message: string,
): void {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

const controlPlane = new ControlPlane();

const permissions: PermissionDefinition[] = [
  {
    id: "content-write",
    resource: "content",
    action: "write",
  },
];

const publishPermissions: PermissionDefinition[] = [
  {
    id: "content-publish",
    resource: "content",
    action: "publish",
  },
];

const editorialCapability: CapabilityDefinition = {
  id: "write-content",
  name: "Write Content",
  version: "1.0.0",
  description: "Write content.",
  riskLevel: "medium",
  requiredPermissions: [
    "content-write",
  ],
  executionMode: "synchronous",
};

const publishCapability: CapabilityDefinition = {
  id: "publish-content",
  name: "Publish Content",
  version: "1.0.0",
  description: "Publish content.",
  riskLevel: "high",
  requiredPermissions: [
    "content-publish",
  ],
  executionMode: "synchronous",
};

const editorTool: ToolDefinition = {
  id: "tool.editor",
  name: "Editor Tool",
  version: "1.0.0",
  description: "Test editing tool.",
  capabilities: [
    "write-content",
  ],
  permissions: [
    "content-write",
  ],
  riskLevel: "low",
  status: "available",
};

const blockedTool: ToolDefinition = {
  id: "tool.blocked",
  name: "Blocked Tool",
  version: "1.0.0",
  description: "Unavailable test tool.",
  capabilities: [
    "write-content",
  ],
  permissions: [
    "content-write",
  ],
  riskLevel: "low",
  status: "unavailable",
};

const testAgent: AgentDefinition = {
  id: "agent:test",
  name: "Integration Test Agent",
  version: "1.0.0",
  description: "Control Plane integration test agent.",
  status: "active",
  capabilities: [
    "write-content",
  ],
  tools: [
    "tool.editor",
  ],
  permissions: [
    "content-write",
  ],
  riskLevel: "medium",
};

const blockedToolAgent: AgentDefinition = {
  ...testAgent,
  id: "agent:blocked-tool",
  tools: [
    "tool.blocked",
  ],
};

controlPlane.agents.register(testAgent);
controlPlane.agents.register(blockedToolAgent);

controlPlane.capabilities.register(editorialCapability);
controlPlane.capabilities.register(publishCapability);

controlPlane.tools.register(editorTool);
controlPlane.tools.register(blockedTool);

/**
 * 1. Capability DENY
 *
 * The agent does not have the requested capability.
 *
 * Capability authorization must stop the evaluation before
 * tool authorization, policy, permission, risk, or governance.
 */
const capabilityDenied: ControlPlaneEvaluationResult =
  controlPlane.evaluate({
    actorId: "agent:test",
    actorType: "agent",

    capabilityId: "publish-content",
    toolId: "tool.editor",

    action: "publish-content",

    resourceType: "content",
    resourceId: "test-content-capability-denied",

    permissionAction: "publish",
    permissions: publishPermissions,

    policies: [],

    riskLevel: "high",
    reversible: false,
    blastRadius: "broad",

    executionId: "execution-capability-denied-001",
  });

assert(
  capabilityDenied.capability.allowed === false,
  "Missing capability must deny the operation.",
);

assert(
  capabilityDenied.tool === undefined,
  "Capability denial must stop tool authorization.",
);

assert(
  capabilityDenied.policy === undefined,
  "Capability denial must stop policy evaluation.",
);

assert(
  capabilityDenied.permission === undefined,
  "Capability denial must stop permission evaluation.",
);

assert(
  capabilityDenied.risk === undefined,
  "Capability denial must stop risk evaluation.",
);

assert(
  capabilityDenied.governance === undefined,
  "Capability denial must stop governance evaluation.",
);

assert(
  capabilityDenied.audit.decision === "deny",
  "Capability denial must produce a deny audit event.",
);

assert(
  capabilityDenied.audit.reason?.includes(
    "not authorized for capability",
  ) === true,
  "Capability denial reason must be recorded in audit.",
);

assert(
  controlPlane.audit.size() === 1,
  "Capability denial should create exactly one audit event.",
);

/**
 * 2. Tool DENY
 *
 * The agent has the capability and declares the tool,
 * but the tool is unavailable.
 *
 * Policy, permission, risk, and governance must not execute.
 */
const toolDenied: ControlPlaneEvaluationResult =
  controlPlane.evaluate({
    actorId: "agent:blocked-tool",
    actorType: "agent",

    capabilityId: "write-content",
    toolId: "tool.blocked",

    action: "write-content",

    resourceType: "content",
    resourceId: "test-content-tool-denied",

    permissionAction: "write",
    permissions,

    policies: [],

    riskLevel: "medium",
    reversible: true,
    blastRadius: "limited",

    executionId: "execution-tool-denied-001",
  });

assert(
  toolDenied.capability.allowed === true,
  "Capability authorization must allow the requested capability.",
);

assert(
  toolDenied.tool?.allowed === false,
  "Unavailable tool must deny the operation.",
);

assert(
  toolDenied.tool?.reason.includes("not available") === true,
  "Tool denial reason must identify tool availability failure.",
);

assert(
  toolDenied.policy === undefined,
  "Tool denial must stop policy evaluation.",
);

assert(
  toolDenied.permission === undefined,
  "Tool denial must stop permission evaluation.",
);

assert(
  toolDenied.risk === undefined,
  "Tool denial must stop risk evaluation.",
);

assert(
  toolDenied.governance === undefined,
  "Tool denial must stop governance evaluation.",
);

assert(
  toolDenied.audit.decision === "deny",
  "Tool denial must produce a deny audit event.",
);

assert(
  toolDenied.audit.reason?.includes("not available") === true,
  "Tool denial reason must be recorded in audit.",
);

assert(
  controlPlane.audit.size() === 2,
  "Two denied evaluations should create two audit events.",
);

/**
 * 3. POLICY DENY
 *
 * Capability and tool authorization pass.
 *
 * Policy denies the operation.
 *
 * Permission, risk, and governance must not execute.
 */
const policyDeniedDefinition: PolicyDefinition = {
  id: "policy:deny-content-write",
  resource: "content",
  action: "write",
  actorId: "agent:test",
  capabilityId: "write-content",
  toolId: "tool.editor",
  decision: "deny",
  reason: "Content writing is temporarily blocked by policy.",
};

const policyDenied: ControlPlaneEvaluationResult =
  controlPlane.evaluate({
    actorId: "agent:test",
    actorType: "agent",

    capabilityId: "write-content",
    toolId: "tool.editor",

    action: "write-content",

    resourceType: "content",
    resourceId: "test-content-policy-denied",

    permissionAction: "write",
    permissions,

    policies: [
      policyDeniedDefinition,
    ],

    riskLevel: "medium",
    reversible: true,
    blastRadius: "limited",

    executionId: "execution-policy-denied-001",
  });

assert(
  policyDenied.capability.allowed === true,
  "Policy denial test must pass capability authorization.",
);

assert(
  policyDenied.tool?.allowed === true,
  "Policy denial test must pass tool authorization.",
);

assert(
  policyDenied.policy?.decision === "deny",
  "Policy must deny the operation.",
);

assert(
  policyDenied.policy?.matchedPolicyId ===
    "policy:deny-content-write",
  "The deny policy must be identified.",
);

assert(
  policyDenied.permission === undefined,
  "Policy denial must stop permission evaluation.",
);

assert(
  policyDenied.risk === undefined,
  "Policy denial must stop risk evaluation.",
);

assert(
  policyDenied.governance === undefined,
  "Policy denial must stop governance evaluation.",
);

assert(
  policyDenied.audit.decision === "deny",
  "Policy denial must produce a deny audit event.",
);

assert(
  policyDenied.audit.reason?.includes(
    "temporarily blocked by policy",
  ) === true,
  "Policy denial reason must be recorded in audit.",
);

assert(
  controlPlane.audit.size() === 3,
  "Three denied evaluations should create three audit events.",
);

/**
 * 4. PERMISSION DENY AFTER POLICY ALLOW
 *
 * Policy explicitly allows the operation,
 * but the permission layer denies it.
 *
 * This proves Policy ALLOW cannot bypass Permission.
 */
const permissionAfterPolicyDenied: ControlPlaneEvaluationResult =
  controlPlane.evaluate({
    actorId: "agent:test",
    actorType: "agent",

    capabilityId: "write-content",
    toolId: "tool.editor",

    action: "write-content",

    resourceType: "content",
    resourceId: "test-content-permission-denied",

    permissionAction: "publish",
    permissions,

    policies: [
      {
        id: "policy:allow-publish-attempt",
        resource: "content",
        action: "publish",
        actorId: "agent:test",
        capabilityId: "write-content",
        toolId: "tool.editor",
        decision: "allow",
        reason: "Policy permits the requested operation.",
      },
    ],

    riskLevel: "high",
    reversible: false,
    blastRadius: "broad",

    executionId: "execution-permission-denied-001",
  });

assert(
  permissionAfterPolicyDenied.capability.allowed === true,
  "Permission denial test must pass capability authorization.",
);

assert(
  permissionAfterPolicyDenied.tool?.allowed === true,
  "Permission denial test must pass tool authorization.",
);

assert(
  permissionAfterPolicyDenied.policy?.decision === "allow",
  "Policy must allow the operation before permission is evaluated.",
);

assert(
  permissionAfterPolicyDenied.permission?.allowed === false,
  "Missing permission must deny the operation.",
);

assert(
  permissionAfterPolicyDenied.risk === undefined,
  "Permission denial must stop risk evaluation.",
);

assert(
  permissionAfterPolicyDenied.governance === undefined,
  "Permission denial must stop governance evaluation.",
);

assert(
  permissionAfterPolicyDenied.audit.decision === "deny",
  "Permission denial must produce a deny audit event.",
);

assert(
  permissionAfterPolicyDenied.audit.reason?.includes(
    "No matching permission found",
  ) === true,
  "Permission denial reason must be recorded in audit.",
);

assert(
  controlPlane.audit.size() === 4,
  "Four evaluations should create four audit events.",
);

/**
 * 5. FULL ALLOW → RISK → GOVERNANCE → AUDIT
 *
 * Capability, tool, policy, and permission all pass.
 */
const allowed: ControlPlaneEvaluationResult =
  controlPlane.evaluate({
    actorId: "agent:test",
    actorType: "agent",

    capabilityId: "write-content",
    toolId: "tool.editor",

    action: "write-content",

    resourceType: "content",
    resourceId: "test-content-allowed",

    permissionAction: "write",
    permissions,

    policies: [
      {
        id: "policy:allow-content-write",
        resource: "content",
        action: "write",
        actorId: "agent:test",
        capabilityId: "write-content",
        toolId: "tool.editor",
        decision: "allow",
        reason: "Authorized content writing policy.",
      },
    ],

    riskLevel: "medium",
    reversible: true,
    blastRadius: "limited",

    executionId: "execution-allowed-001",

    reasons: [
      "Authorized integration test.",
    ],

    metadata: {
      test: true,
      version: "0.5",
    },
  });

assert(
  allowed.capability.allowed === true,
  "Capability authorization must allow the operation.",
);

assert(
  allowed.capability.matchedAgentId === "agent:test",
  "Correct agent must be identified.",
);

assert(
  allowed.capability.matchedCapabilityId === "write-content",
  "Correct capability must be identified.",
);

assert(
  allowed.tool?.allowed === true,
  "Tool authorization must allow the operation.",
);

assert(
  allowed.tool?.matchedAgentId === "agent:test",
  "Correct tool authorization agent must be identified.",
);

assert(
  allowed.tool?.matchedToolId === "tool.editor",
  "Correct tool must be identified.",
);

assert(
  allowed.policy?.decision === "allow",
  "Policy must allow the authorized operation.",
);

assert(
  allowed.policy?.matchedPolicyId ===
    "policy:allow-content-write",
  "Correct policy must be identified.",
);

assert(
  allowed.permission?.allowed === true,
  "Matching permission must allow the operation.",
);

assert(
  allowed.permission?.matchedPermissionId === "content-write",
  "Correct permission must be identified.",
);

assert(
  allowed.risk !== undefined,
  "Authorized operation must reach risk evaluation.",
);

assert(
  allowed.risk?.level === "medium",
  "Risk level should remain medium.",
);

assert(
  allowed.risk?.score === 50,
  "Medium risk with limited blast radius should score 50.",
);

assert(
  allowed.governance !== undefined,
  "Authorized operation must reach governance.",
);

assert(
  allowed.governance?.decision === "review",
  "Medium risk should require review.",
);

assert(
  allowed.governance?.requiresHumanApproval === true,
  "Agent review should require human approval.",
);

assert(
  allowed.audit.decision === "review",
  "Audit should contain the governance decision.",
);

assert(
  allowed.audit.executionId === "execution-allowed-001",
  "Audit execution ID should be preserved.",
);

assert(
  allowed.audit.metadata?.test === true,
  "Audit metadata should be preserved.",
);

assert(
  allowed.audit.metadata?.version === "0.5",
  "Audit metadata should identify Control Plane v0.5.",
);

assert(
  controlPlane.audit.size() === 5,
  "Five evaluations should create five audit events.",
);

/**
 * 6. POLICY REVIEW
 *
 * The policy requests human review.
 *
 * We deliberately use actorType "human" and low risk so that
 * Governance would independently return ALLOW.
 *
 * Policy REVIEW must elevate the effective governance decision
 * to REVIEW and require human approval.
 */
const policyReview: ControlPlaneEvaluationResult =
  controlPlane.evaluate({
    actorId: "agent:test",
    actorType: "human",

    capabilityId: "write-content",
    toolId: "tool.editor",

    action: "write-content",

    resourceType: "content",
    resourceId: "test-content-policy-review",

    permissionAction: "write",
    permissions,

    policies: [
      {
        id: "policy:review-content-write",
        resource: "content",
        action: "write",
        actorId: "agent:test",
        capabilityId: "write-content",
        toolId: "tool.editor",
        decision: "review",
        reason: "This content requires human editorial review.",
      },
    ],

    riskLevel: "low",
    reversible: true,
    blastRadius: "none",

    executionId: "execution-policy-review-001",
  });

assert(
  policyReview.capability.allowed === true,
  "Policy review test must pass capability authorization.",
);

assert(
  policyReview.tool?.allowed === true,
  "Policy review test must pass tool authorization.",
);

assert(
  policyReview.policy?.decision === "review",
  "Policy must return review.",
);

assert(
  policyReview.policy?.matchedPolicyId ===
    "policy:review-content-write",
  "Review policy must be identified.",
);

assert(
  policyReview.permission?.allowed === true,
  "Policy REVIEW must not bypass permission evaluation.",
);

assert(
  policyReview.risk?.level === "low",
  "Policy review test should use low risk.",
);

assert(
  policyReview.governance?.decision === "review",
  "Policy REVIEW must elevate an otherwise allowed operation to REVIEW.",
);

assert(
  policyReview.governance?.requiresHumanApproval === true,
  "Policy REVIEW must require human approval.",
);

assert(
  policyReview.governance?.reason?.includes(
    "human editorial review",
  ) === true,
  "Policy review reason must be propagated to governance.",
);

assert(
  policyReview.audit.decision === "review",
  "Audit must contain the effective review decision.",
);

assert(
  controlPlane.audit.size() === 6,
  "Six evaluations should create six audit events.",
);

/**
 * 7. CRITICAL RISK CANNOT BE BYPASSED BY POLICY ALLOW
 *
 * Policy ALLOW must never downgrade a critical-risk operation.
 */
const criticalPolicyAllowed: ControlPlaneEvaluationResult =
  controlPlane.evaluate({
    actorId: "agent:test",
    actorType: "agent",

    capabilityId: "write-content",
    toolId: "tool.editor",

    action: "critical-write",

    resourceType: "content",
    resourceId: "test-content-critical",

    permissionAction: "write",
    permissions,

    policies: [
      {
        id: "policy:allow-critical-test",
        resource: "content",
        action: "write",
        actorId: "agent:test",
        capabilityId: "write-content",
        toolId: "tool.editor",
        decision: "allow",
        reason: "Policy allows the test operation.",
      },
    ],

    riskLevel: "critical",
    reversible: false,
    blastRadius: "system",

    executionId: "execution-critical-001",
  });

assert(
  criticalPolicyAllowed.policy?.decision === "allow",
  "Policy should allow the test operation.",
);

assert(
  criticalPolicyAllowed.permission?.allowed === true,
  "Permission should allow the test operation.",
);

assert(
  criticalPolicyAllowed.risk?.level === "critical",
  "Risk must remain critical.",
);

assert(
  criticalPolicyAllowed.risk?.score === 100,
  "Critical system risk must score 100.",
);

assert(
  criticalPolicyAllowed.governance?.decision === "deny",
  "Critical risk must remain denied by governance.",
);

assert(
  criticalPolicyAllowed.audit.decision === "deny",
  "Audit must record the critical governance denial.",
);

assert(
  controlPlane.audit.size() === 7,
  "Seven evaluations should create seven audit events.",
);

/**
 * 8. POLICY SPECIFICITY
 *
 * The most specific matching policy must win.
 */
const policySpecificity: ControlPlaneEvaluationResult =
  controlPlane.evaluate({
    actorId: "agent:test",
    actorType: "agent",

    capabilityId: "write-content",
    toolId: "tool.editor",

    action: "write-content",

    resourceType: "content",
    resourceId: "test-content-specificity",

    permissionAction: "write",
    permissions,

    policies: [
      {
        id: "policy:general-deny",
        resource: "content",
        action: "write",
        decision: "deny",
        reason: "General content policy denies the operation.",
      },
      {
        id: "policy:agent-specific-allow",
        resource: "content",
        action: "write",
        actorId: "agent:test",
        decision: "allow",
        reason: "Agent-specific policy allows the operation.",
      },
      {
        id: "policy:tool-specific-review",
        resource: "content",
        action: "write",
        actorId: "agent:test",
        capabilityId: "write-content",
        toolId: "tool.editor",
        decision: "review",
        reason: "Tool-specific policy requires review.",
      },
    ],

    riskLevel: "low",
    reversible: true,
    blastRadius: "none",

    executionId: "execution-policy-specificity-001",
  });

assert(
  policySpecificity.policy?.decision === "review",
  "The most specific policy must determine the decision.",
);

assert(
  policySpecificity.policy?.matchedPolicyId ===
    "policy:tool-specific-review",
  "The most specific policy must be identified.",
);

assert(
  policySpecificity.permission?.allowed === true,
  "Policy specificity test must continue through permission.",
);

assert(
  policySpecificity.governance?.decision === "review",
  "Specific policy review must produce effective governance review.",
);

assert(
  policySpecificity.audit.decision === "review",
  "Audit must record the effective review decision.",
);

assert(
  controlPlane.audit.size() === 8,
  "Eight evaluations should create eight audit events.",
);

/**
 * 9. DEFAULT POLICY DENY
 *
 * No matching policy exists.
 *
 * The Policy Engine default is DENY.
 */
const defaultPolicyDenied: ControlPlaneEvaluationResult =
  controlPlane.evaluate({
    actorId: "agent:test",
    actorType: "agent",

    capabilityId: "write-content",
    toolId: "tool.editor",

    action: "write-content",

    resourceType: "content",
    resourceId: "test-content-default-policy-deny",

    permissionAction: "write",
    permissions,

    policies: [],

    riskLevel: "low",
    reversible: true,
    blastRadius: "none",

    executionId: "execution-default-policy-deny-001",
  });

assert(
  defaultPolicyDenied.capability.allowed === true,
  "Default policy denial must pass capability authorization.",
);

assert(
  defaultPolicyDenied.tool?.allowed === true,
  "Default policy denial must pass tool authorization.",
);

assert(
  defaultPolicyDenied.policy?.decision === "deny",
  "No matching policy must default to DENY.",
);

assert(
  defaultPolicyDenied.policy?.reason ===
    "No matching policy found.",
  "Default policy denial must use the expected reason.",
);

assert(
  defaultPolicyDenied.permission === undefined,
  "Default policy denial must stop permission evaluation.",
);

assert(
  defaultPolicyDenied.risk === undefined,
  "Default policy denial must stop risk evaluation.",
);

assert(
  defaultPolicyDenied.governance === undefined,
  "Default policy denial must stop governance evaluation.",
);

assert(
  defaultPolicyDenied.audit.decision === "deny",
  "Default policy denial must produce a deny audit event.",
);

assert(
  controlPlane.audit.size() === 9,
  "Nine evaluations should create nine audit events.",
);

console.log(
  "DREVAIA OS Control Plane v0.5 integrated contract test: PASS",
);