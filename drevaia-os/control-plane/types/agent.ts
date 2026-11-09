/**
 * DREVAIA OS
 * Control Plane — Agent Contract
 */

import type { RiskLevel } from "./risk";

export type AgentStatus =
  | "experimental"
  | "active"
  | "deprecated"
  | "disabled";

export interface AgentDefinition {
  readonly id: string;
  readonly name: string;
  readonly version: string;
  readonly description: string;
  readonly status: AgentStatus;

  readonly capabilities: readonly string[];
  readonly tools: readonly string[];

  readonly permissions: readonly string[];

  readonly riskLevel: RiskLevel;

  readonly modelPolicy?: {
    readonly preferredProviders?: readonly string[];
    readonly preferredModels?: readonly string[];
    readonly minimumQuality?: "standard" | "high" | "critical";
    readonly maxCostPerExecution?: number;
  };

  readonly memoryPolicy?: {
    readonly read: boolean;
    readonly write: boolean;
    readonly scopes?: readonly string[];
  };

  readonly qualityRequirements?: {
    readonly minimumScore?: number;
    readonly requiredReview?: boolean;
  };
}
