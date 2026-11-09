/**
 * DREVAIA OS
 * Control Plane — Capability Authorization Contract
 */

export interface CapabilityAuthorizationInput {
  readonly agentId: string;
  readonly capabilityId: string;
}

export interface CapabilityAuthorizationResult {
  readonly allowed: boolean;
  readonly agentId: string;
  readonly capabilityId: string;
  readonly matchedAgentId?: string;
  readonly matchedCapabilityId?: string;
  readonly missingPermissions: readonly string[];
  readonly reason: string;
}
