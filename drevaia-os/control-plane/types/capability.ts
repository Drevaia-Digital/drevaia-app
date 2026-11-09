/**
 * DREVAIA OS
 * Control Plane — Capability Contract
 */

import type { RiskLevel } from "./risk";

export interface CapabilityDefinition {
  readonly id: string;
  readonly name: string;
  readonly version: string;
  readonly description: string;

  readonly inputSchema?: unknown;
  readonly outputSchema?: unknown;

  readonly riskLevel: RiskLevel;

  readonly requiredPermissions: readonly string[];

  readonly executionMode:
    | "synchronous"
    | "asynchronous"
    | "workflow";
}
