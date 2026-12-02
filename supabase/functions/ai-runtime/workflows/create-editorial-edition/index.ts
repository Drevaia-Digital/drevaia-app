import {
  Workflow,
} from "../../kernel/WorkflowRegistry.ts";

import type {
  RuntimeExecutionContext,
} from "../../kernel/RuntimeExecutionContext.ts";

import type {
  EditorialGenerationRequest,
} from "../../domain/EditorialGenerationRequest.ts";

import {
  createEditorialEditionWorkflow,
} from "../create-editorial-edition.ts";

/**
 * Workflow oficial para Editorial Edition.
 */
export class CreateEditorialEditionWorkflow
  implements Workflow<EditorialGenerationRequest> {

  async execute(
    input: EditorialGenerationRequest,
    context?: RuntimeExecutionContext,
  ) {

    const reflection =
      input.reflection ?? "";

    return createEditorialEditionWorkflow(
      reflection,
      input.language ?? "es",
      input.projectId,
      context,
    );

  }

}

export const
createEditorialEditionWorkflowInstance =
new CreateEditorialEditionWorkflow();