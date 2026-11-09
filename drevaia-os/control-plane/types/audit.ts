/**
 * DREVAIA OS
 * Control Plane — Audit Contract
 */

export interface AuditEvent {
  readonly id: string;
  readonly timestamp: string;

  readonly actorId: string;
  readonly actorType:
    | "human"
    | "agent"
    | "system";

  readonly action: string;

  readonly resourceType: string;
  readonly resourceId: string;

  readonly executionId?: string;

  readonly riskLevel?: string;

  readonly decision?: string;

  readonly reason?: string;

  readonly metadata?: Readonly<Record<string, unknown>>;
}
