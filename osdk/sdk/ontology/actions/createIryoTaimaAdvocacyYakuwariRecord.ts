import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createIryoTaimaAdvocacyYakuwariRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    title: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    yakuwariCapabilities: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    yakuwariId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    yakuwariRunners: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  export interface Params {
    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;

    readonly yakuwariCapabilities?: ActionParam.PrimitiveType<'string'> | null;

    readonly yakuwariId?: ActionParam.PrimitiveType<'string'> | null;

    readonly yakuwariRunners?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: createIryoTaimaAdvocacyYakuwariRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createIryoTaimaAdvocacyYakuwariRecord.Params>,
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
 * @param {ActionParam.PrimitiveType<"string">} [artifactId]
 * @param {ActionParam.PrimitiveType<"string">} [recordId]
 * @param {ActionParam.PrimitiveType<"string">} [title]
 * @param {ActionParam.PrimitiveType<"string">} [yakuwariCapabilities]
 * @param {ActionParam.PrimitiveType<"string">} [yakuwariId]
 * @param {ActionParam.PrimitiveType<"string">} [yakuwariRunners]
 */
export interface createIryoTaimaAdvocacyYakuwariRecord extends ActionDefinition<createIryoTaimaAdvocacyYakuwariRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createIryoTaimaAdvocacyYakuwariRecord';
    description: '';
    displayName: 'Create IryoTaimaAdvocacyYakuwari Record';
    modifiedEntities: {
      IryoTaimaAdvocacyYakuwariRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: createIryoTaimaAdvocacyYakuwariRecord.ParamsDefinition;
    rid: 'ri.action.create-iryo-taima-advocacy-yakuwari-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-iryo-taima-advocacy-yakuwari-record';

    signatures: createIryoTaimaAdvocacyYakuwariRecord.Signatures;
  };
  apiName: 'createIryoTaimaAdvocacyYakuwariRecord';
  type: 'action';
  unsanitizedApiName: 'create-iryo-taima-advocacy-yakuwari-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const createIryoTaimaAdvocacyYakuwariRecord: createIryoTaimaAdvocacyYakuwariRecord = {
  apiName: 'createIryoTaimaAdvocacyYakuwariRecord',
  type: 'action',
  unsanitizedApiName: 'create-iryo-taima-advocacy-yakuwari-record',
  osdkMetadata: $osdkMetadata,
};
