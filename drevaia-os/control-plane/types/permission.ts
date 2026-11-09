/**
 * DREVAIA OS
 * Control Plane — Permission Contract
 */

export type PermissionAction =
  | "read"
  | "write"
  | "execute"
  | "publish"
  | "delete"
  | "approve";

export interface PermissionDefinition {
  readonly id: string;
  readonly resource: string;
  readonly action: PermissionAction;
  readonly scope?: string;

  readonly conditions?: readonly string[];
}
