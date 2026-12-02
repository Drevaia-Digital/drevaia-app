/**
 * DREVAIA AI Runtime
 * Canonical AI Model Contract
 *
 * A model represents an AI capability independently
 * of any provider or infrastructure.
 */

export interface Model {
  /**
   * Unique identifier.
   */
  readonly id: string;

  /**
   * Human readable name.
   */
  readonly name: string;

  /**
   * Provider identifier.
   */
  readonly provider: string;

  /**
   * Model family.
   *
   * Examples:
   * GPT
   * Claude
   * Gemini
   * Llama
   * Mistral
   */
  readonly family: string;

  /**
   * Semantic version.
   */
  readonly version: string;

  /**
   * Context window.
   */
  readonly contextWindow: number;

  /**
   * Supports streaming responses.
   */
  readonly supportsStreaming: boolean;

  /**
   * Supports tool/function calling.
   */
  readonly supportsTools: boolean;

  /**
   * Supports multimodal input/output.
   */
  readonly supportsVision: boolean;

  /**
   * Maximum output tokens.
   */
  readonly maxOutputTokens: number;
}