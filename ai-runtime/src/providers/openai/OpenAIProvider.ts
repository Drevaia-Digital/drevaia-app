/**
 * DREVAIA AI Runtime
 * OpenAI Provider
 */

import type { AIProvider } from "../../contracts/AIProvider";
import type { AIRequest } from "../../contracts/AIRequest";
import type { AIResponse } from "../../contracts/AIResponse";
import type { Model } from "../../contracts/Model";

import type { OpenAIConfig } from "./OpenAIConfig";

export class OpenAIProvider implements AIProvider {

  readonly id = "openai";

  readonly name = "OpenAI";

  constructor(
    private readonly config: OpenAIConfig
  ) {}

  async models(): Promise<Model[]> {

    return [];

  }

  async generate(
    request: AIRequest
  ): Promise<AIResponse> {

    throw new Error(
      "OpenAIProvider.generate() not implemented."
    );

  }

  async health(): Promise<boolean> {

    return Boolean(this.config.apiKey);

  }

}