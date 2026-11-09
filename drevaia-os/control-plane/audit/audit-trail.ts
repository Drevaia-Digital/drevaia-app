import type { AuditEvent } from "../types/audit.ts";

export interface AuditEventInput {
  actorId: string;
  actorType: AuditEvent["actorType"];
  action: string;
  resourceType: string;
  resourceId: string;
  executionId?: string;
  riskLevel?: string;
  decision?: string;
  reason?: string;
  metadata?: Readonly<Record<string, unknown>>;
}

export class AuditTrail {
  private readonly events: AuditEvent[] = [];

  record(input: AuditEventInput): AuditEvent {
    const event: AuditEvent = {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      actorId: input.actorId,
      actorType: input.actorType,
      action: input.action,
      resourceType: input.resourceType,
      resourceId: input.resourceId,
      ...(input.executionId !== undefined
        ? { executionId: input.executionId }
        : {}),
      ...(input.riskLevel !== undefined
        ? { riskLevel: input.riskLevel }
        : {}),
      ...(input.decision !== undefined
        ? { decision: input.decision }
        : {}),
      ...(input.reason !== undefined
        ? { reason: input.reason }
        : {}),
      ...(input.metadata !== undefined
        ? { metadata: input.metadata }
        : {}),
    };

    this.events.push(event);

    return event;
  }

  all(): readonly AuditEvent[] {
    return [...this.events];
  }

  findByExecutionId(executionId: string): readonly AuditEvent[] {
    return this.events.filter(
      (event) => event.executionId === executionId,
    );
  }

  findByActorId(actorId: string): readonly AuditEvent[] {
    return this.events.filter(
      (event) => event.actorId === actorId,
    );
  }

  size(): number {
    return this.events.length;
  }

  clear(): void {
    this.events.length = 0;
  }
}
