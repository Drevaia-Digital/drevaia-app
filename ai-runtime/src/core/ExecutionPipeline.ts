/**
 * DREVAIA AI Runtime
 * Execution Pipeline
 */

import type { ExecutionContext } from "./ExecutionContext";
import type { ExecutionResult } from "./ExecutionResult";

export interface ExecutionPipeline {

  execute(
    context: ExecutionContext
  ): Promise<ExecutionResult>;

}