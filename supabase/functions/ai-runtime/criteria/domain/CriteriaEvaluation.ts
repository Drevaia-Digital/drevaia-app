/**
 * DREVAIA OS — Criteria Evaluation
 *
 * Domain contract for the explicit evaluation
 * of a strategic decision.
 *
 * This contract does not implement evaluation rules
 * or orchestrate Runtime execution.
 */

export type CriteriaDecision =
  | "accept"
  | "warn"
  | "reject";

export type CriterionStatus =
  | "met"
  | "not_met"
  | "undetermined";

export interface CriterionResult {
  /**
   * Stable identifier of the evaluated criterion.
   */
  criterionId: string;

  /**
   * Outcome of the individual criterion.
   */
  status: CriterionStatus;

  /**
   * Evidence-based explanation of the outcome.
   */
  reasoning: string;
}

export interface CriteriaEvaluation {
  /**
   * Results for the criteria evaluated.
   */
  results: CriterionResult[];

  /**
   * Aggregate decision for the strategic evaluation.
   */
  decision: CriteriaDecision;

  /**
   * Explanation of the aggregate decision.
   */
  reasoning: string;
}
