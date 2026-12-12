import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerEdnArtifactIndex {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    dualMaintenanceMode: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    relativePath: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repoId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    schemaKind: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceSha256: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  export interface Params {
    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly dualMaintenanceMode?: ActionParam.PrimitiveType<'string'> | null;

    readonly relativePath?: ActionParam.PrimitiveType<'string'> | null;

    readonly repoId?: ActionParam.PrimitiveType<'string'> | null;

    readonly schemaKind?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceSha256?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    applyAction<OP extends ApplyActionOptions>(
      args: registerEdnArtifactIndex.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerEdnArtifactIndex.Params>,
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
 * @param {ActionParam.PrimitiveType<"string">} [dualMaintenanceMode]
 * @param {ActionParam.PrimitiveType<"string">} [relativePath]
 * @param {ActionParam.PrimitiveType<"string">} [repoId]
 * @param {ActionParam.PrimitiveType<"string">} [schemaKind]
 * @param {ActionParam.PrimitiveType<"string">} [sourceSha256]
 */
export interface registerEdnArtifactIndex extends ActionDefinition<registerEdnArtifactIndex.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerEdnArtifactIndex';
    description: '';
    displayName: 'Register EDN Artifact Index';
    modifiedEntities: {
      EdnArtifactIndex: {
        created: true;
        modified: false;
      };
    };
    parameters: registerEdnArtifactIndex.ParamsDefinition;
    rid: 'ri.action.register-edn-artifact-index';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-edn-artifact-index';

    signatures: registerEdnArtifactIndex.Signatures;
  };
  apiName: 'registerEdnArtifactIndex';
  type: 'action';
  unsanitizedApiName: 'register-edn-artifact-index';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerEdnArtifactIndex: registerEdnArtifactIndex = {
  apiName: 'registerEdnArtifactIndex',
  type: 'action',
  unsanitizedApiName: 'register-edn-artifact-index',
  osdkMetadata: $osdkMetadata,
};
