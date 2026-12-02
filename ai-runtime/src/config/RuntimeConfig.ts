/**
 * DREVAIA AI Runtime
 * Runtime Configuration
 */

export interface RuntimeConfig {
  /**
   * Default provider identifier.
   */
  defaultProvider: string;

  /**
   * Maximum execution timeout (ms).
   */
  timeout: number;

  /**
   * Enable runtime logging.
   */
  logging: boolean;

  /**
   * Enable metrics collection.
   */
  metrics: boolean;

  /**
   * Enable AI cache.
   */
  cache: boolean;

  /**
   * Enable streaming globally.
   */
  streaming: boolean;
}

export const DEFAULT_RUNTIME_CONFIG: RuntimeConfig = {
  defaultProvider: "openai",
  timeout: 60000,
  logging: true,
  metrics: true,
  cache: false,
  streaming: true,
};