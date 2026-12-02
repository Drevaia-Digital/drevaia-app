import {
  workflowRegistry,
} from "./WorkflowRegistry.ts";

import type {
  RuntimeExecutionContext,
} from "./RuntimeExecutionContext.ts";

/**
 * Ejecuta Workflows registrados.
 */
export class WorkflowExecutor {

  async execute(
    workflow: string,
    input: unknown,
    context?: RuntimeExecutionContext,
  ) {

    const instance =
      workflowRegistry.get(workflow);

    return instance.execute(
      input,
      context,
    );

  }

}

export const workflowExecutor =
  new WorkflowExecutor();