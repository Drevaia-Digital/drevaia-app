import type { KnowledgeEntry }
  from "../domain/KnowledgeEntry.ts";

import type {
  KnowledgeRepository,
  KnowledgeSearchRequest,
} from "./KnowledgeRepository.ts";

/**
 * Temporary in-memory implementation.
 *
 * Used for local execution and testing.
 * Supabase remains the persistent repository.
 */
export class InMemoryKnowledgeRepository
  implements KnowledgeRepository {

  private entries: KnowledgeEntry[] = [];

  async save(
    entry: KnowledgeEntry,
  ): Promise<void> {

    this.entries.push(entry);

  }

  async findByProject(
    projectId: string,
  ): Promise<KnowledgeEntry | null> {

    return (
      this.entries.find(
        entry => entry.projectId === projectId,
      ) ?? null
    );

  }

  async findByTopic(
    topic: string,
  ): Promise<KnowledgeEntry[]> {

    const normalizedTopic = topic.trim().toLowerCase();

    return this.entries.filter(
      entry =>
        entry.topic.toLowerCase().includes(normalizedTopic),
    );

  }

  async findByEmotion(
    emotion: string,
  ): Promise<KnowledgeEntry[]> {

    const normalizedEmotion = emotion.trim().toLowerCase();

    return this.entries.filter(
      entry =>
        entry.emotion.toLowerCase().includes(normalizedEmotion) ||
        entry.emotions.some(
          value => value.toLowerCase().includes(normalizedEmotion),
        ),
    );

  }

  async search(
    request: KnowledgeSearchRequest,
  ): Promise<KnowledgeEntry[]> {

    const query = request.query.trim().toLowerCase();

    if (!query) {
      return [];
    }

    const requestedProject = request.projectId?.trim();
    const requestedLanguage = request.language?.trim().toLowerCase();
    const requestedEmotion = request.emotion?.trim().toLowerCase();

    const requestedLimit = request.limit ?? 5;

    const limit = Number.isFinite(requestedLimit)
      ? Math.max(1, Math.min(20, Math.floor(requestedLimit)))
      : 5;

    return this.entries
      .filter(entry => {

        if (
          requestedProject &&
          entry.projectId !== requestedProject
        ) {
          return false;
        }

        if (
          requestedLanguage &&
          entry.language.trim().toLowerCase() !== requestedLanguage
        ) {
          return false;
        }

        if (requestedEmotion) {

          const matchesEmotion =
            entry.emotion.toLowerCase().includes(requestedEmotion) ||
            entry.emotions.some(
              value => value.toLowerCase().includes(requestedEmotion),
            );

          if (!matchesEmotion) {
            return false;
          }

        }

        return (
          entry.topic.toLowerCase().includes(query) ||
          entry.summary.toLowerCase().includes(query) ||
          entry.editorial.toLowerCase().includes(query)
        );

      })
      .slice(0, limit);

  }

  async update(
    entry: KnowledgeEntry,
  ): Promise<void> {

    if (!entry.id) {
      throw new Error(
        "Cannot update KnowledgeEntry without an id.",
      );
    }

    const index = this.entries.findIndex(
      current => current.id === entry.id,
    );

    if (index === -1) {
      throw new Error(
        `KnowledgeEntry not found: ${entry.id}`,
      );
    }

    this.entries[index] = entry;

  }

  async delete(
    id: string,
  ): Promise<void> {

    this.entries = this.entries.filter(
      entry => entry.id !== id,
    );

  }

}

export const knowledgeRepository =
  new InMemoryKnowledgeRepository();
