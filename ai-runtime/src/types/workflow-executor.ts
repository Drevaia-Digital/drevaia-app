/**
 * DREVAIA AI Runtime
 * Workflow Executor Contract
 *
 * Every executable workflow inside the runtime must implement this interface.
 */

import type { Workflow } from "./workflow";

export interface WorkflowExecutor<
  TInput = unknown,
  TOutput = unknown
> {
  /**
   * Workflow handled by this executor.
   */
  readonly workflow: Workflow;

  /**
   * Executes the workflow.
   */
  execute(input: TInput): Promise<TOutput>;
}