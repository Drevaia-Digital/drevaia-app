
/**
 * Resultado generado por el Editorial Engine.
 */

export interface EditorialReview {
  score: number;
  strengths: string[];
  improvements: string[];
}

export interface EditorialQuality {
  approved: boolean;
  reason?: string;
}

export interface EditorialEngineResult {
  editorial: string;
  review: EditorialReview;
  quality: EditorialQuality;
  rewrite: boolean;
  runtime: {
    model: string;
    version: string;
  };
}
