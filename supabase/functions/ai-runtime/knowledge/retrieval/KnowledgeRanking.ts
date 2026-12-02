
import type { KnowledgeEntry } from "../domain/KnowledgeEntry.ts";

/**
 * DREVAIA OS — Knowledge Ranking
 *
 * Ranks retrieved knowledge by relevance to a query.
 * Deterministic: no external AI calls or persistence side effects.
 */
export interface KnowledgeRankingRequest {
  query: string;
  language?: string;
}

export interface RankedKnowledgeEntry {
  entry: KnowledgeEntry;
  relevanceScore: number;
}

export class KnowledgeRanking {
  rank(
    entries: KnowledgeEntry[],
    request: KnowledgeRankingRequest,
  ): RankedKnowledgeEntry[] {
    const queryTerms = this.tokenize(request.query);

    if (queryTerms.length === 0) {
      return entries.map((entry) => ({
        entry,
        relevanceScore: 0,
      }));
    }

    return entries
      .map((entry) => ({
        entry,
        relevanceScore: this.calculateRelevance(
          entry,
          queryTerms,
          request.language,
        ),
      }))
      .sort((a, b) => {
        const relevanceDifference =
          b.relevanceScore - a.relevanceScore;

        if (relevanceDifference !== 0) {
          return relevanceDifference;
        }

        const qualityDifference =
          b.entry.score - a.entry.score;

        if (qualityDifference !== 0) {
          return qualityDifference;
        }

        return (
          this.timestamp(b.entry.createdAt) -
          this.timestamp(a.entry.createdAt)
        );
      });
  }

  private calculateRelevance(
    entry: KnowledgeEntry,
    queryTerms: string[],
    language?: string,
  ): number {
    const fields: Array<[string, number]> = [
      [entry.topic, 5],
      [entry.subtopic ?? "", 4],
      [entry.keywords.join(" "), 4],
      [entry.summary, 3],
      [entry.intent, 3],
      [entry.emotion, 2],
      [entry.emotions.join(" "), 2],
      [entry.collection ?? "", 2],
      [entry.narrative, 1],
      [entry.editorial, 1],
    ];

    const normalizedFields = fields.map(([value, weight]) => ({
      text: this.normalize(value),
      weight,
    }));

    let score = 0;

    for (const term of queryTerms) {
      for (const field of normalizedFields) {
        if (field.text.includes(term)) {
          score += field.weight;
        }
      }
    }

    if (
      language &&
      entry.language.toLowerCase() === language.toLowerCase()
    ) {
      score += 2;
    }

    return score;
  }

  private tokenize(value: string): string[] {
    return [...new Set(
      this.normalize(value)
        .split(/\s+/)
        .filter((term) => term.length >= 3),
    )];
  }

  private normalize(value: string): string {
    return value
      .normalize("NFKD")
      .replace(/\p{M}/gu, "")
      .toLocaleLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  private timestamp(value?: string): number {
    if (!value) return 0;

    const parsed = Date.parse(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
}

export const knowledgeRanking = new KnowledgeRanking();
