/**
 * DREVAIA OS
 * InMemory Mutation Authorization Store v0.8.7
 *
 * Purpose:
 * Reference implementation of the authorization persistence
 * contract with atomic single-use consumption semantics.
 *
 * This implementation is intentionally infrastructure-free.
 *
 * It exists to validate the domain contract before introducing
 * a persistent storage adapter.
 */

import type {
  MutationAuthorization,
} from "./mutation-authorization-contract";

import type {
  MutationAuthorizationStoreContract,
  MutationAuthorizationStoreResult,
} from "./mutation-authorization-store-contract";


export class InMemoryMutationAuthorizationStore
  implements MutationAuthorizationStoreContract {

  private readonly authorizations =
    new Map<string, MutationAuthorization>();


  /**
   * ============================================================
   * CREATE
   * ============================================================
   */

  async create(
    authorization: MutationAuthorization,
  ): Promise<MutationAuthorization> {

    if (
      this.authorizations.has(
        authorization.authorizationId,
      )
    ) {
      throw new Error(
        `Authorization already exists: ${authorization.authorizationId}`,
      );
    }

    this.authorizations.set(
      authorization.authorizationId,
      authorization,
    );

    return authorization;
  }


  /**
   * ============================================================
   * GET
   * ============================================================
   */

  async get(
    authorizationId: string,
  ): Promise<MutationAuthorization | null> {

    return (
      this.authorizations.get(
        authorizationId,
      ) ?? null
    );
  }


  /**
   * ============================================================
   * ATOMIC CONSUMPTION
   * ============================================================
   *
   * JavaScript execution is single-threaded within this
   * in-memory reference implementation.
   *
   * The critical read -> validate -> write sequence therefore
   * executes without an await boundary between the state check
   * and the state transition.
   *
   * This gives us the reference semantics we require:
   *
   *     issued -> consumed
   *
   * exactly once.
   */

  async consumeIfIssued(
    authorizationId: string,
  ): Promise<MutationAuthorizationStoreResult> {

    const current =
      this.authorizations.get(
        authorizationId,
      );

    if (!current) {
      return {
        consumed: false,
        authorization: null,
        reason:
          "Authorization does not exist.",
      };
    }


    /**
     * Only issued authorizations may be consumed.
     */
    if (
      current.status !== "issued"
    ) {
      return {
        consumed: false,
        authorization: current,
        reason:
          `Authorization cannot be consumed from status: ${current.status}.`,
      };
    }


    /**
     * Expiration check.
     *
     * Expired authorizations are never consumed.
     */
    if (
      current.expiresAt !== undefined
      &&
      Date.now() >=
        Date.parse(current.expiresAt)
    ) {
      return {
        consumed: false,
        authorization: current,
        reason:
          "Authorization has expired.",
      };
    }


    /**
     * Atomic state transition.
     *
     * IMPORTANT:
     *
     * There is intentionally no await between the state
     * validation above and this write.
     *
     * This is the reference behavior that a persistent
     * adapter must reproduce using an actual atomic
     * compare-and-set / conditional update.
     */
    const consumed: MutationAuthorization = {
      ...current,
      status:
        "consumed",
    };


    this.authorizations.set(
      authorizationId,
      consumed,
    );


    return {
      consumed: true,
      authorization: consumed,
      reason:
        "Authorization consumed successfully.",
    };
  }


  /**
   * ============================================================
   * UPDATE
   * ============================================================
   */

  async update(
    authorization: MutationAuthorization,
  ): Promise<MutationAuthorization> {

    if (
      !this.authorizations.has(
        authorization.authorizationId,
      )
    ) {
      throw new Error(
        `Authorization does not exist: ${authorization.authorizationId}`,
      );
    }

    this.authorizations.set(
      authorization.authorizationId,
      authorization,
    );

    return authorization;
  }


  /**
   * ============================================================
   * DELETE
   * ============================================================
   */

  async delete(
    authorizationId: string,
  ): Promise<boolean> {

    return this.authorizations.delete(
      authorizationId,
    );
  }
}