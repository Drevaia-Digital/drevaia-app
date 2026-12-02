/**
 * DREVAIA AI Runtime
 * Canonical AI Connection
 */

import type { AIRequest } from "./AIRequest";
import type { AIResponse } from "./AIResponse";

export interface AIConnection {

  /**
   * Unique connection id.
   */
  readonly id: string;

  /**
   * Executes an AI request.
   */
  execute(
    request: AIRequest
  ): Promise<AIResponse>;

  /**
   * Checks connectivity.
   */
  health(): Promise<boolean>;

}