/**
 * DREVAIA OS
 * Control Plane — Tool Authorization Engine v0.1
 *
 * Verifies whether an agent is explicitly authorized
 * to use a specific tool for a specific capability.
 *
 * Authorization requires:
 * 1. The agent declares the tool.
 * 2. The tool exists in the registry.
 * 3. The tool is available.
 * 4. The agent declares the requested capability.
 * 5. The tool declares support for the requested capability.
 * 6. All tool permissions are declared by the agent.
 *
 * This engine does not execute tools, workflows,
 * AI providers, or external operations.
 */

import type { AgentDefinition } from "../types/agent.ts";
import type { ToolDefinition } from "../types/tool.ts";
import type { AgentRegistry } from "../registries/agent-registry.ts";
import type { ToolRegistry } from "../registries/tool-registry.ts";

import type {
  ToolAuthorizationInput,
  ToolAuthorizationResult,
} from "./tool-authorization-contract.ts";

export class ToolAuthorizationEngine {
  constructor(
    private readonly agents: AgentRegistry,
    private readonly tools: ToolRegistry,
  ) {}

  public evaluate(
    input: ToolAuthorizationInput,
  ): ToolAuthorizationResult {
    let agent: AgentDefinition;

    try {
      agent = this.agents.get(input.agentId);
    } catch {
      return {
        allowed: false,
        agentId: input.agentId,
        capabilityId: input.capabilityId,
        toolId: input.toolId,
        missingPermissions: [],
        reason:
          `Agent "${input.agentId}" is not registered.`,
      };
    }

    let tool: ToolDefinition;

    try {
      tool = this.tools.get(input.toolId);
    } catch {
      return {
        allowed: false,
        agentId: input.agentId,
        capabilityId: input.capabilityId,
        toolId: input.toolId,
        missingPermissions: [],
        reason:
          `Tool "${input.toolId}" is not registered.`,
      };
    }

    if (!agent.tools.includes(tool.id)) {
      return {
        allowed: false,
        agentId: input.agentId,
        capabilityId: input.capabilityId,
        toolId: input.toolId,
        matchedAgentId: agent.id,
        matchedToolId: tool.id,
        missingPermissions: [],
        reason:
          `Agent "${agent.id}" is not authorized for tool "${tool.id}".`,
      };
    }

    if (tool.status !== "available") {
      return {
        allowed: false,
        agentId: input.agentId,
        capabilityId: input.capabilityId,
        toolId: input.toolId,
        matchedAgentId: agent.id,
        matchedToolId: tool.id,
        missingPermissions: [],
        reason:
          `Tool "${tool.id}" is not available. Current status: "${tool.status}".`,
      };
    }

    if (!agent.capabilities.includes(input.capabilityId)) {
      return {
        allowed: false,
        agentId: input.agentId,
        capabilityId: input.capabilityId,
        toolId: input.toolId,
        matchedAgentId: agent.id,
        matchedToolId: tool.id,
        missingPermissions: [],
        reason:
          `Agent "${agent.id}" is not authorized for capability "${input.capabilityId}".`,
      };
    }

    if (!tool.capabilities.includes(input.capabilityId)) {
      return {
        allowed: false,
        agentId: input.agentId,
        capabilityId: input.capabilityId,
        toolId: input.toolId,
        matchedAgentId: agent.id,
        matchedToolId: tool.id,
        missingPermissions: [],
        reason:
          `Tool "${tool.id}" does not support capability "${input.capabilityId}".`,
      };
    }

    const missingPermissions =
      tool.permissions.filter(
        (permissionId) =>
          !agent.permissions.includes(permissionId),
      );

    if (missingPermissions.length > 0) {
      return {
        allowed: false,
        agentId: input.agentId,
        capabilityId: input.capabilityId,
        toolId: input.toolId,
        matchedAgentId: agent.id,
        matchedToolId: tool.id,
        missingPermissions,
        reason:
          `Agent "${agent.id}" is missing required tool permissions: ` +
          missingPermissions.join(", ") +
          ".",
      };
    }

    return {
      allowed: true,
      agentId: input.agentId,
      capabilityId: input.capabilityId,
      toolId: input.toolId,
      matchedAgentId: agent.id,
      matchedCapabilityId: input.capabilityId,
      matchedToolId: tool.id,
      missingPermissions: [],
      reason:
        `Agent "${agent.id}" is authorized to use tool "${tool.id}" ` +
        `for capability "${input.capabilityId}".`,
    };
  }
}
