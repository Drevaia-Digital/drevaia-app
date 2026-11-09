import { AuditTrail } from "../audit-trail.ts";

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

const audit = new AuditTrail();

assert(audit.size() === 0, "audit should start empty");

const first = audit.record({
  actorId: "system",
  actorType: "system",
  action: "evaluate-risk",
  resourceType: "operation",
  resourceId: "operation-001",
  executionId: "execution-001",
  riskLevel: "low",
  decision: "allow",
  reason: "Risk level permits autonomous execution.",
  metadata: {
    test: true,
  },
});

assert(first.id.length > 0, "audit event should have an id");
assert(first.timestamp.length > 0, "audit event should have a timestamp");
assert(first.actorId === "system", "actor id should be preserved");
assert(first.actorType === "system", "actor type should be preserved");
assert(first.action === "evaluate-risk", "action should be preserved");
assert(first.resourceType === "operation", "resource type should be preserved");
assert(first.resourceId === "operation-001", "resource id should be preserved");
assert(first.executionId === "execution-001", "execution id should be preserved");
assert(first.riskLevel === "low", "risk level should be preserved");
assert(first.decision === "allow", "decision should be preserved");
assert(
  first.reason === "Risk level permits autonomous execution.",
  "reason should be preserved",
);
assert(first.metadata?.test === true, "metadata should be preserved");

assert(audit.size() === 1, "audit should contain one event");

const second = audit.record({
  actorId: "agent-001",
  actorType: "agent",
  action: "generate-content",
  resourceType: "publication",
  resourceId: "publication-001",
  executionId: "execution-002",
  riskLevel: "medium",
  decision: "review",
  reason: "Human review required.",
});

assert(audit.size() === 2, "audit should contain two events");

const all = audit.all();
assert(all.length === 2, "all should return all events");

const executionEvents = audit.findByExecutionId("execution-001");
assert(
  executionEvents.length === 1,
  "execution lookup should return matching events",
);
assert(
  executionEvents[0].id === first.id,
  "execution lookup should return the correct event",
);

const agentEvents = audit.findByActorId("agent-001");
assert(
  agentEvents.length === 1,
  "actor lookup should return matching events",
);
assert(
  agentEvents[0].id === second.id,
  "actor lookup should return the correct event",
);

const snapshot = [...audit.all()];
snapshot.pop();

assert(
  audit.size() === 2,
  "mutating returned collection must not mutate audit storage",
);

audit.clear();

assert(audit.size() === 0, "clear should remove all events");
assert(
  audit.findByExecutionId("execution-001").length === 0,
  "cleared audit should have no execution events",
);

console.log("DREVAIA OS Audit Trail v0.1 contract test: PASS");
