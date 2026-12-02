/**
 * DREVAIA AI Projects Repository
 *
 * Centraliza todas las operaciones
 * relacionadas con los proyectos de IA.
 */

import { supabase } from "@/lib/supabase";

import type {
  AIProject,
  AIProjectInsert,
  AIProjectUpdate,
  AIProjectSummary,
} from "@/types/ai/AIProject";

interface AIProjectRow {
  id: string;
  created_at?: string;
  updated_at?: string;
  user_id: string | null;
  language: string;
  workflow: string;
  title: string | null;
  reflection: string;
  editorial: string;
  seo: AIProject["seo"];
  review: AIProject["review"];
  runtime: AIProject["runtime"];
  is_favorite: boolean;
}

class AIProjectsRepository {
  private mapProject(row: AIProjectRow): AIProject {
    return {
      id: row.id,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      userId: row.user_id,
      language: row.language,
      workflow: row.workflow,
      title: row.title,
      reflection: row.reflection,
      editorial: row.editorial,
      seo: row.seo,
      review: row.review,
      runtime: row.runtime,
      isFavorite: row.is_favorite,
    };
  }

  private mapSummary(row: AIProjectRow): AIProjectSummary {
    return {
      id: row.id,
      title: row.title,
      workflow: row.workflow,
      language: row.language,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      isFavorite: row.is_favorite,
    };
  }

  /**
   * Creates a new AI project.
   */
  async save(project: AIProjectInsert): Promise<AIProject> {
    const { data, error } = await supabase
      .from("ai_projects")
      .insert({
        user_id: project.userId ?? null,
        language: project.language,
        workflow: project.workflow,
        title: project.title ?? null,
        reflection: project.reflection,
        editorial: project.editorial,
        seo: project.seo,
        review: project.review,
        runtime: project.runtime,
        is_favorite: project.isFavorite ?? false,
      })
      .select("*")
      .single();

    if (error) {
      throw error;
    }

    return this.mapProject(data as AIProjectRow);
  }

  /**
   * Updates an existing AI project.
   * Only supplied fields are modified.
   */
  async update(project: AIProjectUpdate): Promise<AIProject> {
    const { id, ...changes } = project;

    if (!id.trim()) {
      throw new Error("A valid project ID is required.");
    }

    const payload = {
      ...("userId" in changes
        ? { user_id: changes.userId ?? null }
        : {}),
      ...("language" in changes
        ? { language: changes.language }
        : {}),
      ...("workflow" in changes
        ? { workflow: changes.workflow }
        : {}),
      ...("title" in changes
        ? { title: changes.title ?? null }
        : {}),
      ...("reflection" in changes
        ? { reflection: changes.reflection }
        : {}),
      ...("editorial" in changes
        ? { editorial: changes.editorial }
        : {}),
      ...("seo" in changes
        ? { seo: changes.seo }
        : {}),
      ...("review" in changes
        ? { review: changes.review }
        : {}),
      ...("runtime" in changes
        ? { runtime: changes.runtime }
        : {}),
      ...("isFavorite" in changes
        ? { is_favorite: changes.isFavorite }
        : {}),
    };

    if (Object.keys(payload).length === 0) {
      return this.get(id);
    }

    const { data, error } = await supabase
      .from("ai_projects")
      .update(payload)
      .eq("id", id)
      .select("*")
      .single();

    if (error) {
      throw error;
    }

    return this.mapProject(data as AIProjectRow);
  }

  /**
   * Lists projects from newest to oldest.
   */
  async list(limit = 20): Promise<AIProjectSummary[]> {
    const { data, error } = await supabase
      .from("ai_projects")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) {
      throw error;
    }

    return ((data ?? []) as AIProjectRow[]).map(
      (row) => this.mapSummary(row),
    );
  }

  /**
   * Lists favorite projects.
   */
  async listFavorites(limit = 20): Promise<AIProjectSummary[]> {
    const { data, error } = await supabase
      .from("ai_projects")
      .select("*")
      .eq("is_favorite", true)
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) {
      throw error;
    }

    return ((data ?? []) as AIProjectRow[]).map(
      (row) => this.mapSummary(row),
    );
  }

  /**
   * Gets a complete project by ID.
   */
  async get(id: string): Promise<AIProject> {
    const { data, error } = await supabase
      .from("ai_projects")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      throw error;
    }

    return this.mapProject(data as AIProjectRow);
  }

  /**
   * Sets project favorite status.
   */
  async setFavorite(id: string, isFavorite: boolean): Promise<void> {
    const { error } = await supabase
      .from("ai_projects")
      .update({
        is_favorite: isFavorite,
      })
      .eq("id", id);

    if (error) {
      throw error;
    }
  }

  /**
   * Toggles favorite status.
   */
  async toggleFavorite(id: string): Promise<boolean> {
    const project = await this.get(id);
    const nextValue = !project.isFavorite;

    await this.setFavorite(id, nextValue);

    return nextValue;
  }

  /**
   * Deletes a project.
   */
  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from("ai_projects")
      .delete()
      .eq("id", id);

    if (error) {
      throw error;
    }
  }
}

export const aiProjectsRepository =
  new AIProjectsRepository();
