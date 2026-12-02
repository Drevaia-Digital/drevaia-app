/**
 * DREVAIA AI Runtime
 * Bootstrap
 */

import { AIOrchestrator } from "./orchestrator";
import { WorkflowRegistry } from "./orchestrator/workflow-registry";

import { CreateEditorialEditionExecutor } from "./executors/create-editorial-edition.executor";

const registry = new WorkflowRegistry();

/**
 * Register workflows
 */
registry.register(
  new CreateEditorialEditionExecutor()
);

/**
 * Runtime instance
 */
export const runtime = new AIOrchestrator(
  registry
);