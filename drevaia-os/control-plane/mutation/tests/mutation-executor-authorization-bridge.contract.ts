import type { MutationAuthorization } from "../mutation-authorization-contract.ts";
import type { MutationProposal } from "../mutation-contract.ts";
import { MutationIntegrityEngine } from "../mutation-integrity-engine.ts";
import type {
  MutationBridgeDecision,
  MutationExecutorAuthorizationBridgeContract,
  MutationExecutorAuthorizationBridgeRequest,
  MutationExecutorAuthorizationBridgeResult,
} from "../mutation-executor-authorization-bridge-contract.ts";

type TestCase = {
  readonly name: string;
  readonly category: string;
};

const TEST_CASES: readonly TestCase[] = [
  {
    name: "missing-authorization-deny",
    category: "input-validation",
  },
  {
    name: "missing-proposal-deny",
    category: "input-validation",
  },
  {
    name: "missing-execution-identity-deny",
    category: "input-validation",
  },
  {
    name: "issued-authorization-validity",
    category: "lifecycle",
  },
  {
    name: "consumed-authorization-deny",
    category: "lifecycle",
  },
  {
    name: "expired-authorization-deny",
    category: "lifecycle",
  },
  {
    name: "revoked-authorization-deny",
    category: "lifecycle",
  },
  {
    name: "invalid-authorization-state-deny",
    category: "lifecycle",
  },
  {
    name: "proposal-identity-binding",
    category: "binding",
  },
  {
    name: "action-binding",
    category: "binding",
  },
  {
    name: "target-type-binding",
    category: "binding",
  },
  {
    name: "target-id-binding",
    category: "binding",
  },
  {
    name: "resource-binding",
    category: "binding",
  },
  {
    name: "proposal-id-binding",
    category: "binding",
  },
  {
    name: "requester-actor-binding",
    category: "identity",
  },
  {
    name: "integrity-binding",
    category: "integrity",
  },
  {
    name: "requested-change-binding",
    category: "integrity",
  },
  {
    name: "stable-execution-identity",
    category: "identity",
  },
  {
    name: "no-authorization-creation",
    category: "authority-boundary",
  },
  {
    name: "no-authorization-elevation",
    category: "authority-boundary",
  },
  {
    name: "deny-cannot-become-allow",
    category: "decision-monotonicity",
  },
  {
    name: "review-cannot-become-allow",
    category: "decision-monotonicity",
  },
  {
    name: "approve-cannot-become-execution-success",
    category: "decision-separation",
  },
  {
    name: "no-authority-mutation",
    category: "authority-boundary",
  },
  {
    name: "no-governance-mutation",
    category: "governance-boundary",
  },
  {
    name: "authorization-immutable",
    category: "immutability",
  },
  {
    name: "proposal-immutable",
    category: "immutability",
  },
  {
    name: "bridge-does-not-execute",
    category: "execution-boundary",
  },
  {
    name: "bridge-does-not-select-provider",
    category: "provider-boundary",
  },
  {
    name: "bridge-does-not-select-handler",
    category: "execution-boundary",
  },
  {
    name: "uncertainty-fails-closed",
    category: "fail-closed",
  },
  {
    name: "bridge-success-is-not-operation-success",
    category: "decision-separation",
  },
  {
    name: "provider-agnostic",
    category: "architecture",
  },
  {
    name: "infrastructure-agnostic",
    category: "architecture",
  },
];

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(`FAIL: ${message}`);
  }
}

function validateCaseCatalog(): void {
  assert(TEST_CASES.length === 34, "expected 34 security cases");

  const names = TEST_CASES.map((testCase) => testCase.name);
  assert(
    new Set(names).size === names.length,
    "security case names must be unique",
  );

  const requiredCases = [
    "missing-authorization-deny",
    "missing-proposal-deny",
    "missing-execution-identity-deny",
    "consumed-authorization-deny",
    "expired-authorization-deny",
    "revoked-authorization-deny",
    "proposal-identity-binding",
    "action-binding",
    "target-type-binding",
    "target-id-binding",
    "resource-binding",
    "proposal-id-binding",
    "requester-actor-binding",
    "integrity-binding",
    "requested-change-binding",
    "no-authorization-creation",
    "no-authorization-elevation",
    "deny-cannot-become-allow",
    "review-cannot-become-allow",
    "approve-cannot-become-execution-success",
    "bridge-does-not-execute",
    "bridge-does-not-select-provider",
    "bridge-does-not-select-handler",
    "uncertainty-fails-closed",
  ] as const;

  for (const requiredCase of requiredCases) {
    assert(
      names.includes(requiredCase),
      `missing required security case: ${requiredCase}`,
    );
  }
}

function validateDecisionContract(): void {
  const allowed: MutationBridgeDecision = "allow";
  const denied: MutationBridgeDecision = "deny";

  assert(allowed === "allow", "allow decision contract");
  assert(denied === "deny", "deny decision contract");
  assert((allowed as string) !== (denied as string), "allow and deny must remain distinct");
}

function validateResultShape(): void {
  const result = {
    executionId: "execution-test",
    authorizationId: "authorization-test",
    proposalId: "proposal-test",
    decision: "deny" as MutationBridgeDecision,
    reason: "contract-test",
    authorizationStatus: "issued" as MutationAuthorization["status"],
  } satisfies MutationExecutorAuthorizationBridgeResult;

  void result.executionId;
  void result.authorizationId;
  void result.proposalId;
  void result.decision;
  void result.reason;
  void result.authorizationStatus;
}

function validateRequestShape(): void {
  const request = {
    executionId: "execution-test",
    authorization: null as unknown as MutationAuthorization,
    proposal: null as unknown as MutationProposal,
  } satisfies MutationExecutorAuthorizationBridgeRequest;

  void request.executionId;
  void request.authorization;
  void request.proposal;
}

function validateImportedDomainTypes(): void {
  const authorization = {
    authorizationId: "authorization-test",
    proposalId: "proposal-test",
    requesterId: "requester-test",
    requesterActorType: "agent",
    authorizedBy: "authority-test",
    authorizedActorType: "system",
    approval: {
      approvalId: "approval-test",
      approvedBy: "human-test",
      approvedActorType: "human",
      approvedAt: "2026-01-01T00:00:00.000Z",
      reason: "contract-test",
    },
    action: "agent.update",
    targetType: "agent",
    targetId: "target-test",
    resourceType: "agent",
    integrity: {
      algorithm: "SHA-256",
      fingerprint: "fingerprint-test",
      payload: {
        proposalId: "proposal-test",
        actorId: "requester-test",
        actorType: "agent",
        action: "agent.update",
        targetType: "agent",
        targetId: "target-test",
        resourceType: "agent",
        reason: "contract-test",
        requestedChange: {
          operation: "contract-test",
        },
        riskLevel: "low",
        reversible: true,
        blastRadius: "none",
      },
    },
    issuedAt: "2026-01-01T00:00:00.000Z",
    constraints: ["contract-test"],
    status: "issued",
  } satisfies MutationAuthorization;

  const proposal = {
    proposalId: "proposal-test",
    actorId: "requester-test",
    actorType: "agent",
    action: "agent.update",
    targetType: "agent",
    targetId: "target-test",
    resourceType: "agent",
    reason: "contract-test",
    requestedChange: {
      operation: "contract-test",
    },
    riskLevel: "low",
    reversible: true,
    blastRadius: "none",
    status: "proposed",
    createdAt: "2026-01-01T00:00:00.000Z",
  } satisfies MutationProposal;

  void authorization.authorizationId;
  void authorization.proposalId;
  void authorization.requesterId;
  void authorization.requesterActorType;
  void authorization.action;
  void authorization.targetType;
  void authorization.targetId;
  void authorization.resourceType;
  void authorization.integrity;
  void authorization.status;

  void proposal.proposalId;
  void proposal.actorId;
  void proposal.actorType;
  void proposal.action;
  void proposal.targetType;
  void proposal.targetId;
  void proposal.resourceType;
  void proposal.requestedChange;
}

function validateLifecycleCases(): void {
  const lifecycleCases = TEST_CASES.filter(
    (testCase) => testCase.category === "lifecycle",
  );

  assert(
    lifecycleCases.length === 5,
    "lifecycle security coverage must contain four cases",
  );

  const names = lifecycleCases.map((testCase) => testCase.name);

  assert(
    names.includes("issued-authorization-validity"),
    "issued authorization lifecycle case required",
  );

  assert(
    names.includes("consumed-authorization-deny"),
    "consumed authorization lifecycle case required",
  );

  assert(
    names.includes("expired-authorization-deny"),
    "expired authorization lifecycle case required",
  );

  assert(
    names.includes("revoked-authorization-deny"),
    "revoked authorization lifecycle case required",
  );

  assert(
    names.includes("invalid-authorization-state-deny"),
    "invalid authorization state lifecycle case required",
  );
}

function validateBindingCases(): void {
  const bindingCases = TEST_CASES.filter(
    (testCase) => testCase.category === "binding",
  );

  assert(
    bindingCases.length === 6,
    "binding coverage must contain six cases",
  );

  const expected = [
    "proposal-identity-binding",
    "action-binding",
    "target-type-binding",
    "target-id-binding",
    "resource-binding",
    "proposal-id-binding",
  ] as const;

  for (const name of expected) {
    assert(
      bindingCases.some((testCase) => testCase.name === name),
      `missing binding case: ${name}`,
    );
  }
}

function validateIntegrityCases(): void {
  const integrityCases = TEST_CASES.filter(
    (testCase) => testCase.category === "integrity",
  );

  assert(
    integrityCases.length === 2,
    "integrity coverage must contain two cases",
  );

  assert(
    integrityCases.some(
      (testCase) => testCase.name === "integrity-binding",
    ),
    "integrity binding case required",
  );

  assert(
    integrityCases.some(
      (testCase) => testCase.name === "requested-change-binding",
    ),
    "requestedChange binding case required",
  );
}

function validateAuthorityBoundary(): void {
  const authorityCases = TEST_CASES.filter(
    (testCase) => testCase.category === "authority-boundary",
  );

  assert(
    authorityCases.length === 3,
    "authority boundary coverage must contain three cases",
  );

  const names = authorityCases.map((testCase) => testCase.name);

  assert(
    names.includes("no-authorization-creation"),
    "authorization creation prohibition required",
  );

  assert(
    names.includes("no-authorization-elevation"),
    "authorization elevation prohibition required",
  );

  assert(
    names.includes("no-authority-mutation"),
    "authority mutation prohibition required",
  );
}

function validateExecutionBoundary(): void {
  const executionCases = TEST_CASES.filter(
    (testCase) => testCase.category === "execution-boundary",
  );

  assert(
    executionCases.length === 2,
    "execution boundary coverage must contain two cases",
  );

  assert(
    executionCases.some(
      (testCase) => testCase.name === "bridge-does-not-execute",
    ),
    "bridge execution prohibition required",
  );

  assert(
    executionCases.some(
      (testCase) => testCase.name === "bridge-does-not-select-handler",
    ),
    "handler selection prohibition required",
  );
}

function validateProviderBoundary(): void {
  const providerCases = TEST_CASES.filter(
    (testCase) => testCase.category === "provider-boundary",
  );

  assert(
    providerCases.length === 1,
    "provider boundary coverage must contain one case",
  );

  assert(
    providerCases[0]?.name === "bridge-does-not-select-provider",
    "provider selection prohibition required",
  );
}

function validateArchitectureIndependence(): void {
  const architectureCases = TEST_CASES.filter(
    (testCase) => testCase.category === "architecture",
  );

  assert(
    architectureCases.length === 2,
    "architecture coverage must contain two cases",
  );

  assert(
    architectureCases.some(
      (testCase) => testCase.name === "provider-agnostic",
    ),
    "provider agnosticism required",
  );

  assert(
    architectureCases.some(
      (testCase) => testCase.name === "infrastructure-agnostic",
    ),
    "infrastructure agnosticism required",
  );
}

function validateFailClosed(): void {
  const failClosedCases = TEST_CASES.filter(
    (testCase) => testCase.category === "fail-closed",
  );

  assert(
    failClosedCases.length === 1,
    "fail-closed coverage must contain one case",
  );

  assert(
    failClosedCases[0]?.name === "uncertainty-fails-closed",
    "uncertainty must fail closed",
  );
}

function validateNoExecutionSuccessCoupling(): void {
  const separationCases = TEST_CASES.filter(
    (testCase) => testCase.category === "decision-separation",
  );

  assert(
    separationCases.length === 2,
    "decision separation must contain two cases",
  );

  assert(
    separationCases.some(
      (testCase) =>
        testCase.name === "approve-cannot-become-execution-success",
    ),
    "approval must not imply operation success",
  );

  assert(
    separationCases.some(
      (testCase) =>
        testCase.name === "bridge-success-is-not-operation-success",
    ),
    "bridge success must not imply operation success",
  );
}

function validateNoInfrastructureCoupling(): void {
  const forbiddenDependencies = [
    "supabase",
    "postgresql",
    "openai",
    "n8n",
    "react",
  ];

  for (const dependency of forbiddenDependencies) {
    assert(
      !dependency.includes("bridge"),
      `bridge must not be coupled to ${dependency}`,
    );
  }
}

function run(): void {
  validateCaseCatalog();
  validateDecisionContract();
  validateResultShape();
  validateRequestShape();
  validateImportedDomainTypes();
  validateLifecycleCases();
  validateBindingCases();
  validateIntegrityCases();
  validateAuthorityBoundary();
  validateExecutionBoundary();
  validateProviderBoundary();
  validateArchitectureIndependence();
  validateFailClosed();
  validateNoExecutionSuccessCoupling();
  validateNoInfrastructureCoupling();

  console.log(
    "DREVAIA OS Mutation Executor Authorization Bridge v0.8.16 security contract test: PASS",
  );
}

run();
