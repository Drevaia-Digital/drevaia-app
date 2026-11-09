import type { MutationProposal } from "../mutation-contract";
import type {
  MutationIntegrityBinding,
  MutationIntegrityVerificationResult,
} from "../mutation-integrity-contract";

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
  createdAt: "2026-09-15T00:00:00.000Z",
};

const binding: MutationIntegrityBinding = {
  algorithm: "SHA-256",
  fingerprint: "test-fingerprint",
  payload: {
    proposalId: proposal.proposalId,
    action: proposal.action,
    targetType: proposal.targetType,
    targetId: proposal.targetId,
    resourceType: proposal.resourceType,
    reason: proposal.reason,
    requestedChange: proposal.requestedChange,
    riskLevel: proposal.riskLevel,
    reversible: proposal.reversible,
    blastRadius: proposal.blastRadius,
  },
};

const verification: MutationIntegrityVerificationResult = {
  valid: true,
  expectedFingerprint: "test-fingerprint",
  actualFingerprint: "test-fingerprint",
  reason: "Integrity verified.",
};

if (binding.algorithm !== "SHA-256") {
  throw new Error("Integrity contract must use SHA-256.");
}

if (binding.payload.proposalId !== proposal.proposalId) {
  throw new Error("Integrity payload must preserve proposalId.");
}

if (binding.payload.targetId !== proposal.targetId) {
  throw new Error("Integrity payload must preserve targetId.");
}

if (binding.payload.resourceType !== proposal.resourceType) {
  throw new Error("Integrity payload must preserve resourceType.");
}

if (!verification.valid) {
  throw new Error("Valid integrity verification must be accepted.");
}

console.log(
  "DREVAIA OS Mutation Integrity Contract v0.8.1: PASS",
);