import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateDesignConcept {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    conceptNarrative: {
      displayName: 'ConceptNarrative';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    conceptTitle: {
      displayName: 'ConceptTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresGovernorApproval: {
      displayName: 'RequiresGovernorApproval';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    robotConfidence: {
      displayName: 'RobotConfidence';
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
   * Invokes the design-support robot to produce a new design concept for a project, including spatial layout and planting scheme proposals.
   */
  export interface Params {
    readonly conceptNarrative: ActionParam.PrimitiveType<'string'>;

    readonly conceptTitle: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requiresGovernorApproval?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly robotConfidence: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invokes the design-support robot to produce a new design concept for a project, including spatial layout and planting scheme proposals.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateDesignConcept.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateDesignConcept.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invokes the design-support robot to produce a new design concept for a project, including spatial layout and planting scheme proposals.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} conceptNarrative
 * @param {ActionParam.PrimitiveType<"string">} conceptTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresGovernorApproval]
 * @param {ActionParam.PrimitiveType<"double">} robotConfidence
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateDesignConcept extends ActionDefinition<generateDesignConcept.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateDesignConcept';
    description: 'Invokes the design-support robot to produce a new design concept for a project, including spatial layout and planting scheme proposals.';
    displayName: 'Generate Design Concept';
    modifiedEntities: {
      DesignConcept: {
        created: true;
        modified: false;
      };
    };
    parameters: generateDesignConcept.ParamsDefinition;
    rid: 'ri.action.generate-design-concept';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-design-concept';

    signatures: generateDesignConcept.Signatures;
  };
  apiName: 'generateDesignConcept';
  type: 'action';
  unsanitizedApiName: 'generate-design-concept';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateDesignConcept: generateDesignConcept = {
  apiName: 'generateDesignConcept',
  type: 'action',
  unsanitizedApiName: 'generate-design-concept',
  osdkMetadata: $osdkMetadata,
};
