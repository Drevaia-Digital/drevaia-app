/**
 * Provider Exception.
 */

import { RuntimeException } from "./RuntimeException";

export class ProviderException extends RuntimeException {
  constructor(message: string) {
    super(message);

    this.name = "ProviderException";
  }
}