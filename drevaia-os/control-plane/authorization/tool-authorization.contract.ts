/**
 * DREVAIA OS
 * Control Plane — Tool Authorization v0.1 Contract Test
 */

import { AgentRegistry } from "../registries/agent-registry.ts";
import { ToolRegistry } from "../registries/tool-registry.ts";
import { ToolAuthorizationEngine } from "./tool-authorization-engine.ts";

import type { AgentDefinition } from "../types/agent.ts";
import type { ToolDefinition } from "../types/tool.ts";

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

function expectError(action: () => void, message: string): void {
  let failed = false;

  try {
    action();
  } catch {
    failed = true;
  }

  assert(failed, message);
}

const agents = new AgentRegistry();
const tools = new ToolRegistry();

const authorizedAgent: AgentDefinition = {
  id: "agent.writer",
  name: "Writer Agent",
  version: "0.1.0",
  description: "Test writer agent.",
  status: "active",
  capabilities: ["write-content"],
  tools: ["tool.editor"],
  permissions: ["content-write"],
  riskLevel: "low",
  memoryPolicy: {
    read: false,
    write: false,
    scopes: [],
  },
};

const missingPermissionAgent: AgentDefinition = {
  ...authorizedAgent,
  id: "agent.restricted",
  tools: ["tool.editor"],
  permissions: [],
};

const unauthorizedToolAgent: AgentDefinition = {
  ...authorizedAgent,
  id: "agent.no-tool",
  tools: [],
};

const unavailableToolAgent: AgentDefinition = {
  ...authorizedAgent,
  id: "agent.unavailable-tool",
  tools: ["tool.unavailable"],
};

const incompatibleToolAgent: AgentDefinition = {
  ...authorizedAgent,
  id: "agent.incompatible-tool",
  tools: ["tool.incompatible"],
};

const unavailableTool: ToolDefinition = {
  id: "tool.unavailable",
  name: "Unavailable Tool",
  version: "0.1.0",
  description: "Unavailable test tool.",
  capabilities: ["write-content"],
  permissions: ["content-write"],
  riskLevel: "low",
  status: "unavailable",
};

const incompatibleTool: ToolDefinition = {
  id: "tool.incompatible",
  name: "Incompatible Tool",
  version: "0.1.0",
  description: "Tool that does not support the requested capability.",
  capabilities: ["publish-content"],
  permissions: ["content-write"],
  riskLevel: "medium",
  status: "available",
};

const editorTool: ToolDefinition = {
  id: "tool.editor",
  name: "Editor Tool",
  version: "0.1.0",
  description: "Test editing tool.",
  capabilities: ["write-content"],
  permissions: ["content-write"],
  riskLevel: "low",
  status: "available",
};

agents.register(authorizedAgent);
agents.register(missingPermissionAgent);
agents.register(unauthorizedToolAgent);
agents.register(unavailableToolAgent);
agents.register(incompatibleToolAgent);

tools.register(editorTool);
tools.register(unavailableTool);
tools.register(incompatibleTool);

const engine = new ToolAuthorizationEngine(agents, tools);

// 1. Fully authorized.
const allowed = engine.evaluate({
  agentId: "agent.writer",
  capabilityId: "write-content",
  toolId: "tool.editor",
});

assert(
  allowed.allowed === true,
  "Authorized agent should be allowed to use the tool.",
);

assert(
  allowed.matchedAgentId === "agent.writer",
  "Authorized result should contain matched agent.",
);

assert(
  allowed.matchedToolId === "tool.editor",
  "Authorized result should contain matched tool.",
);

assert(
  allowed.missingPermissions.length === 0,
  "Authorized result should have no missing permissions.",
);

// 2. Agent missing required tool permission.
const missingPermission = engine.evaluate({
  agentId: "agent.restricted",
  capabilityId: "write-content",
  toolId: "tool.editor",
});

assert(
  missingPermission.allowed === false,
  "Agent missing tool permission should be denied.",
);

assert(
  missingPermission.missingPermissions.includes("content-write"),
  "Missing permission should be reported.",
);

// 3. Agent not authorized for tool.
const unauthorizedTool = engine.evaluate({
  agentId: "agent.no-tool",
  capabilityId: "write-content",
  toolId: "tool.editor",
});

assert(
  unauthorizedTool.allowed === false,
  "Agent without tool authorization should be denied.",
);

assert(
  unauthorizedTool.reason.includes("not authorized for tool"),
  "Denial reason should identify tool authorization failure.",
);

// 4. Tool unavailable.
const unavailable = engine.evaluate({
  agentId: "agent.unavailable-tool",
  capabilityId: "write-content",
  toolId: "tool.unavailable",
});

assert(
  unavailable.allowed === false,
  "Unavailable tool should be denied.",
);

assert(
  unavailable.reason.includes("not available"),
  "Denial reason should identify tool availability failure.",
);

// 5. Tool does not support requested capability.
const incompatible = engine.evaluate({
  agentId: "agent.incompatible-tool",
  capabilityId: "write-content",
  toolId: "tool.incompatible",
});

assert(
  incompatible.allowed === false,
  "Tool without requested capability should be denied.",
);

assert(
  incompatible.reason.includes("does not support capability"),
  "Denial reason should identify capability mismatch.",
);

// 6. Unknown agent.
const unknownAgent = engine.evaluate({
  agentId: "agent.unknown",
  capabilityId: "write-content",
  toolId: "tool.editor",
});

assert(
  unknownAgent.allowed === false,
  "Unknown agent should be denied.",
);

assert(
  unknownAgent.reason.includes("not registered"),
  "Unknown agent should produce a registration failure.",
);

// 7. Unknown tool.
const unknownTool = engine.evaluate({
  agentId: "agent.writer",
  capabilityId: "write-content",
  toolId: "tool.unknown",
});

assert(
  unknownTool.allowed === false,
  "Unknown tool should be denied.",
);

assert(
  unknownTool.reason.includes("not registered"),
  "Unknown tool should produce a registration failure.",
);

// 8. Registry duplicate protections remain intact.
expectError(
  () => agents.register(authorizedAgent),
  "Agent registry should reject duplicate registration.",
);

expectError(
  () => tools.register(editorTool),
  "Tool registry should reject duplicate registration.",
);

console.log(
  "DREVAIA OS Tool Authorization v0.1 contract test: PASS",
);