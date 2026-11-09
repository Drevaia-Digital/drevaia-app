import type { MutationProposal } from "./mutation-contract";

import type {
  MutationIntegrityBinding,
  MutationIntegrityEngineContract,
  MutationIntegrityPayload,
  MutationIntegrityVerificationResult,
} from "./mutation-integrity-contract";

function isPlainObject(
  value: unknown,
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function canonicalize(
  value: unknown,
): string {
  if (value === null) {
    return "null";
  }

  if (typeof value === "string") {
    return JSON.stringify(value);
  }

  if (typeof value === "number") {
    if (!Number.isFinite(value)) {
      throw new Error(
        "Non-finite numbers are not supported.",
      );
    }

    return JSON.stringify(value);
  }

  if (typeof value === "boolean") {
    return value ? "true" : "false";
  }

  if (Array.isArray(value)) {
    return `[${value
      .map(canonicalize)
      .join(",")}]`;
  }

  if (isPlainObject(value)) {
    const keys =
      Object.keys(value).sort();

    return `{${keys
      .map(
        (key) =>
          `${JSON.stringify(key)}:${canonicalize(
            value[key],
          )}`,
      )
      .join(",")}}`;
  }

  throw new Error(
    `Unsupported value type: ${typeof value}.`,
  );
}

function payloadFromProposal(
  proposal: MutationProposal,
): MutationIntegrityPayload {
  return {
    proposalId:
      proposal.proposalId,

    actorId:
      proposal.actorId,

    actorType:
      proposal.actorType,

    action:
      proposal.action,

    targetType:
      proposal.targetType,

    targetId:
      proposal.targetId,

    resourceType:
      proposal.resourceType,

    reason:
      proposal.reason,

    requestedChange:
      proposal.requestedChange,

    riskLevel:
      proposal.riskLevel,

    reversible:
      proposal.reversible,

    blastRadius:
      proposal.blastRadius,
  };
}

async function sha256(
  value: string,
): Promise<string> {
  const data =
    new TextEncoder().encode(value);

  const digest =
    await globalThis.crypto.subtle.digest(
      "SHA-256",
      data,
    );

  return Array.from(
    new Uint8Array(digest),
  )
    .map(
      (byte) =>
        byte.toString(16).padStart(2, "0"),
    )
    .join("");
}

function canonicalPayload(
  payload: MutationIntegrityPayload,
): string {
  return canonicalize(payload);
}

export class MutationIntegrityEngine
  implements MutationIntegrityEngineContract
{
  async createBinding(
    proposal: MutationProposal,
  ): Promise<MutationIntegrityBinding> {
    const payload =
      payloadFromProposal(proposal);

    const canonical =
      canonicalPayload(payload);

    const fingerprint =
      await sha256(canonical);

    return {
      algorithm: "SHA-256",
      fingerprint,
      payload,
    };
  }

  async verifyBinding(
    proposal: MutationProposal,
    binding: MutationIntegrityBinding,
  ): Promise<MutationIntegrityVerificationResult> {
    const expectedBinding =
      await this.createBinding(proposal);

    const valid =
      binding.algorithm === "SHA-256" &&
      binding.fingerprint ===
        expectedBinding.fingerprint &&
      canonicalize(binding.payload) ===
        canonicalize(
          expectedBinding.payload,
        );

    if (valid) {
      return {
        valid: true,

        expectedFingerprint:
          expectedBinding.fingerprint,

        actualFingerprint:
          binding.fingerprint,

        reason:
          "Mutation integrity verified.",
      };
    }

    return {
      valid: false,

      expectedFingerprint:
        expectedBinding.fingerprint,

      actualFingerprint:
        binding.fingerprint,

      reason:
        "Mutation integrity verification failed.",
    };
  }
}