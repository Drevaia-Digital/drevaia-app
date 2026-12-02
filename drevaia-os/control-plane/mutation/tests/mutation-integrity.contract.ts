/**
 * DREVAIA OS
 * Mutation Integrity Contract v0.8.5
 *
 * Verifies that the integrity binding includes the mutation payload and
 * its actor identity, and that changing either actor field changes the
 * cryptographic fingerprint.
 */

import { MutationIntegrityEngine } from "../mutation-integrity-engine.ts";
import type { MutationProposal } from "../mutation-contract.ts";

function assert(
  condition: unknown,
  message: string,
): asserts condition {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

const proposal: MutationProposal = {
  proposalId: "proposal:integrity-test",
  actorId: "agent:test",
  actorType: "agent",
  action: "agent.update",
  targetType: "agent",
  targetId: "agent:creative-director",
  resourceType: "agent",
  reason: "Update agent configuration.",
  requestedChange: {
    modelPolicy: {
      preferredModels: ["model-a"],
    },
  },
  riskLevel: "medium",
  reversible: true,
  blastRadius: "limited",
  status: "proposed",
  createdAt: "2099-09-15T00:00:00.000Z",
};

const engine = new MutationIntegrityEngine();
const binding = await engine.createBinding(proposal);

assert(binding.algorithm === "SHA-256", "Integrity must use SHA-256.");
assert(
  /^[0-9a-f]{64}$/.test(binding.fingerprint),
  "SHA-256 fingerprint must contain 64 lowercase hexadecimal characters.",
);
assert(
  binding.payload.proposalId === proposal.proposalId,
  "Integrity payload must preserve proposalId.",
);
assert(
  binding.payload.actorId === proposal.actorId,
  "Integrity payload must preserve actorId.",
);
assert(
  binding.payload.actorType === proposal.actorType,
  "Integrity payload must preserve actorType.",
);
assert(
  binding.payload.targetId === proposal.targetId,
  "Integrity payload must preserve targetId.",
);
assert(
  binding.payload.resourceType === proposal.resourceType,
  "Integrity payload must preserve resourceType.",
);

const originalVerification = await engine.verifyBinding(proposal, binding);
assert(
  originalVerification.valid,
  "The original proposal must verify against its integrity binding.",
);

const changedActor: MutationProposal = {
  ...proposal,
  actorId: "agent:other-actor",
};
const changedActorBinding = await engine.createBinding(changedActor);
assert(
  changedActorBinding.fingerprint !== binding.fingerprint,
  "Changing actorId must change the integrity fingerprint.",
);

const changedActorType: MutationProposal = {
  ...proposal,
  actorType: "system",
};
const changedActorTypeBinding = await engine.createBinding(changedActorType);
assert(
  changedActorTypeBinding.fingerprint !== binding.fingerprint,
  "Changing actorType must change the integrity fingerprint.",
);

const tamperedProposal: MutationProposal = {
  ...proposal,
  requestedChange: {
    modelPolicy: {
      preferredModels: ["model-b"],
    },
  },
};
const tamperedVerification = await engine.verifyBinding(tamperedProposal, binding);
assert(
  !tamperedVerification.valid,
  "A binding must fail verification when the requested change is substituted.",
);

console.log(
  "DREVAIA OS Mutation Integrity Contract v0.8.5: PASS",
);
