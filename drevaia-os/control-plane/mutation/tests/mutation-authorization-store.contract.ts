/**
 * DREVAIA OS
 * Mutation Authorization Store v0.8.7
 * Security Contract Test
 *
 * Purpose:
 * Verify atomic single-use authorization consumption,
 * replay resistance, lifecycle enforcement, and
 * concurrent consumption semantics.
 *
 * No external persistence is used.
 * No production system is touched.
 */

import {
  InMemoryMutationAuthorizationStore,
} from "../mutation-authorization-store.ts";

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


function createAuthorization(
  overrides: Partial<MutationAuthorization> = {},
): MutationAuthorization {
  return {
    authorizationId:
      "authorization:test:001",

    proposalId:
      "mutation:test:001",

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
        "approval:test:001",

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
          "mutation:test:001",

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
          "Test authorization.",

        requestedChange: {
          test: true,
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
    ],

    status:
      "issued",

    ...overrides,
  };
}


/**
 * ============================================================
 * 1. Create and retrieve authorization
 * ============================================================
 */
{
  const store =
    new InMemoryMutationAuthorizationStore();

  const authorization =
    createAuthorization();

  const created =
    await store.create(
      authorization,
    );

  assert(
    created.authorizationId ===
      authorization.authorizationId,
    "Created authorization must preserve its identity.",
  );

  const retrieved =
    await store.get(
      authorization.authorizationId,
    );

  assert(
    retrieved !== null,
    "Created authorization must be retrievable.",
  );

  assert(
    retrieved?.authorizationId ===
      authorization.authorizationId,
    "Retrieved authorization identity must match.",
  );
}


/**
 * ============================================================
 * 2. Duplicate authorization IDs must fail
 * ============================================================
 */
{
  const store =
    new InMemoryMutationAuthorizationStore();

  const authorization =
    createAuthorization();

  await store.create(
    authorization,
  );

  let threw = false;

  try {
    await store.create(
      authorization,
    );
  } catch {
    threw = true;
  }

  assert(
    threw,
    "Duplicate authorization IDs must be rejected.",
  );
}


/**
 * ============================================================
 * 3. Valid issued authorization can be consumed
 * ============================================================
 */
{
  const store =
    new InMemoryMutationAuthorizationStore();

  const authorization =
    createAuthorization();

  await store.create(
    authorization,
  );

  const result =
    await store.consumeIfIssued(
      authorization.authorizationId,
    );

  assert(
    result.consumed === true,
    "Issued authorization must be consumable.",
  );

  assert(
    result.authorization !== null,
    "Successful consumption must return authorization.",
  );

  assert(
    result.authorization?.status ===
      "consumed",
    "Successful consumption must transition to consumed.",
  );
}


/**
 * ============================================================
 * 4. Replay must be rejected
 * ============================================================
 */
{
  const store =
    new InMemoryMutationAuthorizationStore();

  const authorization =
    createAuthorization();

  await store.create(
    authorization,
  );

  const first =
    await store.consumeIfIssued(
      authorization.authorizationId,
    );

  const second =
    await store.consumeIfIssued(
      authorization.authorizationId,
    );

  assert(
    first.consumed === true,
    "First consumption must succeed.",
  );

  assert(
    second.consumed === false,
    "Second consumption must be rejected.",
  );

  assert(
    second.authorization?.status ===
      "consumed",
    "Replay attempt must observe consumed state.",
  );
}


/**
 * ============================================================
 * 5. Unknown authorization cannot be consumed
 * ============================================================
 */
{
  const store =
    new InMemoryMutationAuthorizationStore();

  const result =
    await store.consumeIfIssued(
      "authorization:does-not-exist",
    );

  assert(
    result.consumed === false,
    "Unknown authorization must not be consumed.",
  );

  assert(
    result.authorization === null,
    "Unknown authorization must return null state.",
  );
}


/**
 * ============================================================
 * 6. Revoked authorization cannot be consumed
 * ============================================================
 */
{
  const store =
    new InMemoryMutationAuthorizationStore();

  const authorization =
    createAuthorization({
      status:
        "revoked",
    });

  await store.create(
    authorization,
  );

  const result =
    await store.consumeIfIssued(
      authorization.authorizationId,
    );

  assert(
    result.consumed === false,
    "Revoked authorization must not be consumed.",
  );

  assert(
    result.authorization?.status ===
      "revoked",
    "Revoked state must remain unchanged.",
  );
}


/**
 * ============================================================
 * 7. Already consumed authorization cannot be consumed
 * ============================================================
 */
{
  const store =
    new InMemoryMutationAuthorizationStore();

  const authorization =
    createAuthorization({
      status:
        "consumed",
    });

  await store.create(
    authorization,
  );

  const result =
    await store.consumeIfIssued(
      authorization.authorizationId,
    );

  assert(
    result.consumed === false,
    "Consumed authorization must not be consumed again.",
  );

  assert(
    result.authorization?.status ===
      "consumed",
    "Consumed state must remain unchanged.",
  );
}


/**
 * ============================================================
 * 8. Expired authorization cannot be consumed
 * ============================================================
 */
{
  const store =
    new InMemoryMutationAuthorizationStore();

  const authorization =
    createAuthorization({
      issuedAt:
        "2020-01-01T00:00:00.000Z",

      expiresAt:
        "2020-01-02T00:00:00.000Z",
    });

  await store.create(
    authorization,
  );

  const result =
    await store.consumeIfIssued(
      authorization.authorizationId,
    );

  assert(
    result.consumed === false,
    "Expired authorization must not be consumed.",
  );

  assert(
    result.authorization?.status ===
      "issued",
    "Expired authorization must not be silently converted to consumed.",
  );
}


/**
 * ============================================================
 * 9. Successful consumption preserves identity
 * ============================================================
 */
{
  const store =
    new InMemoryMutationAuthorizationStore();

  const authorization =
    createAuthorization();

  await store.create(
    authorization,
  );

  const result =
    await store.consumeIfIssued(
      authorization.authorizationId,
    );

  assert(
    result.authorization?.authorizationId ===
      authorization.authorizationId,
    "Consumption must preserve authorization identity.",
  );

  assert(
    result.authorization?.proposalId ===
      authorization.proposalId,
    "Consumption must preserve proposal binding.",
  );

  assert(
    result.authorization?.integrity.fingerprint ===
      authorization.integrity.fingerprint,
    "Consumption must preserve integrity fingerprint.",
  );
}


/**
 * ============================================================
 * 10. Concurrent consumption: exactly one winner
 * ============================================================
 *
 * Ten independent consumers attempt to consume the
 * same authorization.
 *
 * Required invariant:
 *
 *     exactly ONE -> consumed === true
 *     nine       -> consumed === false
 */
{
  const store =
    new InMemoryMutationAuthorizationStore();

  const authorization =
    createAuthorization({
      authorizationId:
        "authorization:test:concurrent",
    });

  await store.create(
    authorization,
  );

  const results =
    await Promise.all(
      Array.from(
        { length: 10 },
        () =>
          store.consumeIfIssued(
            authorization.authorizationId,
          ),
      ),
    );

  const successful =
    results.filter(
      (result) =>
        result.consumed === true,
    );

  const rejected =
    results.filter(
      (result) =>
        result.consumed === false,
    );

  assert(
    successful.length === 1,
    `Concurrent consumption must have exactly one winner. Got: ${successful.length}.`,
  );

  assert(
    rejected.length === 9,
    `Concurrent consumption must reject all other consumers. Got: ${rejected.length}.`,
  );

  const finalState =
    await store.get(
      authorization.authorizationId,
    );

  assert(
    finalState?.status ===
      "consumed",
    "Final authorization state must be consumed.",
  );
}


/**
 * ============================================================
 * 11. Concurrent consumption with larger contention
 * ============================================================
 *
 * Stress the reference implementation with 100 consumers.
 */
{
  const store =
    new InMemoryMutationAuthorizationStore();

  const authorization =
    createAuthorization({
      authorizationId:
        "authorization:test:stress",
    });

  await store.create(
    authorization,
  );

  const results =
    await Promise.all(
      Array.from(
        { length: 100 },
        () =>
          store.consumeIfIssued(
            authorization.authorizationId,
          ),
      ),
    );

  const successful =
    results.filter(
      (result) =>
        result.consumed === true,
    );

  assert(
    successful.length === 1,
    `Stress consumption must have exactly one winner. Got: ${successful.length}.`,
  );
}


/**
 * ============================================================
 * 12. Delete removes authorization
 * ============================================================
 */
{
  const store =
    new InMemoryMutationAuthorizationStore();

  const authorization =
    createAuthorization();

  await store.create(
    authorization,
  );

  const deleted =
    await store.delete(
      authorization.authorizationId,
    );

  assert(
    deleted === true,
    "Existing authorization must be deletable.",
  );

  const retrieved =
    await store.get(
      authorization.authorizationId,
    );

  assert(
    retrieved === null,
    "Deleted authorization must no longer be retrievable.",
  );
}


/**
 * ============================================================
 * Final result
 * ============================================================
 */

console.log(
  "DREVAIA OS Mutation Authorization Store v0.8.7 security contract test: PASS",
);