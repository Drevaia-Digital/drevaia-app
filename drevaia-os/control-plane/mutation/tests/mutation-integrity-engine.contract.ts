import { MutationIntegrityEngine } from "../mutation-integrity-engine.ts";
import type { MutationProposal } from "../mutation-contract.ts";

function cloneProposal(
  proposal: MutationProposal,
  changes: Partial<MutationProposal> = {},
): MutationProposal {
  return {
    ...structuredClone(proposal),
    ...changes,
  };
}

function assert(
  condition: boolean,
  message: string,
): void {
  if (!condition) {
    throw new Error(message);
  }
}

const engine = new MutationIntegrityEngine();

const proposal: MutationProposal = {
  proposalId: "proposal:integrity-engine-test",
  actorId: "agent:test",
  actorType: "agent",
  action: "agent.update",
  targetType: "agent",
  targetId: "agent:creative-director",
  resourceType: "agent",
  reason: "Update agent model policy.",
  requestedChange: {
    modelPolicy: {
      preferredModels: ["model-a", "model-b"],
      minimumQuality: 0.85,
    },
  },
  riskLevel: "medium",
  reversible: true,
  blastRadius: "limited",
  status: "proposed",
  createdAt: "2026-09-15T00:00:00.000Z",
};

const binding = await engine.createBinding(proposal);

assert(
  binding.algorithm === "SHA-256",
  "Expected SHA-256 integrity binding.",
);

assert(
  binding.fingerprint.length === 64,
  "SHA-256 fingerprint must contain 64 hexadecimal characters.",
);

/*
 * Actor identity must be included in the integrity payload.
 */
assert(
  binding.payload.actorId === proposal.actorId,
  "Integrity payload must preserve actorId.",
);

assert(
  binding.payload.actorType === proposal.actorType,
  "Integrity payload must preserve actorType.",
);

const sameProposalVerification =
  await engine.verifyBinding(proposal, binding);

assert(
  sameProposalVerification.valid,
  "Original proposal must verify successfully.",
);

/*
 * Property ordering must not affect the fingerprint.
 */
const reorderedProposal = cloneProposal(proposal, {
  requestedChange: {
    modelPolicy: {
      minimumQuality: 0.85,
      preferredModels: ["model-a", "model-b"],
    },
  },
});

const reorderedBinding =
  await engine.createBinding(reorderedProposal);

assert(
  reorderedBinding.fingerprint === binding.fingerprint,
  "Property ordering must not change the fingerprint.",
);

/*
 * Changing actorId must change the fingerprint.
 */
const changedActor = cloneProposal(proposal, {
  actorId: "agent:different-actor",
});

const changedActorBinding =
  await engine.createBinding(changedActor);

assert(
  changedActorBinding.fingerprint !== binding.fingerprint,
  "Changing actorId must change the fingerprint.",
);

/*
 * Changing actorType must change the fingerprint.
 */
const changedActorType = cloneProposal(proposal, {
  actorType: "system",
});

const changedActorTypeBinding =
  await engine.createBinding(changedActorType);

assert(
  changedActorTypeBinding.fingerprint !== binding.fingerprint,
  "Changing actorType must change the fingerprint.",
);

/*
 * Changing targetId must change the fingerprint.
 */
const changedTarget = cloneProposal(proposal, {
  targetId: "agent:different",
});

const changedTargetBinding =
  await engine.createBinding(changedTarget);

assert(
  changedTargetBinding.fingerprint !== binding.fingerprint,
  "Changing targetId must change the fingerprint.",
);

/*
 * Changing resourceType must change the fingerprint.
 */
const changedResource = cloneProposal(proposal, {
  resourceType: "system",
});

const changedResourceBinding =
  await engine.createBinding(changedResource);

assert(
  changedResourceBinding.fingerprint !== binding.fingerprint,
  "Changing resourceType must change the fingerprint.",
);

/*
 * Changing action must change the fingerprint.
 */
const changedAction = cloneProposal(proposal, {
  action: "agent.disable",
});

const changedActionBinding =
  await engine.createBinding(changedAction);

assert(
  changedActionBinding.fingerprint !== binding.fingerprint,
  "Changing action must change the fingerprint.",
);

/*
 * Changing riskLevel must change the fingerprint.
 */
const changedRisk = cloneProposal(proposal, {
  riskLevel: "high",
});

const changedRiskBinding =
  await engine.createBinding(changedRisk);

assert(
  changedRiskBinding.fingerprint !== binding.fingerprint,
  "Changing riskLevel must change the fingerprint.",
);

/*
 * Changing blastRadius must change the fingerprint.
 */
const changedBlastRadius = cloneProposal(proposal, {
  blastRadius: "broad",
});

const changedBlastRadiusBinding =
  await engine.createBinding(changedBlastRadius);

assert(
  changedBlastRadiusBinding.fingerprint !== binding.fingerprint,
  "Changing blastRadius must change the fingerprint.",
);

/*
 * Changing requestedChange must change the fingerprint.
 */
const changedRequestedChange = cloneProposal(proposal, {
  requestedChange: {
    modelPolicy: {
      preferredModels: ["model-c"],
      minimumQuality: 0.85,
    },
  },
});

const changedRequestedChangeBinding =
  await engine.createBinding(changedRequestedChange);

assert(
  changedRequestedChangeBinding.fingerprint !==
    binding.fingerprint,
  "Changing requestedChange must change the fingerprint.",
);

/*
 * The original binding must not validate a modified proposal.
 */
const tamperedVerification =
  await engine.verifyBinding(
    changedRequestedChange,
    binding,
  );

assert(
  !tamperedVerification.valid,
  "Original binding must fail against a modified proposal.",
);

/*
 * A tampered actor identity must also fail verification.
 */
const tamperedActorProposal = cloneProposal(proposal, {
  actorId: "agent:tampered",
});

const tamperedActorVerification =
  await engine.verifyBinding(
    tamperedActorProposal,
    binding,
  );

assert(
  !tamperedActorVerification.valid,
  "Original binding must fail against a modified actor identity.",
);

/*
 * A tampered fingerprint must fail verification.
 */
const tamperedBinding = {
  ...binding,
  fingerprint:
    "0000000000000000000000000000000000000000000000000000000000000000",
};

const tamperedFingerprintVerification =
  await engine.verifyBinding(
    proposal,
    tamperedBinding,
  );

assert(
  !tamperedFingerprintVerification.valid,
  "Tampered fingerprint must fail verification.",
);

/*
 * A tampered payload must fail verification.
 */
const wrongPayloadBinding = {
  ...binding,
  payload: {
    ...binding.payload,
    targetId: "agent:tampered",
  },
};

const wrongPayloadVerification =
  await engine.verifyBinding(
    proposal,
    wrongPayloadBinding,
  );

assert(
  !wrongPayloadVerification.valid,
  "Tampered payload must fail verification.",
);

console.log(
  "DREVAIA OS Mutation Integrity Engine v0.8.5 security contract test: PASS",
);