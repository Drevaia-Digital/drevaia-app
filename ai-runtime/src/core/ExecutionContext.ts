/**
 * DREVAIA AI Runtime
 * Execution Context
 */

import type { AIRequest } from "../contracts/AIRequest";

export interface ExecutionContext {

  request: AIRequest;

  startedAt: number;

  metadata: Record<string, unknown>;

}