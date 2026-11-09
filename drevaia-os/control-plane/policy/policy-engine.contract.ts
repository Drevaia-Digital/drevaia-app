/**
 * DREVAIA OS
 * Policy Engine v0.5 Contract Test
 *
 * Verifies:
 * - exact resource/action matching
 * - actor-specific policies
 * - capability-specific policies
 * - tool-specific policies
 * - scope-specific policies
 * - specificity precedence
 * - explicit review
 * - default deny
 * - deterministic equal-specificity resolution
 * - fail-closed conflicting policies
 */

import { PolicyEngine } from "./policy-engine.ts";

import type { PolicyDefinition } from "./policy-contract.ts";

function assert(
  condition: boolean,
  message: string,
): void {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

const engine = new PolicyEngine();

const policies: PolicyDefinition[] = [
  // General policy.
  {
    id: "policy.content-write-general",
    resource: "content",
    action: "write",
    decision: "allow",
    reason: "Content writing is generally allowed.",
  },

  // Actor-specific policy.
  {
    id: "policy.content-write-agent-writer",
    resource: "content",
    action: "write",
    actorId: "agent.writer",
    decision: "review",
    reason: "Writer agent content requires review.",
  },

  // Capability-specific policy.
  {
    id: "policy.content-write-editorial",
    resource: "content",
    action: "write",
    capabilityId: "editorial-writing",
    decision: "allow",
    reason: "Editorial writing is allowed.",
  },

  // Tool-specific policy.
  {
    id: "policy.content-write-editor-tool",
    resource: "content",
    action: "write",
    toolId: "tool.editor",
    decision: "deny",
    reason: "Editor tool is restricted by policy.",
  },

  // Scope-specific policy.
  {
    id: "policy.content-write-public",
    resource: "content",
    action: "write",
    scope: "public",
    decision: "review",
    reason: "Public content requires review.",
  },

  // Fully specific policy.
  {
    id: "policy.content-write-writer-editor-public",
    resource: "content",
    action: "write",
    actorId: "agent.writer",
    capabilityId: "editorial-writing",
    toolId: "tool.editor",
    scope: "public",
    decision: "deny",
    reason: "This exact combination is denied.",
  },

  // Explicit review policy.
  {
    id: "policy.content-delete",
    resource: "content",
    action: "delete",
    decision: "review",
    reason: "Content deletion requires review.",
  },
];

// 1. General policy match.
const general = engine.evaluate({
  actorId: "agent.other",
  resource: "content",
  action: "write",
  policies,
});

assert(
  general.decision === "allow",
  "General matching policy should allow the operation.",
);

assert(
  general.matchedPolicyId ===
    "policy.content-write-general",
  "General policy should be identified.",
);

// 2. Default deny when no policy matches.
const noMatch = engine.evaluate({
  actorId: "agent.other",
  resource: "content",
  action: "publish",
  policies,
});

assert(
  noMatch.decision === "deny",
  "No matching policy must default to deny.",
);

assert(
  noMatch.matchedPolicyId === undefined,
  "Default deny must not report a matched policy.",
);

assert(
  noMatch.reason === "No matching policy found.",
  "Default deny reason must be explicit.",
);

// 3. Actor-specific policy overrides general policy.
const actorSpecific = engine.evaluate({
  actorId: "agent.writer",
  resource: "content",
  action: "write",
  policies,
});

assert(
  actorSpecific.decision === "review",
  "Actor-specific policy should override general policy.",
);

assert(
  actorSpecific.matchedPolicyId ===
    "policy.content-write-agent-writer",
  "Actor-specific policy should be identified.",
);

// 4. Capability-specific policy.
const capabilitySpecific = engine.evaluate({
  actorId: "agent.other",
  resource: "content",
  action: "write",
  capabilityId: "editorial-writing",
  policies,
});

assert(
  capabilitySpecific.decision === "allow",
  "Capability-specific policy should allow the operation.",
);

assert(
  capabilitySpecific.matchedPolicyId ===
    "policy.content-write-editorial",
  "Capability-specific policy should be identified.",
);

// 5. Tool-specific policy.
const toolSpecific = engine.evaluate({
  actorId: "agent.other",
  resource: "content",
  action: "write",
  toolId: "tool.editor",
  policies,
});

assert(
  toolSpecific.decision === "deny",
  "Tool-specific policy should deny the operation.",
);

assert(
  toolSpecific.matchedPolicyId ===
    "policy.content-write-editor-tool",
  "Tool-specific policy should be identified.",
);

// 6. Scope-specific policy.
const scopeSpecific = engine.evaluate({
  actorId: "agent.other",
  resource: "content",
  action: "write",
  scope: "public",
  policies,
});

assert(
  scopeSpecific.decision === "review",
  "Scope-specific policy should require review.",
);

assert(
  scopeSpecific.matchedPolicyId ===
    "policy.content-write-public",
  "Scope-specific policy should be identified.",
);

// 7. Most-specific policy wins.
const fullySpecific = engine.evaluate({
  actorId: "agent.writer",
  resource: "content",
  action: "write",
  capabilityId: "editorial-writing",
  toolId: "tool.editor",
  scope: "public",
  policies,
});

assert(
  fullySpecific.decision === "deny",
  "Most-specific policy must take precedence.",
);

assert(
  fullySpecific.matchedPolicyId ===
    "policy.content-write-writer-editor-public",
  "Most-specific policy should be identified.",
);

// 8. Explicit review decision.
const review = engine.evaluate({
  actorId: "agent.other",
  resource: "content",
  action: "delete",
  policies,
});

assert(
  review.decision === "review",
  "Review policy must return review.",
);

assert(
  review.matchedPolicyId ===
    "policy.content-delete",
  "Review policy should be identified.",
);

// 9. Equal specificity + ALLOW/ALLOW.
//
// Both policies match the same request and have identical
// specificity. They agree on the decision.
//
// Resolution must be deterministic by policy ID.
const equalAllowA: PolicyDefinition = {
  id: "policy.equal.allow.a",
  resource: "content",
  action: "write",
  actorId: "agent.equal",
  decision: "allow",
  reason: "Equal-specificity allow A.",
};

const equalAllowB: PolicyDefinition = {
  id: "policy.equal.allow.b",
  resource: "content",
  action: "write",
  actorId: "agent.equal",
  decision: "allow",
  reason: "Equal-specificity allow B.",
};

const equalAllow = engine.evaluate({
  actorId: "agent.equal",
  resource: "content",
  action: "write",
  policies: [
    equalAllowB,
    equalAllowA,
  ],
});

assert(
  equalAllow.decision === "allow",
  "Equal-specificity ALLOW policies should remain ALLOW.",
);

assert(
  equalAllow.matchedPolicyId ===
    "policy.equal.allow.a",
  "Equal-specificity resolution must be deterministic by policy ID.",
);

// 10. Equal specificity + DENY/DENY.
//
// Both policies agree on DENY.
const equalDenyA: PolicyDefinition = {
  id: "policy.equal.deny.a",
  resource: "content",
  action: "write",
  actorId: "agent.equal-deny",
  decision: "deny",
  reason: "Equal-specificity deny A.",
};

const equalDenyB: PolicyDefinition = {
  id: "policy.equal.deny.b",
  resource: "content",
  action: "write",
  actorId: "agent.equal-deny",
  decision: "deny",
  reason: "Equal-specificity deny B.",
};

const equalDeny = engine.evaluate({
  actorId: "agent.equal-deny",
  resource: "content",
  action: "write",
  policies: [
    equalDenyB,
    equalDenyA,
  ],
});

assert(
  equalDeny.decision === "deny",
  "Equal-specificity DENY policies should remain DENY.",
);

assert(
  equalDeny.matchedPolicyId ===
    "policy.equal.deny.a",
  "Equal-specificity DENY resolution must be deterministic by policy ID.",
);

// 11. Equal specificity + REVIEW/REVIEW.
//
// Both policies agree on REVIEW.
const equalReviewA: PolicyDefinition = {
  id: "policy.equal.review.a",
  resource: "content",
  action: "write",
  actorId: "agent.equal-review",
  decision: "review",
  reason: "Equal-specificity review A.",
};

const equalReviewB: PolicyDefinition = {
  id: "policy.equal.review.b",
  resource: "content",
  action: "write",
  actorId: "agent.equal-review",
  decision: "review",
  reason: "Equal-specificity review B.",
};

const equalReview = engine.evaluate({
  actorId: "agent.equal-review",
  resource: "content",
  action: "write",
  policies: [
    equalReviewB,
    equalReviewA,
  ],
});

assert(
  equalReview.decision === "review",
  "Equal-specificity REVIEW policies should remain REVIEW.",
);

assert(
  equalReview.matchedPolicyId ===
    "policy.equal.review.a",
  "Equal-specificity REVIEW resolution must be deterministic by policy ID.",
);

// 12. Equal specificity + conflicting decisions.
//
// ALLOW and DENY at identical specificity must fail closed.
const conflictAllow: PolicyDefinition = {
  id: "policy.conflict.allow",
  resource: "content",
  action: "publish",
  actorId: "agent.conflict",
  decision: "allow",
  reason: "Conflicting allow policy.",
};

const conflictDeny: PolicyDefinition = {
  id: "policy.conflict.deny",
  resource: "content",
  action: "publish",
  actorId: "agent.conflict",
  decision: "deny",
  reason: "Conflicting deny policy.",
};

const conflict = engine.evaluate({
  actorId: "agent.conflict",
  resource: "content",
  action: "publish",
  policies: [
    conflictAllow,
    conflictDeny,
  ],
});

assert(
  conflict.decision === "deny",
  "Conflicting equal-specificity policies must fail closed to DENY.",
);

assert(
  conflict.matchedPolicyId === undefined,
  "A policy conflict must not report a winning policy.",
);

assert(
  conflict.reason.includes(
    "Conflicting policies with equal specificity",
  ),
  "Policy conflict reason must explicitly identify the conflict.",
);

assert(
  conflict.reason.includes(
    "policy.conflict.allow",
  ),
  "Conflict reason must identify the allow policy.",
);

assert(
  conflict.reason.includes(
    "policy.conflict.deny",
  ),
  "Conflict reason must identify the deny policy.",
);

// 13. Determinism.
//
// Reversing the policy input order must produce the same
// decision and matched policy.
const deterministicForward = engine.evaluate({
  actorId: "agent.equal",
  resource: "content",
  action: "write",
  policies: [
    equalAllowA,
    equalAllowB,
  ],
});

const deterministicReverse = engine.evaluate({
  actorId: "agent.equal",
  resource: "content",
  action: "write",
  policies: [
    equalAllowB,
    equalAllowA,
  ],
});

assert(
  deterministicForward.decision ===
    deterministicReverse.decision,
  "Policy decision must not depend on input order.",
);

assert(
  deterministicForward.matchedPolicyId ===
    deterministicReverse.matchedPolicyId,
  "Matched policy must not depend on input order.",
);

console.log(
  "DREVAIA OS Policy Engine v0.5 hardened contract test: PASS",
);