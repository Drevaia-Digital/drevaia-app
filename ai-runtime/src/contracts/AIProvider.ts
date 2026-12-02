/**
 * DREVAIA AI Runtime
 * AI Provider Contract
 */

import type { AIRequest } from "./AIRequest";
import type { AIResponse } from "./AIResponse";
import type { Model } from "./Model";
import type { AIConnection } from "./AIConnection";

export interface AIProvider {
  /**
   * Provider identifier.
   */
  readonly id: string;

  /**
   * Human readable name.
   */
  readonly name: string;

  /**
   * Available models.
   */
  models(): Promise<Model[]>;

  /**
   * Generates an AI response.
   */
  connection(): AIConnection;

  /**
   * Health check.
   */
  health(): Promise<boolean>;
}