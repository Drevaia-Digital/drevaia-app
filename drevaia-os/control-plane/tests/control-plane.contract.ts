/**
 * DREVAIA OS
 * Control Plane v0.1
 * Contract Test
 */

import {
  AgentRegistry,
  CapabilityRegistry,
  ToolRegistry,
  type AgentDefinition,
  type CapabilityDefinition,
  type ToolDefinition,
} from "../index.ts";

function assert(
  condition: boolean,
  message: string
): void {
  if (!condition) {
    throw new Error(`TEST FAILED: ${message}`);
  }
}

function expectError(
  operation: () => void,
  message: string
): void {
  let failed = false;

  try {
    operation();
  } catch {
    failed = true;
  }

  assert(failed, message);
}

const agent: AgentDefinition = {
  id: "test.agent",
  name: "Test Agent",
  version: "1.0.0",
  description: "Contract test agent",
  status: "experimental",
  capabilities: ["test.capability"],
  tools: ["test.tool"],
  permissions: ["test.read"],
  riskLevel: "low",
};

const capability: CapabilityDefinition = {
  id: "test.capability",
  name: "Test Capability",
  version: "1.0.0",
  description: "Contract test capability",
  riskLevel: "low",
  requiredPermissions: ["test.read"],
  executionMode: "synchronous",
};

const tool: ToolDefinition = {
  id: "test.tool",
  name: "Test Tool",
  version: "1.0.0",
  description: "Contract test tool",
  capabilities: ["test.capability"],
  permissions: ["test.read"],
  riskLevel: "low",
  status: "available",
};

const agents = new AgentRegistry();
const capabilities = new CapabilityRegistry();
const tools = new ToolRegistry();

/**
 * Registration
 */
agents.register(agent);
capabilities.register(capability);
tools.register(tool);

assert(
  agents.size === 1,
  "Agent registry should contain one agent."
);

assert(
  capabilities.size === 1,
  "Capability registry should contain one capability."
);

assert(
  tools.size === 1,
  "Tool registry should contain one tool."
);

/**
 * Resolution
 */
assert(
  agents.get("test.agent").id === "test.agent",
  "Registered agent should resolve."
);

assert(
  capabilities.get("test.capability").id ===
    "test.capability",
  "Registered capability should resolve."
);

assert(
  tools.get("test.tool").id === "test.tool",
  "Registered tool should resolve."
);

/**
 * Existence
 */
assert(
  agents.has("test.agent"),
  "Agent registry should report existing agent."
);

assert(
  capabilities.has("test.capability"),
  "Capability registry should report existing capability."
);

assert(
  tools.has("test.tool"),
  "Tool registry should report existing tool."
);

/**
 * Enumeration
 */
assert(
  agents.all().length === 1,
  "Agent registry enumeration should work."
);

assert(
  capabilities.all().length === 1,
  "Capability registry enumeration should work."
);

assert(
  tools.all().length === 1,
  "Tool registry enumeration should work."
);

/**
 * Duplicate protection
 */
expectError(
  () => agents.register(agent),
  "Duplicate agent registration must be rejected."
);

expectError(
  () => capabilities.register(capability),
  "Duplicate capability registration must be rejected."
);

expectError(
  () => tools.register(tool),
  "Duplicate tool registration must be rejected."
);

/**
 * Registry isolation
 */
assert(
  !agents.has("test.capability"),
  "Agent registry must not contain capabilities."
);

assert(
  !capabilities.has("test.tool"),
  "Capability registry must not contain tools."
);

assert(
  !tools.has("test.agent"),
  "Tool registry must not contain agents."
);

console.log(
  "DREVAIA OS Control Plane v0.1 contract test: PASS"
);
