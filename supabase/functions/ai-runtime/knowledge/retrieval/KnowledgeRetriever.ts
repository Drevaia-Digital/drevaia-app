/**
 * DREVAIA Knowledge Retriever
 *
 * Retrieves and ranks relevant knowledge entries
 * for a generation request.
 */

import type {
  KnowledgeEntry,
} from "../domain/KnowledgeEntry.ts";

import type {
  KnowledgeRepository,
} from "../repositories/KnowledgeRepository.ts";

import {
  knowledgeRanking,
} from "./KnowledgeRanking.ts";

/**
 * Parameters used to retrieve contextual knowledge.
 */
export interface KnowledgeRetrievalRequest {
  reflection: string;
  topic?: string;
  projectId?: string;
  emotion?: string;
  language?: string;
  limit?: number;
}

export class KnowledgeRetriever {
  constructor(
    private readonly repository: KnowledgeRepository,
  ) {}

  async retrieve(
    request: KnowledgeRetrievalRequest,
  ): Promise<KnowledgeEntry[]> {

    const query =
      request.topic?.trim() ||
      request.reflection.trim();

    if (!query) {
      return [];
    }

    const requestedLimit = request.limit ?? 5;

    const limit = Number.isFinite(requestedLimit)
      ? Math.max(
          1,
          Math.min(20, Math.floor(requestedLimit)),
        )
      : 5;

    const entries = await this.repository.search({
      query,
      projectId: request.projectId,
      language: request.language,
      emotion: request.emotion,
      limit,
    });

    return knowledgeRanking
      .rank(entries, {
        query,
        language: request.language,
      })
      .slice(0, limit)
      .map(({ entry }) => entry);
  }
}
