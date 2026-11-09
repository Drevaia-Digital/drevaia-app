/**
 * DREVAIA OS
 * Control Plane — Tool Registry
 *
 * Central registry for tool definitions.
 */

import type { ToolDefinition } from "../types/tool.ts";

export class ToolRegistry {
  private readonly tools =
    new Map<string, ToolDefinition>();

  public register(tool: ToolDefinition): void {
    if (this.tools.has(tool.id)) {
      throw new Error(
        `Tool "${tool.id}" is already registered.`
      );
    }

    this.tools.set(tool.id, tool);
  }

  public get(id: string): ToolDefinition {
    const tool = this.tools.get(id);

    if (!tool) {
      throw new Error(
        `Tool "${id}" is not registered.`
      );
    }

    return tool;
  }

  public has(id: string): boolean {
    return this.tools.has(id);
  }

  public all(): readonly ToolDefinition[] {
    return [...this.tools.values()];
  }

  public get size(): number {
    return this.tools.size;
  }
}
