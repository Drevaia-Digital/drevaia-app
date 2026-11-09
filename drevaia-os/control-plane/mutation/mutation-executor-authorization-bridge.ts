import type { MutationAuthorization } from "./mutation-authorization-contract";
import type { MutationProposal } from "./mutation-contract";
import { MutationIntegrityEngine } from "./mutation-integrity-engine.ts";
import type {
  MutationExecutorAuthorizationBridgeContract,
  MutationExecutorAuthorizationBridgeRequest,
  MutationExecutorAuthorizationBridgeResult,
} from "./mutation-executor-authorization-bridge-contract";

export class MutationExecutorAuthorizationBridge
  implements MutationExecutorAuthorizationBridgeContract
{
  private readonly integrityEngine: MutationIntegrityEngine;

  constructor(
    integrityEngine: MutationIntegrityEngine = new MutationIntegrityEngine(),
  ) {
    this.integrityEngine = integrityEngine;
  }

  async verify(
    request: MutationExecutorAuthorizationBridgeRequest,
  ): Promise<MutationExecutorAuthorizationBridgeResult> {
    if (!request) {
      return this.deny(
        "",
        "",
        "",
        "Bridge request is missing.",
        "unknown",
      );
    }

    const {
      executionId,
      authorization,
      proposal,
    } = request;

    if (!this.isNonBlankString(executionId)) {
      return this.deny(
        "",
        authorization?.authorizationId ?? "",
        proposal?.proposalId ?? "",
        "Execution identity is missing or invalid.",
        authorization?.status ?? "unknown",
      );
    }

    if (!authorization) {
      return this.deny(
        executionId,
        "",
        proposal?.proposalId ?? "",
        "Authorization is missing.",
        "unknown",
      );
    }

    if (!proposal) {
      return this.deny(
        executionId,
        authorization.authorizationId ?? "",
        "",
        "Proposal is missing.",
        authorization.status,
      );
    }

    if (authorization.status !== "issued") {
      return this.deny(
        executionId,
        authorization.authorizationId ?? "",
        proposal.proposalId ?? "",
        `Authorization is not consumable in status "${String(
          authorization.status,
        )}".`,
        authorization.status,
      );
    }

    if (!this.isNonBlankString(authorization.authorizationId)) {
      return this.deny(
        executionId,
        "",
        proposal.proposalId ?? "",
        "Authorization identity is missing or invalid.",
        authorization.status,
      );
    }

    if (!this.isNonBlankString(authorization.proposalId)) {
      return this.deny(
        executionId,
        authorization.authorizationId,
        proposal.proposalId ?? "",
        "Authorization proposal identity is missing or invalid.",
        authorization.status,
      );
    }

    if (!this.isNonBlankString(proposal.proposalId)) {
      return this.deny(
        executionId,
        authorization.authorizationId,
        "",
        "Proposal identity is missing or invalid.",
        authorization.status,
      );
    }

    if (authorization.proposalId !== proposal.proposalId) {
      return this.deny(
        executionId,
        authorization.authorizationId,
        proposal.proposalId,
        "Authorization and proposal identities do not match.",
        authorization.status,
      );
    }

    if (
      authorization.requesterId !== proposal.actorId ||
      authorization.requesterActorType !== proposal.actorType
    ) {
      return this.deny(
        executionId,
        authorization.authorizationId,
        proposal.proposalId,
        "Authorization requester identity does not match proposal actor identity.",
        authorization.status,
      );
    }

    if (authorization.action !== proposal.action) {
      return this.deny(
        executionId,
        authorization.authorizationId,
        proposal.proposalId,
        "Authorization action does not match proposal action.",
        authorization.status,
      );
    }

    if (authorization.targetType !== proposal.targetType) {
      return this.deny(
        executionId,
        authorization.authorizationId,
        proposal.proposalId,
        "Authorization target type does not match proposal target type.",
        authorization.status,
      );
    }

    if (authorization.targetId !== proposal.targetId) {
      return this.deny(
        executionId,
        authorization.authorizationId,
        proposal.proposalId,
        "Authorization target identity does not match proposal target identity.",
        authorization.status,
      );
    }

    if (authorization.resourceType !== proposal.resourceType) {
      return this.deny(
        executionId,
        authorization.authorizationId,
        proposal.proposalId,
        "Authorization resource type does not match proposal resource type.",
        authorization.status,
      );
    }

    if (
      !this.isNonBlankString(authorization.requesterId) ||
      !this.isNonBlankString(proposal.actorId)
    ) {
      return this.deny(
        executionId,
        authorization.authorizationId,
        proposal.proposalId,
        "Requester or proposal actor identity is invalid.",
        authorization.status,
      );
    }

    if (!this.isNonBlankString(authorization.targetId)) {
      return this.deny(
        executionId,
        authorization.authorizationId,
        proposal.proposalId,
        "Authorization target identity is missing or invalid.",
        authorization.status,
      );
    }

    if (!this.isNonBlankString(proposal.targetId)) {
      return this.deny(
        executionId,
        authorization.authorizationId,
        proposal.proposalId,
        "Proposal target identity is missing or invalid.",
        authorization.status,
      );
    }

    if (authorization.expiresAt !== undefined) {
      if (!this.isNonBlankString(authorization.expiresAt)) {
        return this.deny(
          executionId,
          authorization.authorizationId,
          proposal.proposalId,
          "Authorization expiration is invalid.",
          authorization.status,
        );
      }

      const expiration = Date.parse(authorization.expiresAt);

      if (!Number.isFinite(expiration)) {
        return this.deny(
          executionId,
          authorization.authorizationId,
          proposal.proposalId,
          "Authorization expiration date is invalid.",
          authorization.status,
        );
      }

      if (Date.now() >= expiration) {
        return this.deny(
          executionId,
          authorization.authorizationId,
          proposal.proposalId,
          "Authorization has expired.",
          authorization.status,
        );
      }
    }

    let integrityVerification;

    try {
      integrityVerification =
        await this.integrityEngine.verifyBinding(
          proposal,
          authorization.integrity,
        );
    } catch {
      return this.deny(
        executionId,
        authorization.authorizationId,
        proposal.proposalId,
        "Mutation integrity verification failed.",
        authorization.status,
      );
    }

    if (!integrityVerification.valid) {
      return this.deny(
        executionId,
        authorization.authorizationId,
        proposal.proposalId,
        `Mutation integrity verification failed: ${integrityVerification.reason}`,
        authorization.status,
      );
    }

    return {
      executionId,
      authorizationId: authorization.authorizationId,
      proposalId: proposal.proposalId,
      decision: "allow",
      reason:
        "Mutation authorization bridge verification passed.",
      authorizationStatus: authorization.status,
    };
  }

  private isNonBlankString(
    value: unknown,
  ): value is string {
    return (
      typeof value === "string" &&
      value.trim().length > 0
    );
  }

  private deny(
    executionId: string,
    authorizationId: string,
    proposalId: string,
    reason: string,
    authorizationStatus:
      | MutationAuthorization["status"]
      | "unknown",
  ): MutationExecutorAuthorizationBridgeResult {
    return {
      executionId,
      authorizationId,
      proposalId,
      decision: "deny",
      reason,
      authorizationStatus,
    };
  }
}
