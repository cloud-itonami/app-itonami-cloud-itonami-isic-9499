import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { KotobaAppRecord } from '../objects/KotobaAppRecord.js';

export namespace modifyKotobaAppRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    kotobaAppBundleCid: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    kotobaAppEmbedUrl: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    kotobaAppId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    kotobaAppKind: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<KotobaAppRecord>;
    };
    published: {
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
  };

  export interface Params {
    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly kotobaAppBundleCid?: ActionParam.PrimitiveType<'string'> | null;

    readonly kotobaAppEmbedUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly kotobaAppId?: ActionParam.PrimitiveType<'string'> | null;

    readonly kotobaAppKind?: ActionParam.PrimitiveType<'string'> | null;

    readonly objectToModifyParameter: ActionParam.ObjectType<KotobaAppRecord>;

    readonly published?: ActionParam.PrimitiveType<'string'> | null;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: modifyKotobaAppRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<modifyKotobaAppRecord.Params>,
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
 * @param {ActionParam.PrimitiveType<"string">} [kotobaAppBundleCid]
 * @param {ActionParam.PrimitiveType<"string">} [kotobaAppEmbedUrl]
 * @param {ActionParam.PrimitiveType<"string">} [kotobaAppId]
 * @param {ActionParam.PrimitiveType<"string">} [kotobaAppKind]
 * @param {ActionParam.ObjectType<KotobaAppRecord>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} [published]
 * @param {ActionParam.PrimitiveType<"string">} [title]
 */
export interface modifyKotobaAppRecord extends ActionDefinition<modifyKotobaAppRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'modifyKotobaAppRecord';
    description: '';
    displayName: 'Modify KotobaApp Record';
    modifiedEntities: {
      KotobaAppRecord: {
        created: false;
        modified: true;
      };
    };
    parameters: modifyKotobaAppRecord.ParamsDefinition;
    rid: 'ri.action.modify-kotoba-app-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'modify-kotoba-app-record';

    signatures: modifyKotobaAppRecord.Signatures;
  };
  apiName: 'modifyKotobaAppRecord';
  type: 'action';
  unsanitizedApiName: 'modify-kotoba-app-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const modifyKotobaAppRecord: modifyKotobaAppRecord = {
  apiName: 'modifyKotobaAppRecord',
  type: 'action',
  unsanitizedApiName: 'modify-kotoba-app-record',
  osdkMetadata: $osdkMetadata,
};
