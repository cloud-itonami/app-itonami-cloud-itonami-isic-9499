import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createKotobaAppRecord {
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
    published: {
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
  };

  export interface Params {
    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly kotobaAppBundleCid?: ActionParam.PrimitiveType<'string'> | null;

    readonly kotobaAppEmbedUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly kotobaAppId?: ActionParam.PrimitiveType<'string'> | null;

    readonly kotobaAppKind?: ActionParam.PrimitiveType<'string'> | null;

    readonly published?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly title?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: createKotobaAppRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createKotobaAppRecord.Params>,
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
 * @param {ActionParam.PrimitiveType<"string">} [published]
 * @param {ActionParam.PrimitiveType<"string">} [recordId]
 * @param {ActionParam.PrimitiveType<"string">} [title]
 */
export interface createKotobaAppRecord extends ActionDefinition<createKotobaAppRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createKotobaAppRecord';
    description: '';
    displayName: 'Create KotobaApp Record';
    modifiedEntities: {
      KotobaAppRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: createKotobaAppRecord.ParamsDefinition;
    rid: 'ri.action.create-kotoba-app-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-kotoba-app-record';

    signatures: createKotobaAppRecord.Signatures;
  };
  apiName: 'createKotobaAppRecord';
  type: 'action';
  unsanitizedApiName: 'create-kotoba-app-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const createKotobaAppRecord: createKotobaAppRecord = {
  apiName: 'createKotobaAppRecord',
  type: 'action',
  unsanitizedApiName: 'create-kotoba-app-record',
  osdkMetadata: $osdkMetadata,
};
