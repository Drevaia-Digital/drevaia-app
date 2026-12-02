import type {
  SupabaseContext,
} from "@supabase/server";

import type {
  KnowledgeRepository,
  KnowledgeSearchRequest,
} from "./KnowledgeRepository.ts";

import type {
  KnowledgeEntry,
} from "../domain/KnowledgeEntry.ts";

type SupabaseClient =
  SupabaseContext["supabase"];

type KnowledgeRow = {
  id: string;
  project_id: string;
  workflow: string;
  language: string;
  topic: string;
  subtopic: string | null;
  emotion: string;
  emotions: string[];
  intent: string;
  narrative: string;
  collection: string | null;
  keywords: string[];
  summary: string;
  score: number;
  editorial: string;
  created_at: string;
  updated_at: string;
};

export class SupabaseKnowledgeRepository
  implements KnowledgeRepository {

  constructor(
    private readonly supabase: SupabaseClient,
  ) {}

  private mapRow(
    row: KnowledgeRow,
  ): KnowledgeEntry {

    return {
      id: row.id,
      projectId: row.project_id,
      workflow: row.workflow,
      language: row.language,
      topic: row.topic,
      subtopic: row.subtopic ?? "",
      emotion: row.emotion,
      emotions: row.emotions ?? [],
      intent: row.intent,
      narrative: row.narrative,
      collection: row.collection ?? "",
      keywords: row.keywords ?? [],
      summary: row.summary,
      score: row.score,
      editorial: row.editorial,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };

  }

  async save(
    entry: KnowledgeEntry,
  ): Promise<void> {

    const { error } = await this.supabase
      .from("knowledge_entries")
      .insert({
        project_id: entry.projectId,
        workflow: entry.workflow,
        language: entry.language,
        topic: entry.topic,
        subtopic: entry.subtopic ?? null,
        emotion: entry.emotion,
        emotions: entry.emotions,
        intent: entry.intent,
        narrative: entry.narrative,
        collection: entry.collection ?? null,
        keywords: entry.keywords,
        summary: entry.summary,
        score: entry.score,
        editorial: entry.editorial,
      });

    if (error) {
      throw error;
    }

  }

  async findByProject(
    projectId: string,
  ): Promise<KnowledgeEntry | null> {

    const { data, error } = await this.supabase
      .from("knowledge_entries")
      .select("*")
      .eq("project_id", projectId)
      .order("created_at", {
        ascending: false,
      })
      .limit(1)
      .maybeSingle();

    if (error) {
      throw error;
    }

    if (!data) {
      return null;
    }

    return this.mapRow(data as KnowledgeRow);

  }

  async findByTopic(
    topic: string,
  ): Promise<KnowledgeEntry[]> {

    const normalizedTopic = topic.trim();

    if (!normalizedTopic) {
      return [];
    }

    const { data, error } = await this.supabase
      .from("knowledge_entries")
      .select("*")
      .ilike("topic", `%${normalizedTopic}%`)
      .order("created_at", {
        ascending: false,
      });

    if (error) {
      throw error;
    }

    return ((data ?? []) as KnowledgeRow[])
      .map(row => this.mapRow(row));

  }

  async findByEmotion(
    emotion: string,
  ): Promise<KnowledgeEntry[]> {

    const normalizedEmotion = emotion.trim();

    if (!normalizedEmotion) {
      return [];
    }

    const { data, error } = await this.supabase
      .from("knowledge_entries")
      .select("*")
      .ilike("emotion", `%${normalizedEmotion}%`)
      .order("created_at", {
        ascending: false,
      });

    if (error) {
      throw error;
    }

    return ((data ?? []) as KnowledgeRow[])
      .map(row => this.mapRow(row));

  }

  async search(
    request: KnowledgeSearchRequest,
  ): Promise<KnowledgeEntry[]> {

    const rawQuery = request.query.trim();

    if (!rawQuery) {
      return [];
    }

    const normalizedQuery = rawQuery
      .normalize("NFKC")
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (!normalizedQuery) {
      return [];
    }

    const searchTerms = [
      ...new Set(
        normalizedQuery
          .split(" ")
          .filter(term => term.length >= 4)
          .slice(0, 5),
      ),
    ];

    if (searchTerms.length === 0) {
      return [];
    }

    const requestedLimit = request.limit ?? 5;

    const limit = Number.isFinite(requestedLimit)
      ? Math.max(1, Math.min(20, Math.floor(requestedLimit)))
      : 5;

    const requestedProject = request.projectId?.trim();
    const requestedLanguage = request.language?.trim();
    const requestedEmotion = request.emotion?.trim();

    const results = await Promise.all(
      searchTerms.map(async term => {

        let query = this.supabase
          .from("knowledge_entries")
          .select("*");

        if (requestedProject) {
          query = query.eq(
            "project_id",
            requestedProject,
          );
        }

        if (requestedLanguage) {
          query = query.ilike(
            "language",
            requestedLanguage,
          );
        }

        if (requestedEmotion) {
          query = query.ilike(
            "emotion",
            `%${requestedEmotion}%`,
          );
        }

        const { data, error } = await query
          .or([
            `topic.ilike.%${term}%`,
            `subtopic.ilike.%${term}%`,
            `emotion.ilike.%${term}%`,
            `intent.ilike.%${term}%`,
            `narrative.ilike.%${term}%`,
            `collection.ilike.%${term}%`,
            `summary.ilike.%${term}%`,
            `editorial.ilike.%${term}%`,
          ].join(","))
          .order("score", {
            ascending: false,
          })
          .order("created_at", {
            ascending: false,
          })
          .limit(limit);

        if (error) {
          throw error;
        }

        return (data ?? []) as KnowledgeRow[];

      }),
    );

    const uniqueEntries = new Map<
      string,
      KnowledgeEntry
    >();

    for (const rows of results) {
      for (const row of rows) {

        const entry = this.mapRow(row);

        const key = entry.id ??
          `${entry.projectId}:${entry.topic}`;

        if (!uniqueEntries.has(key)) {
          uniqueEntries.set(key, entry);
        }

      }
    }

    return Array.from(uniqueEntries.values())
      .sort((a, b) => {

        const scoreDifference = b.score - a.score;

        if (scoreDifference !== 0) {
          return scoreDifference;
        }

        return (
          this.timestamp(b.createdAt) -
          this.timestamp(a.createdAt)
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

    const { error } = await this.supabase
      .from("knowledge_entries")
      .update({
        workflow: entry.workflow,
        language: entry.language,
        topic: entry.topic,
        subtopic: entry.subtopic ?? null,
        emotion: entry.emotion,
        emotions: entry.emotions,
        intent: entry.intent,
        narrative: entry.narrative,
        collection: entry.collection ?? null,
        keywords: entry.keywords,
        summary: entry.summary,
        score: entry.score,
        editorial: entry.editorial,
      })
      .eq("id", entry.id);

    if (error) {
      throw error;
    }

  }

  async delete(
    id: string,
  ): Promise<void> {

    const { error } = await this.supabase
      .from("knowledge_entries")
      .delete()
      .eq("id", id);

    if (error) {
      throw error;
    }

  }

  private timestamp(
    value?: string,
  ): number {

    if (!value) {
      return 0;
    }

    const parsed = Date.parse(value);

    return Number.isFinite(parsed) ? parsed : 0;

  }

}
