/**
 * DREVAIA AI Runtime
 * Execution Result
 */

import type { AIResponse } from "../contracts/AIResponse";

export interface ExecutionResult {

  success: boolean;

  response?: AIResponse;

  error?: Error;

  duration: number;

}