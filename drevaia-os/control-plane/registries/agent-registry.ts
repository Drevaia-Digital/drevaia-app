/**
 * DREVAIA OS
 * Control Plane — Agent Registry
 *
 * Central registry for agent definitions.
 */

import type { AgentDefinition } from "../types/agent.ts";

export class AgentRegistry {
  private readonly agents =
    new Map<string, AgentDefinition>();

  public register(agent: AgentDefinition): void {
    if (this.agents.has(agent.id)) {
      throw new Error(
        `Agent "${agent.id}" is already registered.`
      );
    }

    this.agents.set(agent.id, agent);
  }

  public get(id: string): AgentDefinition {
    const agent = this.agents.get(id);

    if (!agent) {
      throw new Error(
        `Agent "${id}" is not registered.`
      );
    }

    return agent;
  }

  public has(id: string): boolean {
    return this.agents.has(id);
  }

  public all(): readonly AgentDefinition[] {
    return [...this.agents.values()];
  }

  public get size(): number {
    return this.agents.size;
  }
}
