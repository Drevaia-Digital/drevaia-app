/**
 * DREVAIA AI Runtime
 * Canonical AI Response
 */

export interface AIUsage {
  promptTokens: number;

  completionTokens: number;

  totalTokens: number;
}

export interface AIResponse {
  /**
   * Generated content.
   */
  content: string;

  /**
   * Model identifier.
   */
  model: string;

  /**
   * Provider identifier.
   */
  provider: string;

  /**
   * Execution duration (ms).
   */
  latency: number;

  /**
   * Token usage.
   */
  usage?: AIUsage;

  /**
   * Runtime metadata.
   */
  metadata?: Record<string, unknown>;
}