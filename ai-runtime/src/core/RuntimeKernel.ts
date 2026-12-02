/**
 * DREVAIA AI Runtime
 * Runtime Kernel
 *
 * Central execution engine of the DREVAIA Runtime.
 */

import type { AIRequest } from "../contracts/AIRequest";
import type { AIResponse } from "../contracts/AIResponse";

import type { RuntimeConfig } from "../config/RuntimeConfig";

import { DEFAULT_RUNTIME_CONFIG } from "../config/RuntimeConfig";

import { ProviderRegistry } from "../providers/ProviderRegistry";

import type { ExecutionContext } from "./ExecutionContext";
import type { ExecutionResult } from "./ExecutionResult";

export class RuntimeKernel {

  private readonly providers: ProviderRegistry;

  private readonly config: RuntimeConfig;

  constructor(
    providers: ProviderRegistry,
    config: Partial<RuntimeConfig> = {}
  ) {

    this.providers = providers;

    this.config = {
      ...DEFAULT_RUNTIME_CONFIG,
      ...config,
    };

  }

  /**
   * Executes an AI request.
   */
  async execute(
    request: AIRequest
  ): Promise<ExecutionResult> {

    const startedAt = Date.now();

    const context: ExecutionContext = {

      request,

      startedAt,

      metadata: {},

    };

    try {

      const provider =
        this.providers.get(
          request.model.provider
        );

      const response: AIResponse =
        await provider.generate(request);

      return {

        success: true,

        response,

        duration:
          Date.now() - startedAt,

      };

    } catch (error) {

      return {

        success: false,

        error:
          error instanceof Error
            ? error
            : new Error("Unknown Runtime Error"),

        duration:
          Date.now() - startedAt,

      };

    }

  }

}