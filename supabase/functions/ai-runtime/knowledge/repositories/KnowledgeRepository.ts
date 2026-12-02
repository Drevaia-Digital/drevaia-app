/**
 * DREVAIA OS
 * Knowledge Repository Contract
 */

import type {
  KnowledgeEntry,
} from "../domain/KnowledgeEntry.ts";

/**
 * Request used for contextual knowledge search.
 */
export interface KnowledgeSearchRequest {

  /**
   * Search query.
   */
  query: string;

  /**
   * Restricts results to a specific project.
   */
  projectId?: string;

  /**
   * Restricts results to a specific language.
   */
  language?: string;

  /**
   * Restricts results to a specific emotion.
   */
  emotion?: string;

  /**
   * Maximum number of results.
   */
  limit?: number;

}

export interface KnowledgeRepository {

  /**
   * Stores knowledge.
   */
  save(
    entry: KnowledgeEntry,
  ): Promise<void>;

  /**
   * Finds knowledge by project.
   */
  findByProject(
    projectId: string,
  ): Promise<KnowledgeEntry | null>;

  /**
   * Finds knowledge by topic.
   */
  findByTopic(
    topic: string,
  ): Promise<KnowledgeEntry[]>;

  /**
   * Finds knowledge by emotion.
   */
  findByEmotion(
    emotion: string,
  ): Promise<KnowledgeEntry[]>;

  /**
   * Searches knowledge using contextual filters.
   */
  search(
    request: KnowledgeSearchRequest,
  ): Promise<KnowledgeEntry[]>;

  /**
   * Updates knowledge.
   */
  update(
    entry: KnowledgeEntry,
  ): Promise<void>;

  /**
   * Deletes knowledge.
   */
  delete(
    id: string,
  ): Promise<void>;

}
