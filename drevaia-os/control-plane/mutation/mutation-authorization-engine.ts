/**
 * DREVAIA OS
 * Mutation Authorization Engine v0.8.6
 *
 * Purpose:
 * Issue, validate and consume mutation authorizations.
 *
 * Security properties:
 * - Fail closed.
 * - DENY cannot produce authorization.
 * - REVIEW cannot directly produce authorization.
 * - Required human approval must exist.
 * - Requester cannot self-approve.
 * - Agent/system cannot impersonate human approval.
 * - Proposal/evaluation identity must match.
 * - Mutation integrity must validate.
 * - Authorization expiration is enforced.
 * - Revoked authorization is invalid.
 * - Consumed authorization cannot be reused.
 * - Consumption is separate from validation.
 */

import type {
  MutationProposal,
  MutationEvaluationResult,
} from "./mutation-contract.ts";

import type {
  MutationIntegrityBinding,
} from "./mutation-integrity-contract.ts";

import {
  MutationIntegrityEngine,
} from "./mutation-integrity-engine.ts";

import type {
  IssueAuthorizationInput,
  MutationApproval,
  MutationAuthorization,
  MutationAuthorizationConsumeResult,
  MutationAuthorizationValidationResult,
} from "./mutation-authorization-contract.ts";

/**
 * ============================================================
 * Helpers
 * ============================================================
 */

function assertNonBlank(
  value: string,
  field: string,
): void {
  if (!value.trim()) {
    throw new Error(
      `${field} must not be blank.`,
    );
  }
}

function assertValidIsoDate(
  value: string,
  field: string,
): void {
  const timestamp = Date.parse(value);

  if (!Number.isFinite(timestamp)) {
    throw new Error(
      `${field} must be a valid ISO date.`,
    );
  }
}

function isExpired(
  expiresAt: string | undefined,
): boolean {
  if (!expiresAt) {
    return false;
  }

  return Date.now() >= Date.parse(expiresAt);
}

/**
 * ============================================================
 * Engine
 * ============================================================
 */

export class MutationAuthorizationEngine {

  private readonly integrityEngine:
    MutationIntegrityEngine;

  constructor(
    integrityEngine:
      MutationIntegrityEngine =
        new MutationIntegrityEngine(),
  ) {
    this.integrityEngine =
      integrityEngine;
  }

  /**
   * ==========================================================
   * Issue
   * ==========================================================
   */

  async issue(
    input: IssueAuthorizationInput,
  ): Promise<MutationAuthorization> {

    const {
      proposal,
      evaluation,
      authorizedBy,
      authorizedActorType,
      approval,
      integrity,
      constraints,
      issuedAt,
      expiresAt,
    } = input;

    assertNonBlank(
      proposal.proposalId,
      "proposal.proposalId",
    );

    assertNonBlank(
      proposal.actorId,
      "proposal.actorId",
    );

    assertNonBlank(
      authorizedBy,
      "authorizedBy",
    );

    assertValidIsoDate(
      issuedAt,
      "issuedAt",
    );

    if (expiresAt) {
      assertValidIsoDate(
        expiresAt,
        "expiresAt",
      );

      if (
        Date.parse(expiresAt) <=
        Date.parse(issuedAt)
      ) {
        throw new Error(
          "expiresAt must be later than issuedAt.",
        );
      }
    }

    /**
     * Evaluation must belong to this proposal.
     */
    if (
      evaluation.proposalId !==
      proposal.proposalId
    ) {
      throw new Error(
        "Authorization cannot bind a proposal to a different evaluation.",
      );
    }

    /**
     * DENY is terminal.
     */
    if (
      evaluation.decision === "deny"
    ) {
      throw new Error(
        "DENY cannot produce an authorization.",
      );
    }

    /**
     * REVIEW is not authorization.
     */
    if (
      evaluation.decision === "review"
    ) {
      throw new Error(
        "REVIEW cannot directly produce an authorization.",
      );
    }

    /**
     * Only APPROVE may reach issuance.
     */
    if (
      evaluation.decision !== "approve"
    ) {
      throw new Error(
        "Only APPROVE may produce an authorization.",
      );
    }

    /**
     * Human approval is mandatory when
     * the evaluation requires it.
     */
    if (
      evaluation.requiresHumanApproval
    ) {
      if (!approval) {
        throw new Error(
          "Explicit human approval is required.",
        );
      }

      if (
        approval.approvedActorType !==
        "human"
      ) {
        throw new Error(
          "Only a human actor may satisfy a human approval requirement.",
        );
      }

      if (
        approval.approvedBy ===
        proposal.actorId
      ) {
        throw new Error(
          "Requester cannot self-approve a mutation.",
        );
      }
    }

    /**
     * Authorization issuer cannot contradict
     * the approval artifact.
     */
    if (approval) {
      if (
        approval.approvedActorType !==
        "human" &&
        evaluation.requiresHumanApproval
      ) {
        throw new Error(
          "Invalid approval actor type.",
        );
      }
    }

    /**
     * At least one meaningful constraint.
     */
    if (
      constraints.length === 0
    ) {
      throw new Error(
        "Authorization requires at least one constraint.",
      );
    }

    for (const constraint of constraints) {
      if (!constraint.trim()) {
        throw new Error(
          "Authorization constraints must not contain blank values.",
        );
      }
    }

    /**
     * The integrity binding MUST correspond
     * to the exact proposal.
     */
    const integrityVerification =
      await this.integrityEngine.verifyBinding(
        proposal,
        integrity,
      );

    if (
      !integrityVerification.valid
    ) {
      throw new Error(
        `Invalid mutation integrity binding: ${integrityVerification.reason}`,
      );
    }

    /**
     * For approvals that do not require human approval,
     * create an explicit system authorization artifact.
     *
     * This does NOT mean the system approved the mutation.
     * The evaluation already produced APPROVE.
     */
    const effectiveApproval:
      MutationApproval =
        approval ??
        {
          approvalId:
            `approval:auto:${proposal.proposalId}`,
          approvedBy:
            authorizedBy,
          approvedActorType:
            authorizedActorType,
          approvedAt:
            issuedAt,
          reason:
            "Authorization issued from an evaluation that did not require explicit human approval.",
        };

    const authorization:
      MutationAuthorization = {
        authorizationId:
          `authorization:${proposal.proposalId}:${issuedAt}`,

        proposalId:
          proposal.proposalId,

        requesterId:
          proposal.actorId,

        requesterActorType:
          proposal.actorType,

        authorizedBy,

        authorizedActorType,

        approval:
          effectiveApproval,

        action:
          proposal.action,

        targetType:
          proposal.targetType,

        targetId:
          proposal.targetId,

        resourceType:
          proposal.resourceType,

        integrity,

        issuedAt,

        expiresAt,

        constraints: [
          ...constraints,
        ],

        status:
          "issued",
      };

    return authorization;
  }

  /**
   * ==========================================================
   * Validate
   * ==========================================================
   *
   * Validation is read-only.
   * It NEVER consumes the authorization.
   */

  async validate(
    authorization: MutationAuthorization,
    proposal: MutationProposal,
  ): Promise<MutationAuthorizationValidationResult> {

    /**
     * Identity binding.
     */

    if (
      authorization.proposalId !==
      proposal.proposalId
    ) {
      return {
        valid: false,
        reason:
          "Authorization is bound to a different proposal.",
      };
    }

    if (
      authorization.requesterId !==
      proposal.actorId
    ) {
      return {
        valid: false,
        reason:
          "Authorization requester identity does not match the proposal.",
      };
    }

    if (
      authorization.requesterActorType !==
      proposal.actorType
    ) {
      return {
        valid: false,
        reason:
          "Authorization requester actor type does not match the proposal.",
      };
    }

    if (
      authorization.action !==
      proposal.action
    ) {
      return {
        valid: false,
        reason:
          "Authorization action does not match the proposal.",
      };
    }

    if (
      authorization.targetType !==
      proposal.targetType
    ) {
      return {
        valid: false,
        reason:
          "Authorization target type does not match the proposal.",
      };
    }

    if (
      authorization.targetId !==
      proposal.targetId
    ) {
      return {
        valid: false,
        reason:
          "Authorization target identity does not match the proposal.",
      };
    }

    if (
      authorization.resourceType !==
      proposal.resourceType
    ) {
      return {
        valid: false,
        reason:
          "Authorization resource type does not match the proposal.",
      };
    }

    /**
     * Cryptographic integrity.
     */

    const integrityVerification =
      await this.integrityEngine.verifyBinding(
        proposal,
        authorization.integrity,
      );

    if (
      !integrityVerification.valid
    ) {
      return {
        valid: false,
        reason:
          `Mutation integrity verification failed: ${integrityVerification.reason}`,
      };
    }

    /**
     * Lifecycle protection.
     */

    if (
      authorization.status ===
      "consumed"
    ) {
      return {
        valid: false,
        reason:
          "Authorization has already been consumed and cannot be reused.",
      };
    }

    if (
      authorization.status ===
      "revoked"
    ) {
      return {
        valid: false,
        reason:
          "Authorization has been revoked.",
      };
    }

    if (
      authorization.status ===
      "expired"
    ) {
      return {
        valid: false,
        reason:
          "Authorization has expired.",
      };
    }

    /**
     * Temporal expiration.
     */

    if (
      isExpired(
        authorization.expiresAt,
      )
    ) {
      return {
        valid: false,
        reason:
          "Authorization has expired.",
      };
    }

    /**
     * Only issued/active authorizations
     * may be used.
     */

    if (
      authorization.status !==
        "issued" &&
      authorization.status !==
        "active"
    ) {
      return {
        valid: false,
        reason:
          `Authorization is not usable in status "${authorization.status}".`,
      };
    }

    /**
     * Approval provenance.
     */

    if (
      authorization.approval.approvedActorType ===
        "human" &&
      authorization.approval.approvedBy ===
        proposal.actorId
    ) {
      return {
        valid: false,
        reason:
          "Requester cannot self-approve a mutation.",
      };
    }

    return {
      valid: true,
      reason:
        "Authorization is valid and may be consumed.",
    };
  }

  /**
   * ==========================================================
   * Consume
   * ==========================================================
   *
   * Claims an authorization for one execution.
   *
   * Important:
   * This method returns a NEW authorization object.
   * It does not mutate the original object.
   *
   * This keeps the contract immutable and makes state
   * transitions explicit.
   */

  async consume(
    authorization: MutationAuthorization,
    proposal: MutationProposal,
  ): Promise<MutationAuthorizationConsumeResult> {

    const validation =
      await this.validate(
        authorization,
        proposal,
      );

    if (!validation.valid) {
      return {
        consumed: false,
        authorization,
        reason:
          validation.reason,
      };
    }

    const consumedAuthorization:
      MutationAuthorization = {
        ...authorization,
        status: "consumed",
      };

    return {
      consumed: true,
      authorization:
        consumedAuthorization,
      reason:
        "Authorization consumed successfully and cannot be reused.",
    };
  }
}