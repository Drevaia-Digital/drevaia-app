/**
 * DREVAIA OS
 * Mutation Authorization Persistence Mapper v0.8.8
 *
 * Purpose:
 * Provide the explicit translation boundary between the
 * authorization domain model and the persistence model.
 *
 * This mapper performs no authorization decisions.
 *
 * It does not:
 * - approve
 * - deny
 * - consume
 * - validate
 * - mutate integrity
 * - apply governance
 * - apply policy
 *
 * Its responsibility is representation mapping only.
 */

import type {
  MutationAuthorization,
} from "./mutation-authorization-contract";

import type {
  MutationAuthorizationPersistenceMapper,
  MutationAuthorizationPersistenceRecord,
} from "./mutation-authorization-persistence-contract";


export class DefaultMutationAuthorizationPersistenceMapper
  implements MutationAuthorizationPersistenceMapper {


  /**
   * ============================================================
   * DOMAIN → PERSISTENCE
   * ============================================================
   */

  toPersistence(
    authorization: MutationAuthorization,
  ): MutationAuthorizationPersistenceRecord {

    return {
      authorizationId:
        authorization.authorizationId,

      proposalId:
        authorization.proposalId,

      requesterId:
        authorization.requesterId,

      requesterActorType:
        authorization.requesterActorType,

      authorizedBy:
        authorization.authorizedBy,

      authorizedActorType:
        authorization.authorizedActorType,

      approval:
        authorization.approval,

      action:
        authorization.action,

      targetType:
        authorization.targetType,

      targetId:
        authorization.targetId,

      resourceType:
        authorization.resourceType,

      integrity:
        authorization.integrity,

      issuedAt:
        authorization.issuedAt,

      ...(authorization.expiresAt !== undefined
        ? {
            expiresAt:
              authorization.expiresAt,
          }
        : {}),

      constraints:
        [...authorization.constraints],

      status:
        authorization.status,
    };
  }


  /**
   * ============================================================
   * PERSISTENCE → DOMAIN
   * ============================================================
   */

  toDomain(
    record: MutationAuthorizationPersistenceRecord,
  ): MutationAuthorization {

    return {
      authorizationId:
        record.authorizationId,

      proposalId:
        record.proposalId,

      requesterId:
        record.requesterId,

      requesterActorType:
        record.requesterActorType,

      authorizedBy:
        record.authorizedBy,

      authorizedActorType:
        record.authorizedActorType,

      approval:
        record.approval,

      action:
        record.action,

      targetType:
        record.targetType,

      targetId:
        record.targetId,

      resourceType:
        record.resourceType,

      integrity:
        record.integrity,

      issuedAt:
        record.issuedAt,

      ...(record.expiresAt !== undefined
        ? {
            expiresAt:
              record.expiresAt,
          }
        : {}),

      constraints:
        [...record.constraints],

      status:
        record.status,
    };
  }
}