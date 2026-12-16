import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace performRiskScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentId: {
      displayName: 'AssessmentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresRemediation: {
      displayName: 'RequiresRemediation';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reviewerId: {
      displayName: 'ReviewerId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    riskCategory: {
      displayName: 'RiskCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    screeningDate: {
      displayName: 'ScreeningDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    screeningId: {
      displayName: 'ScreeningId';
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
   * Executes tax-exempt-status risk screening for a member or prospective member.
   */
  export interface Params {
    readonly assessmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresRemediation?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reviewerId?: ActionParam.PrimitiveType<'string'> | null;

    readonly riskCategory: ActionParam.PrimitiveType<'string'>;

    readonly riskScore: ActionParam.PrimitiveType<'double'>;

    readonly screeningDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly screeningId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes tax-exempt-status risk screening for a member or prospective member.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: performRiskScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<performRiskScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes tax-exempt-status risk screening for a member or prospective member.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assessmentId]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresRemediation]
 * @param {ActionParam.PrimitiveType<"string">} [reviewerId]
 * @param {ActionParam.PrimitiveType<"string">} riskCategory
 * @param {ActionParam.PrimitiveType<"double">} riskScore
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningDate
 * @param {ActionParam.PrimitiveType<"string">} screeningId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface performRiskScreening extends ActionDefinition<performRiskScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'performRiskScreening';
    description: 'Executes tax-exempt-status risk screening for a member or prospective member.';
    displayName: 'Perform Risk Screening';
    modifiedEntities: {
      RiskScreeningResult: {
        created: true;
        modified: false;
      };
    };
    parameters: performRiskScreening.ParamsDefinition;
    rid: 'ri.action.perform-risk-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'perform-risk-screening';

    signatures: performRiskScreening.Signatures;
  };
  apiName: 'performRiskScreening';
  type: 'action';
  unsanitizedApiName: 'perform-risk-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const performRiskScreening: performRiskScreening = {
  apiName: 'performRiskScreening',
  type: 'action',
  unsanitizedApiName: 'perform-risk-screening',
  osdkMetadata: $osdkMetadata,
};
