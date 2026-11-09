/**
 * DREVAIA OS
 * Control Plane — Capability Authorization Engine v0.1
 *
 * Verifies whether an agent is explicitly authorized
 * to use a capability and whether all permissions required
 * by that capability are declared by the agent.
 *
 * This engine does not execute capabilities, tools, workflows,
 * AI providers, or external operations.
 */

import type { AgentDefinition } from "../types/agent.ts";
import type { CapabilityDefinition } from "../types/capability.ts";
import type { AgentRegistry } from "../registries/agent-registry.ts";
import type { CapabilityRegistry } from "../registries/capability-registry.ts";
import type {
  CapabilityAuthorizationInput,
  CapabilityAuthorizationResult,
} from "./capability-authorization-contract.ts";

export class CapabilityAuthorizationEngine {
  constructor(
    private readonly agents: AgentRegistry,
    private readonly capabilities: CapabilityRegistry
  ) {}

  public evaluate(
    input: CapabilityAuthorizationInput
  ): CapabilityAuthorizationResult {
    let agent: AgentDefinition;

    try {
      agent = this.agents.get(input.agentId);
    } catch {
      return {
        allowed: false,
        agentId: input.agentId,
        capabilityId: input.capabilityId,
        missingPermissions: [],
        reason: `Agent "${input.agentId}" is not registered.`,
      };
    }

    let capability: CapabilityDefinition;

    try {
      capability = this.capabilities.get(input.capabilityId);
    } catch {
      return {
        allowed: false,
        agentId: input.agentId,
        capabilityId: input.capabilityId,
        missingPermissions: [],
        reason: `Capability "${input.capabilityId}" is not registered.`,
      };
    }

    if (!agent.capabilities.includes(capability.id)) {
      return {
        allowed: false,
        agentId: input.agentId,
        capabilityId: input.capabilityId,
        matchedAgentId: agent.id,
        matchedCapabilityId: capability.id,
        missingPermissions: [],
        reason: `Agent "${agent.id}" is not authorized for capability "${capability.id}".`,
      };
    }

    const missingPermissions =
      capability.requiredPermissions.filter(
        (permissionId) =>
          !agent.permissions.includes(permissionId)
      );

    if (missingPermissions.length > 0) {
      return {
        allowed: false,
        agentId: input.agentId,
        capabilityId: input.capabilityId,
        matchedAgentId: agent.id,
        matchedCapabilityId: capability.id,
        missingPermissions,
        reason:
          `Agent "${agent.id}" is missing required permissions: ` +
          missingPermissions.join(", ") +
          ".",
      };
    }

    return {
      allowed: true,
      agentId: input.agentId,
      capabilityId: input.capabilityId,
      matchedAgentId: agent.id,
      matchedCapabilityId: capability.id,
      missingPermissions: [],
      reason:
        `Agent "${agent.id}" is authorized for capability "${capability.id}".`,
    };
  }
}
