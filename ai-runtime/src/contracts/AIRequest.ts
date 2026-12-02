/**
 * DREVAIA AI Runtime
 * Canonical AI Request
 */

import type { ChatMessage } from "./ChatMessage";
import type { Model } from "./Model";

export interface AIRequest {
  /**
   * Target model.
   */
  model: Model;

  /**
   * Conversation.
   */
  messages: ChatMessage[];

  /**
   * Sampling temperature.
   */
  temperature?: number;

  /**
   * Maximum output tokens.
   */
  maxTokens?: number;

  /**
   * Enable streaming.
   */
  stream?: boolean;

  /**
   * Tool execution enabled.
   */
  toolsEnabled?: boolean;

  /**
   * Runtime metadata.
   */
  metadata?: Record<string, unknown>;
}