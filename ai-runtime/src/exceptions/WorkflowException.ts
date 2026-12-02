/**
 * Workflow Exception.
 */

import { RuntimeException } from "./RuntimeException";

export class WorkflowException extends RuntimeException {
  constructor(message: string) {
    super(message);

    this.name = "WorkflowException";
  }
}