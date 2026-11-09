/**
 * DREVAIA OS
 * Control Plane — Mutation Operation Handler Registry Contract
 *
 * Version: v0.8.20
 *
 * Security boundary:
 * The registry stores executable handlers but has no authority
 * over authorization, governance, permissions, or mutation execution.
 */

import {
  MutationOperationHandlerRegistry,
} from "../mutation-operation-handler-registry.ts";

import type {
  MutationOperationHandler,
} from "../../mutation-executor-contract.ts";

const createHandler = (
  targetType: MutationOperationHandler["targetType"],
  resourceType: MutationOperationHandler["resourceType"],
): MutationOperationHandler => ({
  targetType,
  resourceType,

  execute: async () => ({
    success: true,
    output: {
      executed: true,
    },
  }),
});

const assert = (
  condition: boolean,
  message: string,
): void => {
  if (!condition) {
    throw new Error(`CONTRACT FAILURE: ${message}`);
  }
};

/**
 * 1. Empty registry
 */
{
  const registry =
    new MutationOperationHandlerRegistry();

  assert(
    registry.size === 0,
    "A new registry must be empty.",
  );

  assert(
    registry.all().length === 0,
    "A new registry must return no handlers.",
  );
}

/**
 * 2. Registration
 */
{
  const registry =
    new MutationOperationHandlerRegistry();

  const handler = createHandler(
    "agent",
    "agent",
  );

  registry.register(handler);

  assert(
    registry.size === 1,
    "Registration must increase registry size.",
  );

  assert(
    registry.has("agent", "agent"),
    "Registered handler must be discoverable.",
  );

  assert(
    registry.get("agent", "agent") === handler,
    "get() must return the exact registered handler.",
  );
}

/**
 * 3. all() exposes registered handlers
 */
{
  const registry =
    new MutationOperationHandlerRegistry();

  const first = createHandler(
    "agent",
    "agent",
  );

  const second = createHandler(
    "capability",
    "capability",
  );

  registry.register(first);
  registry.register(second);

  const handlers = registry.all();

  assert(
    handlers.length === 2,
    "all() must return all registered handlers.",
  );

  assert(
    handlers.includes(first),
    "all() must contain the first handler.",
  );

  assert(
    handlers.includes(second),
    "all() must contain the second handler.",
  );
}

/**
 * 4. Duplicate registration must fail closed
 */
{
  const registry =
    new MutationOperationHandlerRegistry();

  const handler = createHandler(
    "agent",
    "agent",
  );

  registry.register(handler);

  let rejected = false;

  try {
    registry.register(handler);
  } catch {
    rejected = true;
  }

  assert(
    rejected,
    "Duplicate handler registration must be rejected.",
  );

  assert(
    registry.size === 1,
    "Duplicate registration must not alter registry state.",
  );
}

/**
 * 5. Unknown handler lookup must fail closed
 */
{
  const registry =
    new MutationOperationHandlerRegistry();

  let rejected = false;

  try {
    registry.get("agent", "agent");
  } catch {
    rejected = true;
  }

  assert(
    rejected,
    "Unknown handler lookup must fail closed.",
  );
}

/**
 * 6. targetType/resourceType binding
 */
{
  const registry =
    new MutationOperationHandlerRegistry();

  const agentHandler = createHandler(
    "agent",
    "agent",
  );

  const capabilityHandler = createHandler(
    "capability",
    "capability",
  );

  registry.register(agentHandler);
  registry.register(capabilityHandler);

  assert(
    registry.get("agent", "agent") === agentHandler,
    "Agent handler must resolve only through its own binding.",
  );

  assert(
    registry.get("capability", "capability") ===
      capabilityHandler,
    "Capability handler must resolve only through its own binding.",
  );

  assert(
    !registry.has("agent", "capability"),
    "Cross-type handler lookup must not resolve accidentally.",
  );
}

/**
 * 7. Registry must not execute handlers during registration or lookup
 */
{
  const registry =
    new MutationOperationHandlerRegistry();

  let executionCount = 0;

  const handler: MutationOperationHandler = {
    targetType: "agent",
    resourceType: "agent",

    execute: async () => {
      executionCount += 1;

      return {
        success: true,
      };
    },
  };

  registry.register(handler);
  registry.get("agent", "agent");
  registry.all();

  assert(
    executionCount === 0,
    "Registry operations must never execute handlers.",
  );
}

/**
 * 8. Registry must preserve handler identity
 */
{
  const registry =
    new MutationOperationHandlerRegistry();

  const handler = createHandler(
    "tool",
    "tool",
  );

  registry.register(handler);

  const resolved = registry.get(
    "tool",
    "tool",
  );

  assert(
    resolved === handler,
    "Registry must preserve the registered handler identity.",
  );
}

/**
 * 9. Registry must not expose mutation authorization
 */
{
  const registry =
    new MutationOperationHandlerRegistry();

  const handler = createHandler(
    "system",
    "system",
  );

  registry.register(handler);

  const registrySurface =
    Object.getOwnPropertyNames(
      Object.getPrototypeOf(registry),
    );

  assert(
    !registrySurface.includes("authorize"),
    "Registry must not expose authorization.",
  );

  assert(
    !registrySurface.includes("approve"),
    "Registry must not expose approval.",
  );

  assert(
    !registrySurface.includes("consume"),
    "Registry must not expose authorization consumption.",
  );
}

/**
 * 10. Final registry state
 */
{
  const registry =
    new MutationOperationHandlerRegistry();

  registry.register(
    createHandler("agent", "agent"),
  );

  registry.register(
    createHandler("capability", "capability"),
  );

  registry.register(
    createHandler("tool", "tool"),
  );

  assert(
    registry.size === 3,
    "Registry must maintain an accurate handler count.",
  );

  console.log(
    "MutationOperationHandlerRegistry v0.8.20 contract: PASS",
  );
}
