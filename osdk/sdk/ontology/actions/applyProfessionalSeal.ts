import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace applyProfessionalSeal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRevoked: {
      displayName: 'IsRevoked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    licenseExpiry: {
      displayName: 'LicenseExpiry';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sealAuthority: {
      displayName: 'SealAuthority';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sealedAt: {
      displayName: 'SealedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sealNumber: {
      displayName: 'SealNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records the licensed landscape architect's exclusive seal on a design concept, asserting professional responsibility for the final deliverable.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRevoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly licenseExpiry: ActionParam.PrimitiveType<'timestamp'>;

    readonly sealAuthority?: ActionParam.PrimitiveType<'string'> | null;

    readonly sealedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sealNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the licensed landscape architect's exclusive seal on a design concept, asserting professional responsibility for the final deliverable.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: applyProfessionalSeal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<applyProfessionalSeal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the licensed landscape architect's exclusive seal on a design concept, asserting professional responsibility for the final deliverable.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRevoked]
 * @param {ActionParam.PrimitiveType<"timestamp">} licenseExpiry
 * @param {ActionParam.PrimitiveType<"string">} [sealAuthority]
 * @param {ActionParam.PrimitiveType<"timestamp">} sealedAt
 * @param {ActionParam.PrimitiveType<"string">} sealNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface applyProfessionalSeal extends ActionDefinition<applyProfessionalSeal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applyProfessionalSeal';
    description: "Records the licensed landscape architect's exclusive seal on a design concept, asserting professional responsibility for the final deliverable.";
    displayName: 'Apply Professional Seal';
    modifiedEntities: {
      ProfessionalSeal: {
        created: true;
        modified: false;
      };
    };
    parameters: applyProfessionalSeal.ParamsDefinition;
    rid: 'ri.action.apply-professional-seal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'apply-professional-seal';

    signatures: applyProfessionalSeal.Signatures;
  };
  apiName: 'applyProfessionalSeal';
  type: 'action';
  unsanitizedApiName: 'apply-professional-seal';
  osdkMetadata: typeof $osdkMetadata;
}

export const applyProfessionalSeal: applyProfessionalSeal = {
  apiName: 'applyProfessionalSeal',
  type: 'action',
  unsanitizedApiName: 'apply-professional-seal',
  osdkMetadata: $osdkMetadata,
};
