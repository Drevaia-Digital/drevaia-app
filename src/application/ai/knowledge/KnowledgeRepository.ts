/**
 * DREVAIA Knowledge Repository
 *
 * Centralizes persistence and retrieval operations
 * for generated knowledge.
 */

import { supabase } from "@/lib/supabase";

import type {
  KnowledgeEntry,
} from "@/services/ai";

class KnowledgeRepository {

  /**
   * Persists generated knowledge after
   * its parent AI project already exists.
   */
  async save(
    entry: KnowledgeEntry,
  ): Promise<void> {

    const {
      error,
    } = await supabase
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

  /**
   * Retrieves the most recent knowledge entry
   * associated with an AI project.
   */
  async findByProject(
    projectId: string,
  ): Promise<KnowledgeEntry | null> {

    const normalizedProjectId = projectId.trim();

    if (!normalizedProjectId) {
      throw new Error(
        "A valid project ID is required to retrieve knowledge.",
      );
    }

    const {
      data,
      error,
    } = await supabase
      .from("knowledge_entries")
      .select("*")
      .eq("project_id", normalizedProjectId)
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

    return {
      projectId: data.project_id,
      workflow: data.workflow,
      language: data.language,
      topic: data.topic,
      subtopic: data.subtopic ?? "",
      emotion: data.emotion,
      emotions: data.emotions ?? [],
      intent: data.intent,
      narrative: data.narrative,
      collection: data.collection ?? "",
      keywords: data.keywords ?? [],
      summary: data.summary,
      score: Number(data.score ?? 0),
      editorial: data.editorial,
    };
  }

}

export const knowledgeRepository =
  new KnowledgeRepository();
