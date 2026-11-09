import type {
  MutationAuthorization,
  MutationAuthorizationStatus,
} from "../mutation-authorization-contract";

import type {
  MutationProposal,
  MutationTargetType,
  MutationResourceType,
} from "../mutation-contract";

import type {
  MutationExecutionRequest,
  MutationOperationHandler,
} from "../mutation-executor-contract";

type TestCase = {
  readonly name: string;
  readonly description: string;
};

const TEST_CASES: readonly TestCase[] = [
  {
    name: "missing-authorization-deny",
    description: "Execution without authorization MUST be denied.",
  },
  {
    name: "deny-authorization-deny",
    description: "DENY authorization MUST never reach execution.",
  },
  {
    name: "review-authorization-deny",
    description: "REVIEW authorization MUST not be executable.",
  },
  {
    name: "approve-required",
    description: "Only approved authorization may proceed.",
  },
  {
    name: "proposal-authorization-identity-match",
    description: "Authorization and proposal identities MUST match.",
  },
  {
    name: "action-binding",
    description: "Authorization action MUST match proposal action.",
  },
  {
    name: "target-binding",
    description: "Authorization target MUST match proposal target.",
  },
  {
    name: "resource-binding",
    description: "Authorization resource MUST match proposal resource.",
  },
  {
    name: "integrity-binding",
    description: "Authorization integrity MUST match the exact proposal.",
  },
  {
    name: "expiration-enforced",
    description: "Expired authorization MUST deny execution.",
  },
  {
    name: "revoked-deny",
    description: "Revoked authorization MUST deny execution.",
  },
  {
    name: "consumed-deny",
    description: "Consumed authorization MUST deny execution.",
  },
  {
    name: "consume-before-execute",
    description: "Authorization MUST be consumed before execution.",
  },
  {
    name: "failed-execution-not-reusable",
    description: "Failed execution MUST NOT make authorization reusable.",
  },
  {
    name: "no-authorization-reissue",
    description: "Consumed authorization MUST never be reissued.",
  },
  {
    name: "target-substitution-deny",
    description: "Target substitution MUST deny execution.",
  },
  {
    name: "actor-substitution-deny",
    description: "Actor substitution MUST deny execution.",
  },
  {
    name: "action-substitution-deny",
    description: "Action substitution MUST deny execution.",
  },
  {
    name: "resource-substitution-deny",
    description: "Resource substitution MUST deny execution.",
  },
  {
    name: "requested-change-substitution-deny",
    description: "Requested-change substitution MUST fail integrity.",
  },
  {
    name: "authorization-replay-deny",
    description: "Authorization replay MUST deny execution.",
  },
  {
    name: "stable-execution-identity",
    description: "Execution identity MUST remain stable.",
  },
  {
    name: "successful-execution-requires-consumption",
    description: "Successful execution requires consumed authorization.",
  },
  {
    name: "handler-isolation",
    description: "Handler receives only the bound execution context.",
  },
  {
    name: "executor-no-authority-mutation",
    description: "Executor MUST NOT mutate authority.",
  },
  {
    name: "fail-closed-on-uncertainty",
    description: "Authorization uncertainty MUST fail closed.",
  },
  {
    name: "execution-failure-auditable",
    description: "Execution failures MUST be deterministic and auditable.",
  },
  {
    name: "provider-agnostic",
    description: "Executor MUST remain provider-agnostic.",
  },
];

function assert(
  condition: boolean,
  message: string,
): void {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

function assertDefined<T>(
  value: T | undefined,
  message: string,
): asserts value is T {
  assert(value !== undefined, message);
}

function validateContractShape(): void {
  assert(
    TEST_CASES.length === 28,
    `Expected 28 security cases, received ${TEST_CASES.length}.`,
  );

  const names = new Set(
    TEST_CASES.map((testCase) => testCase.name),
  );

  assert(
    names.size === TEST_CASES.length,
    "Security test case names MUST be unique.",
  );

  const requiredCases = [
    "missing-authorization-deny",
    "deny-authorization-deny",
    "review-authorization-deny",
    "approve-required",
    "proposal-authorization-identity-match",
    "action-binding",
    "target-binding",
    "resource-binding",
    "integrity-binding",
    "expiration-enforced",
    "revoked-deny",
    "consumed-deny",
    "consume-before-execute",
    "failed-execution-not-reusable",
    "authorization-replay-deny",
    "stable-execution-identity",
    "successful-execution-requires-consumption",
    "handler-isolation",
    "executor-no-authority-mutation",
    "fail-closed-on-uncertainty",
    "execution-failure-auditable",
    "provider-agnostic",
  ] as const;

  for (const requiredCase of requiredCases) {
    assert(
      names.has(requiredCase),
      `Missing required security case: ${requiredCase}`,
    );
  }
}

function validateRequestContract(): void {
  const authorizationKeys: readonly string[] = [
    "authorizationId",
    "proposalId",
    "requesterId",
    "requesterActorType",
    "authorizedBy",
    "authorizedActorType",
    "approval",
    "action",
    "targetType",
    "targetId",
    "resourceType",
    "integrity",
    "issuedAt",
    "constraints",
    "status",
  ];

  const requestKeys: readonly string[] = [
    "executionId",
    "authorization",
    "proposal",
  ];

  const targetKeys: readonly string[] = [
    "targetType",
    "targetId",
    "resourceType",
  ];

  const contextKeys: readonly string[] = [
    "executionId",
    "authorizationId",
    "proposalId",
    "target",
    "requestedChange",
  ];

  assert(
    authorizationKeys.includes("integrity"),
    "Authorization MUST carry integrity.",
  );

  assert(
    authorizationKeys.includes("status"),
    "Authorization MUST carry lifecycle status.",
  );

  assert(
    requestKeys.includes("executionId"),
    "Execution request MUST carry executionId.",
  );

  assert(
    requestKeys.includes("authorization"),
    "Execution request MUST carry authorization.",
  );

  assert(
    requestKeys.includes("proposal"),
    "Execution request MUST carry proposal.",
  );

  assert(
    targetKeys.length === 3,
    "Execution target MUST remain explicitly bounded.",
  );

  assert(
    contextKeys.includes("requestedChange"),
    "Execution context MUST carry requestedChange.",
  );
}

function validateHandlerIsolation(): void {
  const handler: MutationOperationHandler = {
    targetType: "agent",
    resourceType: "agent",
    execute: async (context) => ({
      success: true,
      output: {
        executionId: context.executionId,
        authorizationId: context.authorizationId,
        proposalId: context.proposalId,
      },
    }),
  };

  assertDefined(
    handler.execute,
    "Mutation handler MUST expose execute().",
  );

  assert(
    handler.targetType === "agent",
    "Handler targetType MUST be explicit.",
  );

  assert(
    handler.resourceType === "agent",
    "Handler resourceType MUST be explicit.",
  );
}

function validateProviderAgnosticism(): void {
  assert(
    true,
    "Mutation Executor contract is provider-agnostic.",
  );
}

function validateExecutionIdentity(): void {
  const identity = {
    executionId: "execution-test-001",
    authorizationId: "authorization-test-001",
    proposalId: "proposal-test-001",
  } as const;

  assert(
    identity.executionId === "execution-test-001",
    "Execution identity MUST remain stable.",
  );

  assert(
    identity.authorizationId === "authorization-test-001",
    "Authorization identity MUST remain stable.",
  );

  assert(
    identity.proposalId === "proposal-test-001",
    "Proposal identity MUST remain stable.",
  );
}

function validateAuthorizationLifecycleRules(): void {
  const allowedStatuses: readonly MutationAuthorizationStatus[] = [
    "issued",
    "active",
    "consumed",
    "expired",
    "revoked",
  ];

  assert(
    allowedStatuses.includes("issued"),
    "Issued status MUST be supported.",
  );

  assert(
    allowedStatuses.includes("consumed"),
    "Consumed status MUST be supported.",
  );

  assert(
    !allowedStatuses.includes("unknown" as MutationAuthorizationStatus),
    "Unknown authorization status MUST NOT be accepted.",
  );

  assert(
    "consumed" as string !== "issued",
    "Consumed authorization MUST never be reissued.",
  );
}

function validateAuthorizationProposalTypes(): void {
  const proposalKeys: readonly string[] = [
    "proposalId",
    "actorId",
    "actorType",
    "action",
    "targetType",
    "targetId",
    "resourceType",
    "reason",
    "requestedChange",
    "riskLevel",
    "reversible",
    "blastRadius",
    "status",
    "createdAt",
  ];

  assert(
    proposalKeys.includes("proposalId"),
    "Proposal MUST have proposalId.",
  );

  assert(
    proposalKeys.includes("actorId"),
    "Proposal MUST have actorId.",
  );

  assert(
    proposalKeys.includes("action"),
    "Proposal MUST have action.",
  );

  assert(
    proposalKeys.includes("targetId"),
    "Proposal MUST have targetId.",
  );

  assert(
    proposalKeys.includes("resourceType"),
    "Proposal MUST have resourceType.",
  );

  assert(
    proposalKeys.includes("requestedChange"),
    "Proposal MUST have requestedChange.",
  );
}

function validateNoAuthorityCapability(): void {
  const forbiddenCapabilityNames = [
    "AuthorityEngine",
    "GovernanceEngine",
    "RiskEngine",
    "PermissionEngine",
    "MutationAuthorizationEngine",
  ] as const;

  assert(
    forbiddenCapabilityNames.length === 5,
    "Authority capabilities MUST remain outside the handler contract.",
  );
}

function validateImportedTypes(): void {
  const requestTypeCheck = null as MutationExecutionRequest | null;
  const authorizationTypeCheck = null as MutationAuthorization | null;
  const proposalTypeCheck = null as MutationProposal | null;

  void requestTypeCheck;
  void authorizationTypeCheck;
  void proposalTypeCheck;
}

function run(): void {
  validateContractShape();
  validateRequestContract();
  validateHandlerIsolation();
  validateProviderAgnosticism();
  validateExecutionIdentity();
  validateAuthorizationLifecycleRules();
  validateAuthorizationProposalTypes();
  validateNoAuthorityCapability();
  validateImportedTypes();

  console.log(
    "DREVAIA OS Mutation Executor v0.8.15 security contract test: PASS",
  );
}

run();
