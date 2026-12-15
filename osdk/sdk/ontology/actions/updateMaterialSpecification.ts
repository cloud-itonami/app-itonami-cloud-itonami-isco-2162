import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateMaterialSpecification {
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
    lastReviewedAt: {
      displayName: 'LastReviewedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    materialName: {
      displayName: 'MaterialName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    specCategory: {
      displayName: 'SpecCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sustainabilityRating: {
      displayName: 'SustainabilityRating';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    unitCost: {
      displayName: 'UnitCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Allows a professional reviewer to update cost, sustainability rating, or availability data on a robot-drafted material specification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastReviewedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly materialName: ActionParam.PrimitiveType<'string'>;

    readonly specCategory: ActionParam.PrimitiveType<'string'>;

    readonly sustainabilityRating?: ActionParam.PrimitiveType<'string'> | null;

    readonly unitCost: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Allows a professional reviewer to update cost, sustainability rating, or availability data on a robot-drafted material specification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateMaterialSpecification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateMaterialSpecification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Allows a professional reviewer to update cost, sustainability rating, or availability data on a robot-drafted material specification.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReviewedAt]
 * @param {ActionParam.PrimitiveType<"string">} materialName
 * @param {ActionParam.PrimitiveType<"string">} specCategory
 * @param {ActionParam.PrimitiveType<"string">} [sustainabilityRating]
 * @param {ActionParam.PrimitiveType<"double">} unitCost
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateMaterialSpecification extends ActionDefinition<updateMaterialSpecification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateMaterialSpecification';
    description: 'Allows a professional reviewer to update cost, sustainability rating, or availability data on a robot-drafted material specification.';
    displayName: 'Update Material Specification';
    modifiedEntities: {
      MaterialSpecification: {
        created: true;
        modified: false;
      };
    };
    parameters: updateMaterialSpecification.ParamsDefinition;
    rid: 'ri.action.update-material-specification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-material-specification';

    signatures: updateMaterialSpecification.Signatures;
  };
  apiName: 'updateMaterialSpecification';
  type: 'action';
  unsanitizedApiName: 'update-material-specification';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateMaterialSpecification: updateMaterialSpecification = {
  apiName: 'updateMaterialSpecification',
  type: 'action',
  unsanitizedApiName: 'update-material-specification',
  osdkMetadata: $osdkMetadata,
};
