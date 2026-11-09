/**
 * DREVAIA OS
 * Mutation Authorization Persistence Mapper v0.8.8
 * Security Contract Test
 *
 * Purpose:
 * Verify that domain authorization data survives the
 * Domain -> Persistence -> Domain round trip without
 * losing or silently modifying security-sensitive fields.
 *
 * No external persistence is used.
 * No authorization decision is performed.
 */

import {
  DefaultMutationAuthorizationPersistenceMapper,
} from "../mutation-authorization-persistence-mapper.ts";

import type {
  MutationAuthorization,
} from "../mutation-authorization-contract.ts";


function assert(
  condition: boolean,
  message: string,
): void {
  if (!condition) {
    throw new Error(
      `ASSERTION FAILED: ${message}`,
    );
  }
}


function createAuthorization(): MutationAuthorization {
  return {
    authorizationId:
      "authorization:test:mapper",

    proposalId:
      "mutation:test:mapper",

    requesterId:
      "agent:architect",

    requesterActorType:
      "agent",

    authorizedBy:
      "human:noa",

    authorizedActorType:
      "human",

    approval: {
      approvalId:
        "approval:test:mapper",

      approvedBy:
        "human:noa",

      approvedActorType:
        "human",

      approvedAt:
        "2026-09-15T17:02:00.000Z",

      reason:
        "Explicit human approval.",
    },

    action:
      "agent.update",

    targetType:
      "agent",

    targetId:
      "agent:creative-director",

    resourceType:
      "agent",

    integrity: {
      algorithm:
        "SHA-256",

      fingerprint:
        "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",

      payload: {
        proposalId:
          "mutation:test:mapper",

        actorId:
          "agent:architect",

        actorType:
          "agent",

        action:
          "agent.update",

        targetType:
          "agent",

        targetId:
          "agent:creative-director",

        resourceType:
          "agent",

        reason:
          "Mapper security test.",

        requestedChange: {
          enabled:
            true,

          version:
            "1.0.0",
        },

        riskLevel:
          "low",

        reversible:
          true,

        blastRadius:
          "none",
      },
    },

    issuedAt:
      "2026-09-15T17:03:00.000Z",

    expiresAt:
      "2099-09-15T18:03:00.000Z",

    constraints: [
      "target-only",
      "single-execution",
      "no-escalation",
    ],

    status:
      "issued",
  };
}


/**
 * ============================================================
 * 1. Domain -> Persistence preserves identity
 * ============================================================
 */
{
  const mapper =
    new DefaultMutationAuthorizationPersistenceMapper();

  const authorization =
    createAuthorization();

  const record =
    mapper.toPersistence(
      authorization,
    );

  assert(
    record.authorizationId ===
      authorization.authorizationId,
    "Persistence record must preserve authorization identity.",
  );

  assert(
    record.proposalId ===
      authorization.proposalId,
    "Persistence record must preserve proposal identity.",
  );

  assert(
    record.requesterId ===
      authorization.requesterId,
    "Persistence record must preserve requester identity.",
  );

  assert(
    record.authorizedBy ===
      authorization.authorizedBy,
    "Persistence record must preserve approver identity.",
  );
}


/**
 * ============================================================
 * 2. Approval provenance must survive mapping
 * ============================================================
 */
{
  const mapper =
    new DefaultMutationAuthorizationPersistenceMapper();

  const authorization =
    createAuthorization();

  const record =
    mapper.toPersistence(
      authorization,
    );

  assert(
    record.approval.approvalId ===
      authorization.approval.approvalId,
    "Approval ID must be preserved.",
  );

  assert(
    record.approval.approvedBy ===
      authorization.approval.approvedBy,
    "Approval actor identity must be preserved.",
  );

  assert(
    record.approval.approvedActorType ===
      authorization.approval.approvedActorType,
    "Approval actor type must be preserved.",
  );

  assert(
    record.approval.approvedAt ===
      authorization.approval.approvedAt,
    "Approval timestamp must be preserved.",
  );
}


/**
 * ============================================================
 * 3. Cryptographic integrity must survive mapping
 * ============================================================
 */
{
  const mapper =
    new DefaultMutationAuthorizationPersistenceMapper();

  const authorization =
    createAuthorization();

  const record =
    mapper.toPersistence(
      authorization,
    );

  assert(
    record.integrity.algorithm ===
      "SHA-256",
    "Integrity algorithm must remain SHA-256.",
  );

  assert(
    record.integrity.fingerprint ===
      authorization.integrity.fingerprint,
    "Integrity fingerprint must be preserved exactly.",
  );

  assert(
    record.integrity.payload.targetId ===
      authorization.integrity.payload.targetId,
    "Integrity payload target identity must be preserved.",
  );
}


/**
 * ============================================================
 * 4. Lifecycle status must survive mapping
 * ============================================================
 */
{
  const mapper =
    new DefaultMutationAuthorizationPersistenceMapper();

  const authorization =
    createAuthorization();

  const statuses: MutationAuthorization["status"][] = [
    "issued",
    "active",
    "consumed",
    "expired",
    "revoked",
  ];

  for (const status of statuses) {
    const source: MutationAuthorization = {
      ...authorization,
      status,
    };

    const record =
      mapper.toPersistence(
        source,
      );

    assert(
      record.status ===
        status,
      `Lifecycle status ${status} must be preserved.`,
    );
  }
}


/**
 * ============================================================
 * 5. Constraints must survive mapping
 * ============================================================
 */
{
  const mapper =
    new DefaultMutationAuthorizationPersistenceMapper();

  const authorization =
    createAuthorization();

  const record =
    mapper.toPersistence(
      authorization,
    );

  assert(
    record.constraints.length ===
      authorization.constraints.length,
    "Constraint count must be preserved.",
  );

  for (
    let index = 0;
    index < authorization.constraints.length;
    index += 1
  ) {
    assert(
      record.constraints[index] ===
        authorization.constraints[index],
      `Constraint at index ${index} must be preserved.`,
    );
  }
}


/**
 * ============================================================
 * 6. Persistence -> Domain preserves identity
 * ============================================================
 */
{
  const mapper =
    new DefaultMutationAuthorizationPersistenceMapper();

  const authorization =
    createAuthorization();

  const record =
    mapper.toPersistence(
      authorization,
    );

  const restored =
    mapper.toDomain(
      record,
    );

  assert(
    restored.authorizationId ===
      authorization.authorizationId,
    "Restored authorization identity must match.",
  );

  assert(
    restored.proposalId ===
      authorization.proposalId,
    "Restored proposal identity must match.",
  );

  assert(
    restored.requesterId ===
      authorization.requesterId,
    "Restored requester identity must match.",
  );
}


/**
 * ============================================================
 * 7. Complete round-trip equality
 * ============================================================
 */
{
  const mapper =
    new DefaultMutationAuthorizationPersistenceMapper();

  const authorization =
    createAuthorization();

  const record =
    mapper.toPersistence(
      authorization,
    );

  const restored =
    mapper.toDomain(
      record,
    );

  assert(
    JSON.stringify(restored) ===
      JSON.stringify(authorization),
    "Domain -> Persistence -> Domain must preserve complete authorization data.",
  );
}


/**
 * ============================================================
 * 8. Integrity payload complete round-trip
 * ============================================================
 */
{
  const mapper =
    new DefaultMutationAuthorizationPersistenceMapper();

  const authorization =
    createAuthorization();

  const record =
    mapper.toPersistence(
      authorization,
    );

  const restored =
    mapper.toDomain(
      record,
    );

  assert(
    JSON.stringify(
      restored.integrity.payload,
    ) ===
      JSON.stringify(
        authorization.integrity.payload,
      ),
    "Complete cryptographic integrity payload must survive round-trip.",
  );
}


/**
 * ============================================================
 * 9. Mapper must not mutate source constraints
 * ============================================================
 */
{
  const mapper =
    new DefaultMutationAuthorizationPersistenceMapper();

  const authorization =
    createAuthorization();

  const originalConstraints =
    [...authorization.constraints];

  const record =
    mapper.toPersistence(
      authorization,
    );

  const persistenceConstraints =
    [...record.constraints];

  persistenceConstraints.push(
    "mutation-attempt",
  );

  assert(
    JSON.stringify(
      authorization.constraints,
    ) ===
      JSON.stringify(
        originalConstraints,
      ),
    "Persistence mapping must not mutate the domain constraint array.",
  );

  assert(
    JSON.stringify(
      record.constraints,
    ) ===
      JSON.stringify(
        originalConstraints,
      ),
    "Mutating a derived constraint collection must not mutate the persistence record.",
  );
}


/**
 * ============================================================
 * 10. Mapper must preserve optional expiration semantics
 * ============================================================
 */
{
  const mapper =
    new DefaultMutationAuthorizationPersistenceMapper();

  const authorization =
    createAuthorization();

  const withoutExpiration =
    Object.fromEntries(
      Object.entries(authorization)
        .filter(
          ([key]) =>
            key !== "expiresAt",
        ),
    ) as MutationAuthorization;

  const record =
    mapper.toPersistence(
      withoutExpiration,
    );

  assert(
    record.expiresAt ===
      undefined,
    "Undefined expiration must remain undefined.",
  );

  const restored =
    mapper.toDomain(
      record,
    );

  assert(
    restored.expiresAt ===
      undefined,
    "Restored undefined expiration must remain undefined.",
  );
}

/**
 * ============================================================
 * Final result
 * ============================================================
 */

console.log(
  "DREVAIA OS Mutation Authorization Persistence Mapper v0.8.8 security contract test: PASS",
);