/**
 * DREVAIA AI Runtime
 * Create Editorial Edition Executor
 */

import { Workflow } from "../types/workflow";
import type { WorkflowExecutor } from "../types/workflow-executor";

export interface CreateEditorialEditionInput {
  reflection: string;
}

export interface CreateEditorialEditionOutput {
  edition: unknown;
}

export class CreateEditorialEditionExecutor
  implements
    WorkflowExecutor<
      CreateEditorialEditionInput,
      CreateEditorialEditionOutput
    >
{
  public readonly workflow =
    Workflow.CREATE_EDITORIAL_EDITION;

  public async execute(
    input: CreateEditorialEditionInput
  ): Promise<CreateEditorialEditionOutput> {

    console.info(
      "[CreateEditorialEditionExecutor] Executing..."
    );

    /**
     * Temporary implementation.
     * Later this will call:
     *
     * - Knowledge Loader
     * - Prompt Builder
     * - OpenAI Provider
     * - Validator
     */

    return {
      edition: {
        reflection: input.reflection,
        status: "draft"
      }
    };
  }
}