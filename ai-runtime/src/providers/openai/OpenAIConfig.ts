/**
 * DREVAIA AI Runtime
 * OpenAI Configuration
 */

export interface OpenAIConfig {
  apiKey: string;

  organization?: string;

  baseUrl?: string;

  timeout?: number;
}