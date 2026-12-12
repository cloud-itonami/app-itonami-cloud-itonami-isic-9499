import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordGovernanceDecisionReceipt {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorKind: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    capability: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    credentialCardRef: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    decision: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'ItonamiBlueprintRobotics';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    policyRef: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    profileId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    receiptId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordedAt: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  export interface Params {
    readonly actorKind?: ActionParam.PrimitiveType<'string'> | null;

    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly capability?: ActionParam.PrimitiveType<'string'> | null;

    readonly credentialCardRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly decision?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly policyRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly profileId?: ActionParam.PrimitiveType<'string'> | null;

    readonly receiptId?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordedAt?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: recordGovernanceDecisionReceipt.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordGovernanceDecisionReceipt.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 *
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actorKind]
 * @param {ActionParam.PrimitiveType<"string">} [artifactId]
 * @param {ActionParam.PrimitiveType<"string">} [capability]
 * @param {ActionParam.PrimitiveType<"string">} [credentialCardRef]
 * @param {ActionParam.PrimitiveType<"string">} [decision]
 * @param {ActionParam.PrimitiveType<"boolean">} [egressPermitted]
 * @param {ActionParam.PrimitiveType<"string">} [policyRef]
 * @param {ActionParam.PrimitiveType<"string">} [profileId]
 * @param {ActionParam.PrimitiveType<"string">} [receiptId]
 * @param {ActionParam.PrimitiveType<"string">} [recordedAt]
 */
export interface recordGovernanceDecisionReceipt extends ActionDefinition<recordGovernanceDecisionReceipt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordGovernanceDecisionReceipt';
    description: '';
    displayName: 'Record Governance Decision Receipt';
    modifiedEntities: {
      GovernanceDecisionReceipt: {
        created: true;
        modified: false;
      };
    };
    parameters: recordGovernanceDecisionReceipt.ParamsDefinition;
    rid: 'ri.action.record-governance-decision-receipt';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-governance-decision-receipt';

    signatures: recordGovernanceDecisionReceipt.Signatures;
  };
  apiName: 'recordGovernanceDecisionReceipt';
  type: 'action';
  unsanitizedApiName: 'record-governance-decision-receipt';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordGovernanceDecisionReceipt: recordGovernanceDecisionReceipt = {
  apiName: 'recordGovernanceDecisionReceipt',
  type: 'action',
  unsanitizedApiName: 'record-governance-decision-receipt',
  osdkMetadata: $osdkMetadata,
};
