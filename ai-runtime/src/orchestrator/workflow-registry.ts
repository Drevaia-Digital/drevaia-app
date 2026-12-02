/**
 * DREVAIA AI Runtime
 * Workflow Registry
 *
 * Stores and resolves workflow executors.
 */

import { Workflow } from "../types/workflow";
import type { WorkflowExecutor } from "../types/workflow-executor";

export class WorkflowRegistry {
  private readonly executors = new Map<
  string,
  WorkflowExecutor<unknown, unknown>
>();

  /**
   * Registers a workflow executor.
   */
  public register(
    executor: WorkflowExecutor<unknown, unknown>
  ): void {
    if (this.executors.has(executor.workflow)) {
      throw new Error(
        `Workflow "${executor.workflow}" is already registered.`
      );
    }

    this.executors.set(executor.workflow, executor);
  }

  /**
   * Resolves a workflow executor.
   */
  public resolve(
    workflow: Workflow
  ): WorkflowExecutor<unknown, unknown> {
    const executor = this.executors.get(workflow);

    if (!executor) {
      throw new Error(
        `Workflow "${workflow}" is not registered.`
      );
    }

    return executor;
  }

  /**
   * Checks whether a workflow is registered.
   */
  public has(workflow: Workflow): boolean {
    return this.executors.has(workflow);
  }

  /**
   * Returns the number of registered workflows.
   */
  public size(): number {
    return this.executors.size;
  }
}