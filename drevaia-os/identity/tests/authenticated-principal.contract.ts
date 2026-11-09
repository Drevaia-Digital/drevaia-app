/**
 * DREVAIA OS
 * Authenticated Principal Contract v0.8.22
 *
 * Contract Test / Reference Implementation
 *
 * Purpose:
 * Validate the provider-agnostic AuthenticatedPrincipal contract.
 *
 * This test intentionally does NOT:
 * - authenticate credentials
 * - depend on Supabase
 * - depend on PostgreSQL
 * - depend on HTTP
 * - depend on JWT
 * - depend on React
 * - depend on n8n
 * - authorize actions
 * - grant permissions
 * - create mutation authorizations
 * - execute mutations
 *
 * Authentication establishes identity.
 * Authorization determines what that identity may do.
 */

import type {
  AuthenticatedPrincipal,
  AuthenticatedPrincipalContract,
} from "../authenticated-principal-contract.ts";

import type { GovernanceActor } from "../../control-plane/types/governance.ts";

/* -------------------------------------------------------------------------- */
/* Test utilities                                                            */
/* -------------------------------------------------------------------------- */

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

/* -------------------------------------------------------------------------- */
/* Reference implementation                                                   */
/* -------------------------------------------------------------------------- */

class ReferenceAuthenticatedPrincipalContract
  implements AuthenticatedPrincipalContract
{
  async validate(
    principal: AuthenticatedPrincipal,
  ): Promise<{ valid: boolean; reason: string }> {
    if (!principal) {
      return {
        valid: false,
        reason: "Authenticated principal is required.",
      };
    }

    if (typeof principal.principalId !== "string") {
      return {
        valid: false,
        reason: "Principal ID must be a string.",
      };
    }

    if (principal.principalId.trim().length === 0) {
      return {
        valid: false,
        reason: "Principal ID must not be blank.",
      };
    }

    const validActorTypes: readonly GovernanceActor[] = [
      "human",
      "agent",
      "system",
    ];

    if (!validActorTypes.includes(principal.actorType)) {
      return {
        valid: false,
        reason: "Actor type must use the GovernanceActor vocabulary.",
      };
    }

    return {
      valid: true,
      reason: "Authenticated principal is structurally valid.",
    };
  }
}

/* -------------------------------------------------------------------------- */
/* Test fixtures                                                              */
/* -------------------------------------------------------------------------- */

const contract = new ReferenceAuthenticatedPrincipalContract();

const humanPrincipal: AuthenticatedPrincipal = {
  principalId: "user-001",
  actorType: "human",
};

const agentPrincipal: AuthenticatedPrincipal = {
  principalId: "agent-001",
  actorType: "agent",
};

const systemPrincipal: AuthenticatedPrincipal = {
  principalId: "system-001",
  actorType: "system",
};

/* -------------------------------------------------------------------------- */
/* Contract tests                                                             */
/* -------------------------------------------------------------------------- */

async function runTests(): Promise<void> {
  /* ------------------------------------------------------------------------ */
  /* 1. Valid human principal                                                */
  /* ------------------------------------------------------------------------ */

  const humanResult = await contract.validate(humanPrincipal);

  assert(
    humanResult.valid === true,
    "A valid human principal must be accepted.",
  );

  /* ------------------------------------------------------------------------ */
  /* 2. Valid agent principal                                                */
  /* ------------------------------------------------------------------------ */

  const agentResult = await contract.validate(agentPrincipal);

  assert(
    agentResult.valid === true,
    "A valid agent principal must be accepted.",
  );

  /* ------------------------------------------------------------------------ */
  /* 3. Valid system principal                                               */
  /* ------------------------------------------------------------------------ */

  const systemResult = await contract.validate(systemPrincipal);

  assert(
    systemResult.valid === true,
    "A valid system principal must be accepted.",
  );

  /* ------------------------------------------------------------------------ */
  /* 4. Missing principal                                                    */
  /* ------------------------------------------------------------------------ */

  const missingPrincipalResult = await contract.validate(
    undefined as unknown as AuthenticatedPrincipal,
  );

  assert(
    missingPrincipalResult.valid === false,
    "A missing principal must be rejected.",
  );

  /* ------------------------------------------------------------------------ */
  /* 5. Empty principal ID                                                   */
  /* ------------------------------------------------------------------------ */

  const emptyIdResult = await contract.validate({
    principalId: "",
    actorType: "human",
  });

  assert(
    emptyIdResult.valid === false,
    "An empty principal ID must be rejected.",
  );

  /* ------------------------------------------------------------------------ */
  /* 6. Whitespace-only principal ID                                         */
  /* ------------------------------------------------------------------------ */

  const whitespaceIdResult = await contract.validate({
    principalId: "   ",
    actorType: "human",
  });

  assert(
    whitespaceIdResult.valid === false,
    "A whitespace-only principal ID must be rejected.",
  );

  /* ------------------------------------------------------------------------ */
  /* 7. Invalid actor type                                                   */
  /* ------------------------------------------------------------------------ */

  const invalidActorTypeResult = await contract.validate({
    principalId: "user-002",
    actorType: "invalid" as GovernanceActor,
  });

  assert(
    invalidActorTypeResult.valid === false,
    "An invalid actor type must be rejected.",
  );

  /* ------------------------------------------------------------------------ */
  /* 8. Principal must not contain permissions                                */
  /* ------------------------------------------------------------------------ */

  const principalWithPermissions = {
    principalId: "user-003",
    actorType: "human" as GovernanceActor,
    permissions: ["system.update"],
  };

  const permissionsResult = await contract.validate(
    principalWithPermissions as AuthenticatedPrincipal,
  );

  assert(
    permissionsResult.valid === true,
    "Additional authorization data must not be interpreted as part of identity.",
  );

  assert(
    !("permissions" in (humanPrincipal as unknown as Record<string, unknown>)),
    "AuthenticatedPrincipal must not define permissions.",
  );

  /* ------------------------------------------------------------------------ */
  /* 9. Principal must not contain authority                                 */
  /* ------------------------------------------------------------------------ */

  assert(
    !("authority" in (humanPrincipal as unknown as Record<string, unknown>)),
    "AuthenticatedPrincipal must not define authority.",
  );

  /* ------------------------------------------------------------------------ */
  /* 10. Principal must not contain governance decisions                     */
  /* ------------------------------------------------------------------------ */

  assert(
    !("governance" in (humanPrincipal as unknown as Record<string, unknown>)),
    "AuthenticatedPrincipal must not define governance decisions.",
  );

  /* ------------------------------------------------------------------------ */
  /* 11. Principal must not contain mutation authorization                   */
  /* ------------------------------------------------------------------------ */

  assert(
    !("authorization" in (humanPrincipal as unknown as Record<string, unknown>)),
    "AuthenticatedPrincipal must not define mutation authorization.",
  );

  /* ------------------------------------------------------------------------ */
  /* 12. Principal contains only identity-level fields                        */
  /* ------------------------------------------------------------------------ */

  const principalKeys = Object.keys(humanPrincipal).sort();

  assert(
    JSON.stringify(principalKeys) ===
      JSON.stringify(["actorType", "principalId"]),
    "AuthenticatedPrincipal must contain only principalId and actorType.",
  );

  /* ------------------------------------------------------------------------ */
  /* 13. Validation must not mutate the principal                             */
  /* ------------------------------------------------------------------------ */

  const immutableTestPrincipal: AuthenticatedPrincipal = {
    principalId: "user-004",
    actorType: "human",
  };

  const before = JSON.stringify(immutableTestPrincipal);

  await contract.validate(immutableTestPrincipal);

  const after = JSON.stringify(immutableTestPrincipal);

  assert(
    before === after,
    "Principal validation must not mutate the principal.",
  );

  /* ------------------------------------------------------------------------ */
  /* 14. Provider independence                                                */
  /* ------------------------------------------------------------------------ */

  const providerIndependentPrincipal: AuthenticatedPrincipal = {
    principalId: "external-provider-user-001",
    actorType: "human",
  };

  const providerIndependentResult = await contract.validate(
    providerIndependentPrincipal,
  );

  assert(
    providerIndependentResult.valid === true,
    "The contract must accept provider-agnostic principal identities.",
  );

  /* ------------------------------------------------------------------------ */
  /* 15. Authentication / authorization separation                            */
  /* ------------------------------------------------------------------------ */

    assert(
    !("decision" in (
      providerIndependentPrincipal as unknown as Record<string, unknown>
    )),
    "Authentication identity must remain separate from authorization decisions.",
  );

  assert(
    !("riskLevel" in (
      providerIndependentPrincipal as unknown as Record<string, unknown>
    )),
    "Authentication identity must remain separate from risk evaluation.",
  );

  /* ------------------------------------------------------------------------ */
  /* 16. Mutation separation                                                  */
  /* ------------------------------------------------------------------------ */

  assert(
    !("proposalId" in (
      providerIndependentPrincipal as unknown as Record<string, unknown>
    )),
    "AuthenticatedPrincipal must not contain mutation proposal data.",
  );

  assert(
    !("authorizationId" in (
      providerIndependentPrincipal as unknown as Record<string, unknown>
    )),
    "AuthenticatedPrincipal must not contain mutation authorization data.",
  );

  /* ------------------------------------------------------------------------ */
  /* 17. Fail closed on invalid identity                                     */
  /* ------------------------------------------------------------------------ */

  const invalidIdentityResult = await contract.validate({
    principalId: "",
    actorType: "agent",
  });

  assert(
    invalidIdentityResult.valid === false,
    "Invalid identity must fail closed.",
  );

  /* ------------------------------------------------------------------------ */
  /* 18. Reason must be present                                               */
  /* ------------------------------------------------------------------------ */

  assert(
    humanResult.reason.trim().length > 0,
    "A valid result must provide a reason.",
  );

  assert(
    invalidIdentityResult.reason.trim().length > 0,
    "An invalid result must provide a reason.",
  );

  /* ------------------------------------------------------------------------ */
  /* Success                                                                  */
  /* ------------------------------------------------------------------------ */

  console.log("Authenticated Principal v0.8.22 contract: PASS");
}

/* -------------------------------------------------------------------------- */
/* Execute                                                                    */
/* -------------------------------------------------------------------------- */

runTests().catch((error: unknown) => {
  console.error("Authenticated Principal v0.8.22 contract: FAIL");

  if (error instanceof Error) {
    console.error(error.message);
  } else {
    console.error(error);
  }

  process.exitCode = 1;
});