/**
 * DREVAIA OS
 * Control Plane — Mutation Operation Handler Registry
 *
 * Version: v0.8.20
 *
 * Central registry for mutation operation handlers.
 *
 * Architectural boundary:
 * - Registers executable mutation implementations.
 * - Does NOT decide authority.
 * - Does NOT evaluate governance.
 * - Does NOT consume authorization.
 * - Does NOT execute handlers.
 * - Does NOT access infrastructure.
 *
 * The Mutation Executor remains responsible for validating
 * authorization and binding the handler to the authorized target.
 */

import type {
  MutationOperationHandler,
} from "../mutation-executor-contract";

export class MutationOperationHandlerRegistry {
  private readonly handlers =
    new Map<string, MutationOperationHandler>();

  private getKey(
    targetType: MutationOperationHandler["targetType"],
    resourceType: MutationOperationHandler["resourceType"],
  ): string {
    return `${targetType}:${resourceType}`;
  }

  public register(
    handler: MutationOperationHandler,
  ): void {
    const key = this.getKey(
      handler.targetType,
      handler.resourceType,
    );

    if (this.handlers.has(key)) {
      throw new Error(
        `Mutation operation handler "${key}" is already registered.`,
      );
    }

    this.handlers.set(key, handler);
  }

  public get(
    targetType: MutationOperationHandler["targetType"],
    resourceType: MutationOperationHandler["resourceType"],
  ): MutationOperationHandler {
    const key = this.getKey(
      targetType,
      resourceType,
    );

    const handler = this.handlers.get(key);

    if (!handler) {
      throw new Error(
        `Mutation operation handler "${key}" is not registered.`,
      );
    }

    return handler;
  }

  public has(
    targetType: MutationOperationHandler["targetType"],
    resourceType: MutationOperationHandler["resourceType"],
  ): boolean {
    return this.handlers.has(
      this.getKey(targetType, resourceType),
    );
  }

  public all(): readonly MutationOperationHandler[] {
    return [...this.handlers.values()];
  }

  public get size(): number {
    return this.handlers.size;
  }
}
