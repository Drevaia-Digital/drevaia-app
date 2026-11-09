/**
 * DREVAIA OS
 * Control Plane — Authority Policy v0.6.1
 *
 * Defines the explicit rules governing system mutations.
 *
 * Authority Policy is human-governed.
 * Autonomous actors must never be able to modify
 * the policy that governs their own authority.
 */

import type { GovernanceActor } from "../types/governance.ts";
import type {
  AuthorityAction,
  AuthorityDecision,
} from "./authority-contract.ts";

export interface AuthorityRule {
  readonly id: string;
  readonly action: AuthorityAction;
  readonly actor: GovernanceActor;
  readonly decision: AuthorityDecision;
  readonly targetType?: string;
  readonly description: string;
}

export interface AuthorityPolicy {
  readonly id: string;
  readonly version: string;
  readonly description: string;
  readonly rules: readonly AuthorityRule[];
  readonly humanGoverned: true;
}