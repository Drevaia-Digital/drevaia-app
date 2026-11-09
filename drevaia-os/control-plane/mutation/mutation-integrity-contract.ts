import type { MutationProposal } from "./mutation-contract";

export interface MutationIntegrityPayload {
  readonly proposalId: string;

  readonly actorId: MutationProposal["actorId"];
  readonly actorType: MutationProposal["actorType"];

  readonly action: MutationProposal["action"];

  readonly targetType: MutationProposal["targetType"];
  readonly targetId: string;

  readonly resourceType: MutationProposal["resourceType"];

  readonly reason: string;

  readonly requestedChange: unknown;

  readonly riskLevel: MutationProposal["riskLevel"];
  readonly reversible: boolean;
  readonly blastRadius: MutationProposal["blastRadius"];
}

export interface MutationIntegrityBinding {
  readonly algorithm: "SHA-256";
  readonly fingerprint: string;
  readonly payload: MutationIntegrityPayload;
}

export interface MutationIntegrityVerificationResult {
  readonly valid: boolean;
  readonly expectedFingerprint: string;
  readonly actualFingerprint: string;
  readonly reason: string;
}

export interface MutationIntegrityEngineContract {
  createBinding(
    proposal: MutationProposal,
  ): Promise<MutationIntegrityBinding>;

  verifyBinding(
    proposal: MutationProposal,
    binding: MutationIntegrityBinding,
  ): Promise<MutationIntegrityVerificationResult>;
}