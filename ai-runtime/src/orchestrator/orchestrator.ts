/**
 * DREVAIA AI Runtime
 * AI Orchestrator
 *
 * Central coordinator of every AI workflow.
 */

import { Workflow } from "../types/workflow";
import { WorkflowRegistry } from "./workflow-registry";

export interface OrchestratorRequest<TInput = unknown> {
  workflow: Workflow;
  input: TInput;
}

export interface OrchestratorResponse<TOutput = unknown> {
  success: boolean;
  data?: TOutput;
  error?: string;
}

export class AIOrchestrator {
  private readonly registry: WorkflowRegistry;

  constructor(registry: WorkflowRegistry) {
    this.registry = registry;
  }

  public async execute<TInput, TOutput>(
    request: OrchestratorRequest<TInput>
  ): Promise<OrchestratorResponse<TOutput>> {
    try {
      console.info(
        `[AI Runtime] Executing workflow: ${request.workflow}`
      );

      const executor = this.registry.resolve(request.workflow);

      const result = await executor.execute(
        request.input
      );

      return {
        success: true,
        data: result as TOutput,
      };
    } catch (error) {
      console.error(
        "[AI Runtime] Workflow execution failed.",
        error
      );

      return {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unknown runtime error.",
      };
    }
  }
}