/**
 * DREVAIA AI Runtime
 * Enterprise Provider Registry
 */

import type { AIProvider } from "../contracts/AIProvider";
import type { Model } from "../contracts/Model";

export class ProviderRegistry {
  private readonly providers = new Map<string, AIProvider>();

  private defaultProviderId?: string;

  /**
   * Registers a provider.
   */
  register(provider: AIProvider): void {
    if (this.providers.has(provider.id)) {
      throw new Error(
        `Provider "${provider.id}" is already registered.`
      );
    }

    this.providers.set(provider.id, provider);

    if (!this.defaultProviderId) {
      this.defaultProviderId = provider.id;
    }
  }

  /**
   * Returns true if the provider exists.
   */
  has(providerId: string): boolean {
    return this.providers.has(providerId);
  }

  /**
   * Returns a provider.
   */
  get(providerId: string): AIProvider {
    const provider = this.providers.get(providerId);

    if (!provider) {
      throw new Error(
        `Provider "${providerId}" is not registered.`
      );
    }

    return provider;
  }

  /**
   * Returns every registered provider.
   */
  all(): AIProvider[] {
    return [...this.providers.values()];
  }

  /**
   * Sets the default provider.
   */
  setDefault(providerId: string): void {
    if (!this.providers.has(providerId)) {
      throw new Error(
        `Provider "${providerId}" is not registered.`
      );
    }

    this.defaultProviderId = providerId;
  }

  /**
   * Returns the default provider.
   */
  default(): AIProvider {
    if (!this.defaultProviderId) {
      throw new Error(
        "No default provider configured."
      );
    }

    return this.get(this.defaultProviderId);
  }

  /**
   * Finds a model across every provider.
   */
  async findModel(
    modelId: string
  ): Promise<Model | undefined> {

    for (const provider of this.providers.values()) {

      const models = await provider.models();

      const model = models.find(
        m => m.id === modelId
      );

      if (model) {
        return model;
      }
    }

    return undefined;
  }

  /**
   * Executes health checks.
   */
  async health(): Promise<Record<string, boolean>> {

    const status: Record<string, boolean> = {};

    for (const provider of this.providers.values()) {

      status[provider.id] =
        await provider.health();

    }

    return status;
  }

  /**
   * Number of providers.
   */
  size(): number {
    return this.providers.size;
  }
}