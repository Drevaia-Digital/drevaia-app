/**
 * DREVAIA OS
 * Control Plane — Capability Authorization v0.1 Contract Test
 */

import { AgentRegistry } from "../registries/agent-registry.ts";
import { CapabilityRegistry } from "../registries/capability-registry.ts";
import { CapabilityAuthorizationEngine } from "./capability-authorization-engine.ts";
import type { AgentDefinition } from "../types/agent.ts";
import type { CapabilityDefinition } from "../types/capability.ts";

function assert(
  condition: boolean,
  message: string
): void {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

const agents = new AgentRegistry();
const capabilities = new CapabilityRegistry();

const capability: CapabilityDefinition = {
  id: "generate-editorial",
  name: "Generate Editorial",
  version: "1.0.0",
  description: "Generate an editorial edition.",
  riskLevel: "medium",
  requiredPermissions: [
    "content.read",
    "content.write",
  ],
  executionMode: "synchronous",
};

const authorizedAgent: AgentDefinition = {
  id: "editorial-writer",
  name: "Editorial Writer",
  version: "1.0.0",
  description: "Creates editorial content.",
  status: "active",
  capabilities: ["generate-editorial"],
  tools: [],
  permissions: [
    "content.read",
    "content.write",
  ],
  riskLevel: "medium",
};

const missingPermissionAgent: AgentDefinition = {
  id: "limited-writer",
  name: "Limited Writer",
  version: "1.0.0",
  description: "Writer with incomplete permissions.",
  status: "active",
  capabilities: ["generate-editorial"],
  tools: [],
  permissions: ["content.read"],
  riskLevel: "medium",
};

const unauthorizedAgent: AgentDefinition = {
  id: "publisher",
  name: "Publisher",
  version: "1.0.0",
  description: "Publisher without editorial capability.",
  status: "active",
  capabilities: ["publish-instagram"],
  tools: [],
  permissions: [
    "content.read",
    "content.write",
  ],
  riskLevel: "high",
};

agents.register(authorizedAgent);
agents.register(missingPermissionAgent);
agents.register(unauthorizedAgent);

capabilities.register(capability);

const engine = new CapabilityAuthorizationEngine(
  agents,
  capabilities
);

const allowed = engine.evaluate({
  agentId: "editorial-writer",
  capabilityId: "generate-editorial",
});

assert(
  allowed.allowed === true,
  "authorized agent should be allowed"
);

assert(
  allowed.missingPermissions.length === 0,
  "authorized agent should have no missing permissions"
);

const missingPermission = engine.evaluate({
  agentId: "limited-writer",
  capabilityId: "generate-editorial",
});

assert(
  missingPermission.allowed === false,
  "agent with missing permission should be denied"
);

assert(
  missingPermission.missingPermissions.length === 1 &&
    missingPermission.missingPermissions[0] === "content.write",
  "missing permission should be reported"
);

const unauthorized = engine.evaluate({
  agentId: "publisher",
  capabilityId: "generate-editorial",
});

assert(
  unauthorized.allowed === false,
  "agent without capability should be denied"
);

assert(
  unauthorized.missingPermissions.length === 0,
  "capability denial should not be confused with missing permissions"
);

const unknownAgent = engine.evaluate({
  agentId: "unknown-agent",
  capabilityId: "generate-editorial",
});

assert(
  unknownAgent.allowed === false,
  "unknown agent should be denied"
);

const unknownCapability = engine.evaluate({
  agentId: "editorial-writer",
  capabilityId: "unknown-capability",
});

assert(
  unknownCapability.allowed === false,
  "unknown capability should be denied"
);

console.log(
  "DREVAIA OS Capability Authorization v0.1 contract test: PASS"
);
