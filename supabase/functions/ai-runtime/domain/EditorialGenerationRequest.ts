/**
 * Entrada oficial para una generación editorial.
 */
export interface EditorialGenerationRequest {

  reflection: string;

  language?: string;

  /**
   * Optional project identifier.
   *
   * Present when the generation belongs
   * to an existing project.
   */
  projectId?: string;

}