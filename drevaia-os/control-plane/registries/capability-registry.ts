/**
 * DREVAIA OS
 * Control Plane — Capability Registry
 *
 * Central registry for capability definitions.
 */

import type { CapabilityDefinition } from "../types/capability.ts";

export class CapabilityRegistry {
  private readonly capabilities =
    new Map<string, CapabilityDefinition>();

  public register(
    capability: CapabilityDefinition
  ): void {
    if (this.capabilities.has(capability.id)) {
      throw new Error(
        `Capability "${capability.id}" is already registered.`
      );
    }

    this.capabilities.set(
      capability.id,
      capability
    );
  }

  public get(
    id: string
  ): CapabilityDefinition {
    const capability =
      this.capabilities.get(id);

    if (!capability) {
      throw new Error(
        `Capability "${id}" is not registered.`
      );
    }

    return capability;
  }

  public has(id: string): boolean {
    return this.capabilities.has(id);
  }

  public all(): readonly CapabilityDefinition[] {
    return [...this.capabilities.values()];
  }

  public get size(): number {
    return this.capabilities.size;
  }
}
