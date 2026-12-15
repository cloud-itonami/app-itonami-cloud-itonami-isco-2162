import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitComplianceCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessedAt: {
      displayName: 'AssessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    assessmentType: {
      displayName: 'AssessmentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceStatus: {
      displayName: 'ComplianceStatus';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    permitRequired: {
      displayName: 'PermitRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Triggers the robot to run an environmental compliance assessment against current regulatory requirements for the project site.
   */
  export interface Params {
    readonly assessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly assessmentType: ActionParam.PrimitiveType<'string'>;

    readonly complianceStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly permitRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly riskScore: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers the robot to run an environmental compliance assessment against current regulatory requirements for the project site.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitComplianceCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitComplianceCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers the robot to run an environmental compliance assessment against current regulatory requirements for the project site.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessedAt]
 * @param {ActionParam.PrimitiveType<"string">} assessmentType
 * @param {ActionParam.PrimitiveType<"string">} complianceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [permitRequired]
 * @param {ActionParam.PrimitiveType<"integer">} riskScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitComplianceCheck extends ActionDefinition<submitComplianceCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitComplianceCheck';
    description: 'Triggers the robot to run an environmental compliance assessment against current regulatory requirements for the project site.';
    displayName: 'Submit Compliance Check';
    modifiedEntities: {
      ComplianceAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: submitComplianceCheck.ParamsDefinition;
    rid: 'ri.action.submit-compliance-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-compliance-check';

    signatures: submitComplianceCheck.Signatures;
  };
  apiName: 'submitComplianceCheck';
  type: 'action';
  unsanitizedApiName: 'submit-compliance-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitComplianceCheck: submitComplianceCheck = {
  apiName: 'submitComplianceCheck',
  type: 'action',
  unsanitizedApiName: 'submit-compliance-check',
  osdkMetadata: $osdkMetadata,
};
