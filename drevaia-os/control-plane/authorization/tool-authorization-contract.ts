/**
 * DREVAIA OS
 * Control Plane — Tool Authorization Contract
 */

export interface ToolAuthorizationInput {
  readonly agentId: string;
  readonly capabilityId: string;
  readonly toolId: string;
}

export interface ToolAuthorizationResult {
  readonly allowed: boolean;
  readonly agentId: string;
  readonly capabilityId: string;
  readonly toolId: string;
  readonly matchedAgentId?: string;
  readonly matchedCapabilityId?: string;
  readonly matchedToolId?: string;
  readonly missingPermissions: readonly string[];
  readonly reason: string;
}
