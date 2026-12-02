/**
 * Canonical chat message.
 */

export type ChatRole =
  | "system"
  | "developer"
  | "user"
  | "assistant"
  | "tool";

export interface ChatMessage {
  role: ChatRole;

  content: string;

  name?: string;

  metadata?: Record<string, unknown>;
}