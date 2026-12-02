/**
 * DREVAIA AI Studio Service
 *
 * Application Service responsible for coordinating
 * AI Studio operations.
 */

import { aiService } from "@/services/ai";

import {
  aiProjectsRepository,
} from "../workspace/AIProjectsRepository";

import {
  knowledgeRepository,
} from "../knowledge/KnowledgeRepository";

import {
  aiWorkspaceMapper,
} from "../workspace/AIWorkspaceMapper";

import type {
  CreateEditorialEditionRequest,
  CreateEditorialEditionResponse,
} from "@/services/ai";

import type {
  AIWorkspaceState,
} from "../workspace/AIWorkspace";

export class AIStudioService {

  /**
   * Generates a complete Editorial Edition.
   */
  async generateEditorialEdition(
    request: CreateEditorialEditionRequest,
  ): Promise<CreateEditorialEditionResponse> {

    return await aiService.createEditorialEdition(
      request,
    );
  }

  /**
   * Persists the current Workspace.
   *
   * Creates a new project when no projectId exists.
   * Updates the existing project when projectId is provided.
   */
  async saveWorkspace(
    workspace: AIWorkspaceState,
    language: string,
    userId: string,
    projectId?: string,
  ): Promise<string> {

    const project =
      aiWorkspaceMapper.workspaceToProject(
        workspace,
        language,
        userId,
      );

    const normalizedProjectId =
      projectId?.trim();

    if (normalizedProjectId) {
      await aiProjectsRepository.update({
        ...project,
        id: normalizedProjectId,
      });

      return normalizedProjectId;
    }

    const savedProject =
      await aiProjectsRepository.save(
        project,
      );

    return savedProject.id;
  }

  /**
   * Persists generated Knowledge after
   * the parent AI project has been created.
   */
  async saveKnowledge(
    knowledge:
      CreateEditorialEditionResponse["knowledge"],
    projectId: string,
  ): Promise<void> {

    await knowledgeRepository.save({
      ...knowledge,
      projectId,
    });
  }

  /**
   * Retrieves the most recent Knowledge
   * associated with an existing AI project.
   */
  async getProjectKnowledge(
    projectId: string,
  ): Promise<CreateEditorialEditionResponse["knowledge"] | null> {

    return await knowledgeRepository.findByProject(
      projectId,
    );
  }

}

export const aiStudioService =
  new AIStudioService();
