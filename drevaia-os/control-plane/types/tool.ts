/**
 * DREVAIA OS
 * Control Plane — Tool Contract
 */

import type { RiskLevel } from "./risk";

export type ToolStatus =
  | "available"
  | "degraded"
  | "unavailable"
  | "deprecated";

export interface ToolDefinition {
  readonly id: string;
  readonly name: string;
  readonly version: string;
  readonly description: string;

  readonly capabilities: readonly string[];
  readonly permissions: readonly string[];

  readonly riskLevel: RiskLevel;
  readonly status: ToolStatus;
}
