/**
 * DREVAIA OS
 * Authentication Adapter Contract v0.8.23
 *
 * Contract Test / Reference Implementation
 *
 * Purpose:
 * Validate the provider-agnostic Authentication Adapter contract.
 *
 * This test intentionally does NOT:
 * - authenticate credentials
 * - depend on Supabase
 * - depend on PostgreSQL
 * - depend on HTTP
 * - depend on JWT
 * - depend on React
 * - depend on n8n
 * - grant permissions
 * - grant authority
 * - make governance decisions
 * - evaluate mutation risk
 * - create mutation authorizations
 * - execute mutations
 *
 * Authentication establishes identity.
 * The adapter translates authenticated external identity
 * into the canonical DREVAIA OS AuthenticatedPrincipal.
 */

import type {
  AuthenticationAdapterContract,
  AuthenticationAdapterResult,
  ExternalAuthenticatedIdentity,
} from "../adapters/authentication-adapter-contract.ts";

import type { AuthenticatedPrincipal } from "../authenticated-principal-contract.ts";

/* -------------------------------------------------------------------------- */
/* Test utilities                                                             */
/* -------------------------------------------------------------------------- */

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

/* -------------------------------------------------------------------------- */
/* Reference implementation                                                   */
/* -------------------------------------------------------------------------- */

class ReferenceAuthenticationAdapter
  implements AuthenticationAdapterContract
{
  async adapt(
    identity: ExternalAuthenticatedIdentity,
  ): Promise<AuthenticationAdapterResult> {
    if (!identity) {
      return {
        authenticated: false,
        principal: null,
        reason: "External authenticated identity is required.",
      };
    }

    if (typeof identity.externalSubjectId !== "string") {
      return {
        authenticated: false,
        principal: null,
        reason: "External subject ID must be a string.",
      };
    }

    if (identity.externalSubjectId.trim().length === 0) {
      return {
        authenticated: false,
        principal: null,
        reason: "External subject ID must not be blank.",
      };
    }

    const principal: AuthenticatedPrincipal = {
      principalId: identity.externalSubjectId,
      actorType: identity.actorType,
    };

    return {
      authenticated: true,
      principal,
      reason: "External authenticated identity adapted successfully.",
    };
  }
}

/* -------------------------------------------------------------------------- */
/* Test fixtures                                                              */
/* -------------------------------------------------------------------------- */

const adapter = new ReferenceAuthenticationAdapter();

const humanIdentity: ExternalAuthenticatedIdentity = {
  externalSubjectId: "external-user-001",
  actorType: "human",
};

const agentIdentity: ExternalAuthenticatedIdentity = {
  externalSubjectId: "external-agent-001",
  actorType: "agent",
};

const systemIdentity: ExternalAuthenticatedIdentity = {
  externalSubjectId: "external-system-001",
  actorType: "system",
};

/* -------------------------------------------------------------------------- */
/* Contract tests                                                             */
/* -------------------------------------------------------------------------- */

async function runTests(): Promise<void> {
  /* ------------------------------------------------------------------------ */
  /* 1. Valid human identity                                                  */
  /* ------------------------------------------------------------------------ */

  const humanResult = await adapter.adapt(humanIdentity);

  assert(
    humanResult.authenticated === true,
    "A valid human identity must be adapted successfully.",
  );

  assert(
    humanResult.principal !== null,
    "A successful adaptation must produce a principal.",
  );

  assert(
    humanResult.principal?.principalId === "external-user-001",
    "The external subject identity must be preserved.",
  );

  assert(
    humanResult.principal?.actorType === "human",
    "The human actor type must be preserved.",
  );

  /* ------------------------------------------------------------------------ */
  /* 2. Valid agent identity                                                  */
  /* ------------------------------------------------------------------------ */

  const agentResult = await adapter.adapt(agentIdentity);

  assert(
    agentResult.authenticated === true,
    "A valid agent identity must be adapted successfully.",
  );

  assert(
    agentResult.principal?.principalId === "external-agent-001",
    "The agent identity must be preserved.",
  );

  assert(
    agentResult.principal?.actorType === "agent",
    "The agent actor type must be preserved.",
  );

  /* ------------------------------------------------------------------------ */
  /* 3. Valid system identity                                                 */
  /* ------------------------------------------------------------------------ */

  const systemResult = await adapter.adapt(systemIdentity);

  assert(
    systemResult.authenticated === true,
    "A valid system identity must be adapted successfully.",
  );

  assert(
    systemResult.principal?.principalId === "external-system-001",
    "The system identity must be preserved.",
  );

  assert(
    systemResult.principal?.actorType === "system",
    "The system actor type must be preserved.",
  );

  /* ------------------------------------------------------------------------ */
  /* 4. Missing identity                                                      */
  /* ------------------------------------------------------------------------ */

  const missingResult = await adapter.adapt(
    undefined as unknown as ExternalAuthenticatedIdentity,
  );

  assert(
    missingResult.authenticated === false,
    "A missing external identity must fail closed.",
  );

  assert(
    missingResult.principal === null,
    "A failed adaptation must not produce a principal.",
  );

  /* ------------------------------------------------------------------------ */
  /* 5. Empty external subject ID                                             */
  /* ------------------------------------------------------------------------ */

  const emptySubjectResult = await adapter.adapt({
    externalSubjectId: "",
    actorType: "human",
  });

  assert(
    emptySubjectResult.authenticated === false,
    "An empty external subject ID must be rejected.",
  );

  assert(
    emptySubjectResult.principal === null,
    "An empty subject ID must not produce a principal.",
  );

  /* ------------------------------------------------------------------------ */
  /* 6. Whitespace-only external subject ID                                   */
  /* ------------------------------------------------------------------------ */

  const whitespaceSubjectResult = await adapter.adapt({
    externalSubjectId: "   ",
    actorType: "human",
  });

  assert(
    whitespaceSubjectResult.authenticated === false,
    "A whitespace-only external subject ID must be rejected.",
  );

  assert(
    whitespaceSubjectResult.principal === null,
    "A whitespace-only subject ID must not produce a principal.",
  );

  /* ------------------------------------------------------------------------ */
  /* 7. Identity mapping must be deterministic                               */
  /* ------------------------------------------------------------------------ */

  const deterministicIdentity: ExternalAuthenticatedIdentity = {
    externalSubjectId: "external-deterministic-001",
    actorType: "human",
  };

  const firstResult = await adapter.adapt(deterministicIdentity);
  const secondResult = await adapter.adapt(deterministicIdentity);

  assert(
    firstResult.principal?.principalId ===
      secondResult.principal?.principalId,
    "The same external identity must map to the same principal identity.",
  );

  assert(
    firstResult.principal?.actorType ===
      secondResult.principal?.actorType,
    "The same external identity must preserve the same actor type.",
  );

  /* ------------------------------------------------------------------------ */
  /* 8. No identity invention                                               */
  /* ------------------------------------------------------------------------ */

  const sourceIdentity: ExternalAuthenticatedIdentity = {
    externalSubjectId: "external-source-001",
    actorType: "human",
  };

  const sourceResult = await adapter.adapt(sourceIdentity);

  assert(
    sourceResult.principal?.principalId ===
      sourceIdentity.externalSubjectId,
    "The adapter must not invent or replace the external identity.",
  );

  /* ------------------------------------------------------------------------ */
  /* 9. No actor-type substitution                                           */
  /* ------------------------------------------------------------------------ */

  assert(
    sourceResult.principal?.actorType === sourceIdentity.actorType,
    "The adapter must preserve the supplied trusted actor type.",
  );

  /* ------------------------------------------------------------------------ */
  /* 10. Principal contains only canonical identity fields                   */
  /* ------------------------------------------------------------------------ */

  const principal = sourceResult.principal;

  assert(
    principal !== null,
    "A valid source identity must produce a principal.",
  );

  const principalKeys = Object.keys(principal ?? {}).sort();

  assert(
    JSON.stringify(principalKeys) ===
      JSON.stringify(["actorType", "principalId"]),
    "The adapted principal must contain only canonical identity fields.",
  );

  /* ------------------------------------------------------------------------ */
  /* 11. No permissions                                                      */
  /* ------------------------------------------------------------------------ */

  assert(
    !("permissions" in (
      principal as unknown as Record<string, unknown>
    )),
    "The adapted principal must not contain permissions.",
  );

  /* ------------------------------------------------------------------------ */
  /* 12. No authority                                                        */
  /* ------------------------------------------------------------------------ */

  assert(
    !("authority" in (
      principal as unknown as Record<string, unknown>
    )),
    "The adapted principal must not contain authority.",
  );

  /* ------------------------------------------------------------------------ */
  /* 13. No governance decision                                              */
  /* ------------------------------------------------------------------------ */

  assert(
    !("decision" in (
      principal as unknown as Record<string, unknown>
    )),
    "The adapted principal must not contain governance decisions.",
  );

  /* ------------------------------------------------------------------------ */
  /* 14. No risk evaluation                                                  */
  /* ------------------------------------------------------------------------ */

  assert(
    !("riskLevel" in (
      principal as unknown as Record<string, unknown>
    )),
    "The adapted principal must not contain risk evaluation.",
  );

  /* ------------------------------------------------------------------------ */
  /* 15. No mutation proposal                                                */
  /* ------------------------------------------------------------------------ */

  assert(
    !("proposalId" in (
      principal as unknown as Record<string, unknown>
    )),
    "The adapted principal must not contain mutation proposal data.",
  );

  /* ------------------------------------------------------------------------ */
  /* 16. No mutation authorization                                           */
  /* ------------------------------------------------------------------------ */

  assert(
    !("authorizationId" in (
      principal as unknown as Record<string, unknown>
    )),
    "The adapted principal must not contain mutation authorization data.",
  );

  /* ------------------------------------------------------------------------ */
  /* 17. Failed adaptation must fail closed                                  */
  /* ------------------------------------------------------------------------ */

  const malformedIdentity = {
    externalSubjectId: "",
    actorType: "human",
  } as ExternalAuthenticatedIdentity;

  const malformedResult = await adapter.adapt(malformedIdentity);

  assert(
    malformedResult.authenticated === false,
    "Malformed external identity must fail closed.",
  );

  assert(
    malformedResult.principal === null,
    "Malformed external identity must never produce a principal.",
  );

  /* ------------------------------------------------------------------------ */
  /* 18. Failure reason must be present                                       */
  /* ------------------------------------------------------------------------ */

  assert(
    humanResult.reason.trim().length > 0,
    "Successful adaptation must provide a reason.",
  );

  assert(
    missingResult.reason.trim().length > 0,
    "Failed adaptation must provide a reason.",
  );

  /* ------------------------------------------------------------------------ */
  /* 19. External identity object must not be mutated                         */
  /* ------------------------------------------------------------------------ */

  const immutableIdentity: ExternalAuthenticatedIdentity = {
    externalSubjectId: "external-immutable-001",
    actorType: "human",
  };

  const before = JSON.stringify(immutableIdentity);

  await adapter.adapt(immutableIdentity);

  const after = JSON.stringify(immutableIdentity);

  assert(
    before === after,
    "Authentication adaptation must not mutate the external identity.",
  );

  /* ------------------------------------------------------------------------ */
  /* Success                                                                  */
  /* ------------------------------------------------------------------------ */

  console.log("Authentication Adapter v0.8.23 contract: PASS");
}

/* -------------------------------------------------------------------------- */
/* Execute                                                                    */
/* -------------------------------------------------------------------------- */

runTests().catch((error: unknown) => {
  console.error("Authentication Adapter v0.8.23 contract: FAIL");

  if (error instanceof Error) {
    console.error(error.message);
  } else {
    console.error(error);
  }

  process.exitCode = 1;
});